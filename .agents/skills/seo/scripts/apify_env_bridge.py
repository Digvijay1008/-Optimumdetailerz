"""Securely loads APIFY_API_TOKEN from .env for local SEO scripts without exposing secrets."""

from __future__ import annotations

import os
import sys
import json
import urllib.request
import urllib.error
from pathlib import Path


def load_dotenv(env_path: Path | None = None) -> dict[str, str]:
    """Parse key=value pairs from .env without printing or mutating global files."""
    if env_path is None:
        env_path = Path.cwd() / ".env"
    loaded: dict[str, str] = {}
    if not env_path.is_file():
        return loaded
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        if key and val:
            loaded[key] = val
            os.environ.setdefault(key, val)
    return loaded


def get_apify_token() -> str | None:
    """Return APIFY_API_TOKEN (or APIFY_TOKEN) from environment or .env."""
    load_dotenv()
    return os.environ.get("APIFY_API_TOKEN") or os.environ.get("APIFY_TOKEN")


def verify_apify_token() -> dict[str, object]:
    """Verify token against Apify /v2/users/me without exposing the token string."""
    token = get_apify_token()
    if not token:
        return {
            "configured": False,
            "valid": False,
            "message": "APIFY_API_TOKEN not set in .env (Antigravity built-in Apify MCP may still be authenticated separately).",
        }
    req = urllib.request.Request(
        "https://api.apify.com/v2/users/me",
        headers={"Authorization": f"Bearer {token}"},
        method="GET",
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
            user = payload.get("data", {})
            return {
                "configured": True,
                "valid": resp.status == 200,
                "username": user.get("username", "unknown"),
                "plan": user.get("plan", {}).get("id", "unknown"),
            }
    except urllib.error.HTTPError as exc:
        return {"configured": True, "valid": False, "status": exc.code}
    except Exception as exc:
        return {"configured": True, "valid": False, "error": str(exc)}


if __name__ == "__main__":
    if "--check" in sys.argv:
        print(json.dumps(verify_apify_token(), indent=2))
    else:
        print(json.dumps({"token_present": bool(get_apify_token())}, indent=2))

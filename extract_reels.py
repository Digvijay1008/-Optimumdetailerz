import json

def extract_posts():
    with open('dataset_instagram-scraper_2026-07-25_13-54-07-438.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    candidates = []
    for post in data:
        caption = post.get('caption', '')
        if not caption:
            continue
        lower_cap = caption.lower()
        
        # Look for keywords
        if any(kw in lower_cap for kw in ['ppf', 'ceramic', 'correction', 'polish', 'detail']):
            candidates.append({
                'id': post.get('shortCode'),
                'type': post.get('type'),
                'caption': caption.split('\n')[0][:100] + '...', # first line summary
                'url': post.get('url'),
                'displayUrl': post.get('displayUrl'),
                'videoUrl': post.get('videoUrl')
            })
            
    print(f"Found {len(candidates)} candidates.")
    for c in candidates[:40]:
        print(f"ID: {c['id']} | Type: {c['type']} | Cap: {c['caption'].encode('ascii', 'ignore').decode('ascii')}")

if __name__ == '__main__':
    extract_posts()

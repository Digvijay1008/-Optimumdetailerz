import json
import os
import re
import urllib.request

def extract_car_name(caption):
    if not caption:
        return None

    brands = [
        "Porsche", "BMW", "Mercedes-Benz", "Mercedes", "Audi", "Ferrari",
        "Lamborghini", "Land Rover", "Range Rover", "Jaguar", "Volvo",
        "Lexus", "Maserati", "McLaren", "Aston Martin", "Bentley",
        "Rolls Royce", "Skoda", "Volkswagen", "VW", "Toyota",
        "Honda", "TATA", "Mahindra", "Hyundai", "Kia", "Ford", "Jeep",
        "Mitsubishi", "KTM", "KIA"
    ]

    skip_words = [
        "in", "detailed", "the", "a", "is", "for", "and", "with", "by",
        "protected", "ceramic", "ppf", "coated", "born", "now", "new",
        "team", "at", "from", "on", "of"
    ]

    lines = caption.split('\n')
    for line in lines:
        for brand in sorted(brands, key=len, reverse=True):  # match longer brands first
            pattern = r'\b' + re.escape(brand) + r'\b'
            if re.search(pattern, line, re.IGNORECASE):
                words = re.findall(r'\b[\w]+\b', line)
                brand_words = brand.split()

                for i in range(len(words)):
                    if words[i].lower() == brand_words[0].lower():
                        # Check multi-word brand match
                        match = True
                        for j, bw in enumerate(brand_words):
                            if i + j >= len(words) or words[i + j].lower() != bw.lower():
                                match = False
                                break
                        if not match:
                            continue

                        car_name = " ".join(words[i:i + len(brand_words)])
                        offset = i + len(brand_words)

                        if offset < len(words) and words[offset].lower() not in skip_words:
                            car_name += " " + words[offset]
                            offset += 1

                        if offset < len(words) and words[offset].lower() not in skip_words:
                            car_name += " " + words[offset]

                        return car_name
    return None


def get_images_from_post(post):
    """Extract all image URLs from a post, handling Sidecar (carousel), Image, and Video types."""
    images = []
    post_type = post.get('type', '')

    if post_type == 'Sidecar':
        # Try images array first
        if post.get('images'):
            images = [img for img in post['images'] if img]
        # Try childPosts
        elif post.get('childPosts'):
            for child in post['childPosts']:
                if child.get('type') == 'Image' and child.get('displayUrl'):
                    images.append(child['displayUrl'])
    elif post_type == 'Image':
        if post.get('displayUrl'):
            images = [post['displayUrl']]
    # For Video type — skip (thumbnail only, not useful)

    return images


def main():
    # *** Point to the NEW unique posts file ***
    json_file = 'new_unique_posts.json'
    base_dir = os.path.join('public', 'assets', 'cars')

    if not os.path.exists(json_file):
        print(f"File not found: {json_file}")
        print("Run the deduplication step first to generate new_unique_posts.json")
        return

    with open(json_file, 'r', encoding='utf-8-sig') as f:
        data = json.load(f)

    print(f"Loaded {len(data)} new unique posts")
    os.makedirs(base_dir, exist_ok=True)

    processed_count = 0
    downloaded_count = 0
    skipped_no_car = 0
    skipped_no_image = 0

    for post in data:
        caption = post.get('caption', '')
        post_id = post.get('shortCode', post.get('id', 'unknown'))
        car_name = extract_car_name(caption)

        if not car_name:
            skipped_no_car += 1
            continue

        images = get_images_from_post(post)

        if not images:
            print(f"[{post_id}] Car: {car_name} — No images (video or missing), skipping")
            skipped_no_image += 1
            continue

        # Sanitize folder name
        folder_name = "".join([c if c.isalnum() or c in " _-" else " " for c in car_name]).strip()
        folder_name = re.sub(r'\s+', ' ', folder_name)  # collapse multiple spaces
        car_dir = os.path.join(base_dir, folder_name)
        os.makedirs(car_dir, exist_ok=True)

        print(f"\n[{post_id}] Car: {car_name} — {len(images)} image(s) found")

        any_downloaded = False
        for idx, img_url in enumerate(images):
            if not img_url:
                continue

            # Determine extension
            clean_url = img_url.split('?')[0]
            ext = clean_url.split('.')[-1].lower()
            if ext not in ['jpg', 'jpeg', 'png', 'webp']:
                ext = 'jpg'

            # Count existing files in folder to get correct sequential number
            existing = [f for f in os.listdir(car_dir) if os.path.isfile(os.path.join(car_dir, f))]
            next_num = len(existing) + idx + 1

            filename = f"{folder_name.replace(' ', '_')}_{next_num}.{ext}"
            filepath = os.path.join(car_dir, filename)

            if os.path.exists(filepath):
                print(f"  -> {filename} already exists, skipping")
                any_downloaded = True
                continue

            try:
                req = urllib.request.Request(img_url, headers={
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                })
                with urllib.request.urlopen(req, timeout=15) as response:
                    with open(filepath, 'wb') as out_file:
                        out_file.write(response.read())
                print(f"  -> Downloaded: {filename}")
                any_downloaded = True
                downloaded_count += 1
            except Exception as e:
                print(f"  -> FAILED: {filename} — {e}")

        if any_downloaded:
            processed_count += 1

    print("\n" + "="*50)
    print(f"DONE")
    print(f"  Posts with car name found:  {len(data) - skipped_no_car}")
    print(f"  Posts with images:          {processed_count}")
    print(f"  Images downloaded:          {downloaded_count}")
    print(f"  Skipped (no car in caption): {skipped_no_car}")
    print(f"  Skipped (no image/video):   {skipped_no_image}")
    print("="*50)


if __name__ == '__main__':
    main()

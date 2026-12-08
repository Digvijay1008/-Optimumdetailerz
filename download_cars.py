import json
import os
import re
import urllib.request
from urllib.error import URLError

def extract_car_name(caption):
    if not caption:
        return None
    
    # Common premium and mainstream car brands detailed at such studios
    brands = [
        "Porsche", "BMW", "Mercedes", "Mercedes-Benz", "Audi", "Ferrari", 
        "Lamborghini", "Land Rover", "Range Rover", "Jaguar", "Volvo", 
        "Lexus", "Maserati", "McLaren", "Aston Martin", "Bentley", 
        "Rolls Royce", "Skoda", "Volkswagen", "VW", "Toyota", 
        "Honda", "TATA", "Mahindra", "Hyundai", "Kia", "Ford", "Jeep"
    ]
    
    lines = caption.split('\n')
    for line in lines:
        for brand in brands:
            # Word boundary regex to accurately match brands
            pattern = r'\b' + re.escape(brand) + r'\b'
            if re.search(pattern, line, re.IGNORECASE):
                # Extract the brand and the next 1-2 words as the model
                words = re.findall(r'\b\w+\b', line)
                brand_words = brand.split()
                
                for i in range(len(words)):
                    if words[i].lower() == brand_words[0].lower():
                        car_name = brand
                        # offset to skip multi-word brands like "Range Rover"
                        offset = i + len(brand_words) 
                        
                        if offset < len(words):
                            car_name += " " + words[offset]
                        if offset + 1 < len(words) and words[offset+1].lower() not in ["in", "detailed", "the", "a", "is", "for", "and", "with", "by", "protected", "ceramic", "ppf"]:
                            car_name += " " + words[offset+1]
                        
                        return car_name
    return None

def main():
    json_file = 'dataset_instagram-scraper_2026-07-25_13-54-07-438.json'
    base_dir = os.path.join('public', 'assets', 'cars')
    
    if not os.path.exists(json_file):
        print(f"File not found: {json_file}")
        return

    with open(json_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    os.makedirs(base_dir, exist_ok=True)
    
    downloaded_count = 0
    max_cars_to_process = 30  # Cap the downloads so it doesn't take forever

    for post in data:
        caption = post.get('caption', '')
        car_name = extract_car_name(caption)
        
        if car_name:
            print(f"Found car: {car_name}")
            # Sanitize folder name
            folder_name = "".join([c if c.isalnum() or c in " _-" else "_" for c in car_name]).strip()
            car_dir = os.path.join(base_dir, folder_name)
            os.makedirs(car_dir, exist_ok=True)
            
            images = []
            if post.get('type') == 'Sidecar':
                if 'images' in post and post['images']:
                    images = post['images']
                elif 'childPosts' in post:
                    images = [child.get('displayUrl') for child in post['childPosts'] if child.get('displayUrl') and child.get('type') == 'Image']
            elif post.get('type') == 'Image' and post.get('displayUrl'):
                images = [post['displayUrl']]
                
            # Strictly ignore anything that isn't explicitly an image
            if not images:
                print(f"Skipping {car_name} (No valid image found, likely a video thumbnail)")
                continue
                
            downloaded_for_this_car = False
            for idx, img_url in enumerate(images):
                if not img_url: continue
                    
                ext = img_url.split('?')[0].split('.')[-1]
                if ext not in ['jpg', 'png', 'jpeg', 'webp']:
                    ext = 'jpg'
                
                filename = f"{folder_name.replace(' ', '_')}_{idx+1}.{ext}"
                filepath = os.path.join(car_dir, filename)
                
                if not os.path.exists(filepath):
                    try:
                        urllib.request.urlretrieve(img_url, filepath)
                        print(f"  -> Downloaded {filename}")
                        downloaded_for_this_car = True
                    except Exception as e:
                        print(f"  -> Failed to download {filename}: {e}")
                else:
                    print(f"  -> {filename} already exists")
                    downloaded_for_this_car = True
                    
            if downloaded_for_this_car:
                downloaded_count += 1
                
            if downloaded_count >= max_cars_to_process:
                print("Reached maximum limit for downloading cars.")
                break

if __name__ == '__main__':
    main()

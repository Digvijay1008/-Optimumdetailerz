import json
import collections

def analyze():
    with open('dataset_Google-Maps-Reviews-Scraper_2026-07-25_14-20-32-656.json', 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    print(f"Total reviews extracted: {len(data)}")
    
    total_stars = 0
    valid_reviews = 0
    
    candidates = []
    
    for i, review in enumerate(data):
        stars = review.get('stars', 0)
        text = review.get('text', '') or ''
        
        if stars > 0:
            total_stars += stars
            valid_reviews += 1
            
        if len(text) > 50 and stars >= 4:
            candidates.append({
                'idx': i,
                'name': review.get('name'),
                'stars': stars,
                'text': text,
                'date': review.get('publishAt')
            })
            
    avg_rating = total_stars / valid_reviews if valid_reviews > 0 else 0
    print(f"Average rating from data: {avg_rating:.2f}")
    print(f"Valid reviews with rating: {valid_reviews}")
    print("\n--- Potential Candidates (Top 20 by length/keyword) ---")
    
    keywords = ['ppf', 'ceramic', 'amol', 'honest', 'detail', 'trust', 'quality', 'recommend']
    
    for c in candidates:
        text_lower = c['text'].lower()
        score = sum(1 for kw in keywords if kw in text_lower)
        c['score'] = score
        
    # Sort by score then length
    candidates.sort(key=lambda x: (x['score'], min(len(x['text']), 500)), reverse=True)
    
    for c in candidates[:20]:
        print(f"[{c['idx']}] {c['name']} ({c['stars']} stars, score: {c['score']}) - {c['date']}")
        safe_text = c['text'][:300].encode('ascii', 'ignore').decode('ascii')
        print(f"\"{safe_text}...\"")
        print("-")

if __name__ == '__main__':
    analyze()

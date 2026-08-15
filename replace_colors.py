import os
import re

color_map = {
    'heading': 'var(--c-heading)',
    'body': 'var(--c-body)',
    'product': 'var(--c-product)',
    'nav': 'var(--c-nav)',
    'price': 'var(--c-price)',
    'label': 'var(--c-label)',
}

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Heuristics for replacing based on context
    
    # Nav links in Navbar.tsx
    if 'Navbar.tsx' in filepath:
        content = re.sub(r'text-\[var\(--maroon-deep\)\](/80)?', 'text-[var(--c-nav)]', content)
        content = re.sub(r'text-\[var\(--maroon\)\]', 'text-[var(--c-nav)]', content)
        
    # Product Grid
    if 'ProductGrid.tsx' in filepath or 'Products.tsx' in filepath or 'product.' in filepath:
        # Product names (usually inside h3)
        content = re.sub(r'(<h3[^>]*?text-\[)var\(--maroon-deep\)(\][^>]*>)', r'\1var(--c-product)\2', content)
        # Prices
        content = re.sub(r'(<span[^>]*?text-\[)var\(--maroon\)(\][^>]*>\{p\.price\})', r'\1var(--c-price)\2', content)
        content = re.sub(r'(text-\[)var\(--maroon\)(\])([^>]*>\{quickView\.price\})', r'\1var(--c-price)\2\3', content)

    # Headings
    content = re.sub(r'(<h[1-6][^>]*?text-\[)var\(--maroon-deep\)(\])', r'\1var(--c-heading)\2', content)
    content = re.sub(r'(<h[1-6][^>]*?text-\[)var\(--maroon\)(\])', r'\1var(--c-heading)\2', content)

    # Labels/Eyebrow (usually uppercase tracking-widest text-[10px] etc)
    content = re.sub(r'(uppercase[^>]*?text-\[)var\(--maroon\)(\])', r'\1var(--c-label)\2', content)
    content = re.sub(r'(uppercase[^>]*?text-\[)var\(--maroon-deep\)(\])', r'\1var(--c-label)\2', content)

    # General body text (fallback)
    content = re.sub(r'text-\[var\(--maroon-deep\)\]', 'text-[var(--c-body)]', content)
    content = re.sub(r'text-\[var\(--maroon\)\]', 'text-[var(--c-body)]', content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

for root, dirs, files in os.walk('src'):
    for file in files:
        if file.endswith('.tsx'):
            process_file(os.path.join(root, file))

print("Done replacing.")

from pathlib import Path
p=Path('Portfolio website.html')
text=p.read_text(encoding='utf-8')
start=text.find('<style>')
if start==-1:
    print('no start')
else:
    area=text[start:start+5000]
    out=Path('style_area_snippet.txt')
    out.write_text(area, encoding='utf-8')
    print('wrote style_area_snippet.txt', len(area))
    # show positions of closing angle brackets in area
    for i,ch in enumerate(area[:500]):
        if ch in '<>':
            print(i, ch, repr(area[i-20:i+20]))
    # print if any </style> in area
    import re
    m=re.search(r'</\s*style\s*>', area, flags=re.IGNORECASE)
    print('regex match', bool(m), m.start() if m else None)

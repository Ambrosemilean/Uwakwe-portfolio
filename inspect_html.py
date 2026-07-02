from pathlib import Path
p = Path('Portfolio website.html')
text = p.read_text(encoding='utf-8')
print(repr(text[:1200]))
print('HAS_STYLE', '<style>' in text)
print('HAS_END_STYLE', '</style>' in text)
print('START_INDEX', text.find('<style>'))
print('END_INDEX', text.find('</style>', text.find('<style>')))

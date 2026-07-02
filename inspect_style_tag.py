from pathlib import Path
p = Path('Portfolio website.html')
text = p.read_text(encoding='utf-8')
print('len', len(text))
print('style start', text.find('<style>'))
print('style end', text.find('</style>'))
print('lower style end', text.lower().find('</style>'))
for tag in ['</style>', '</STYLE>', '<style >', '<style>']:
    idx = text.find(tag)
    print(repr(tag), idx)
if text.find('</style>') == -1 and text.lower().find('</style>') == -1:
    # show some tail around expected area after 2000 chars from style start
    ss = text.find('<style>')
    if ss != -1:
        print('near style start sample:', repr(text[ss:ss+2000])[:1000])

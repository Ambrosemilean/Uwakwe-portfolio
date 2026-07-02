from pathlib import Path
p = Path('Portfolio website.html')
text = p.read_text(encoding='utf-8')
start = text.find('<style>')
end = text.find('</style>', start)
if start == -1 or end == -1:
    raise SystemExit('style tag not found')
end += len('</style>')
new = text[:start] + '<link rel="stylesheet" href="style.css">\n' + text[end:]
p.write_text(new, encoding='utf-8')
print('removed inline style block')

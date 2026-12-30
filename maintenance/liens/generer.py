"""Construit un bloc Apache à partir du sitemap public et des exports id,slug des articles publiés."""
import csv, json, re, sys
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).parent
PREFIX = 'https://akwaba-infos.fr/article/'

def check(s):
    if not re.fullmatch('[a-zA-Z0-9_-]+',s):
        raise ValueError('Adresse incorrecte : '+s)
    return s

def generate(live, exports):
    if not live:
        raise ValueError('Sitemap sans article')
    aliases=json.loads((ROOT/'aliases.json').read_text())
    def add(a,b):
        if a and a!=b and a not in live:
            if aliases.setdefault(a,b)!=b:
                raise ValueError('Correspondance ambiguë : '+a)
    for s in sorted(live):
        check(s)
        add(s.strip('-'),s)
    if exports:
        latest=exports[-1]
        for old in exports[:-1]:
            for key,source in old.items():
                target=latest.get(key)
                if target in live:
                    add(source,target)
    rules=['# BEGIN AKWABA URL','RewriteEngine On']
    for src,dst in sorted(aliases.items()):
        if src in live or dst not in live:
            continue
        rules.append(f'RewriteRule ^article/{check(src)}/?$ /article/{check(dst)} [R=301,L]')
    return '\n'.join(rules+['# END AKWABA URL',''])

def load_csv(path):
    result={}
    with open(path,encoding='utf-8-sig',newline='') as f:
        for row in csv.DictReader(f):
            key=row['id'].strip()
            if not key or key in result:
                raise ValueError('Identifiant manquant ou dupliqué')
            result[key]=check(row['slug'])
    return result

if __name__=='__main__':
    root=ET.parse(sys.argv[1]).getroot()
    urls={e.text[len(PREFIX):] for e in root.findall('./{*}url/{*}loc') if e.text and e.text.startswith(PREFIX)}
    print(generate(urls,[load_csv(p) for p in sys.argv[2:]]),end='')

#!/usr/bin/env python3
"""Builds the WordPress plugin that puts the new site live: rp-site-publicar/rp-site-novo-VERSION.zip
Run from the repo root: python3 rp-site-fonte/empacotar.py"""
import os, re, shutil, subprocess, sys, tempfile, zipfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'rp-site-publicar'); os.makedirs(OUT, exist_ok=True)
NAME = 'rp-site-novo'; ASSETS = f'/wp-content/plugins/{NAME}/site/assets/'
BANNED = re.compile(r"workers.{0,8}comp|background check|fully certified|fully insured|licensed", re.I)  # wording retired by the owner
tmp = tempfile.mkdtemp(); plug = os.path.join(tmp, NAME); site = os.path.join(plug, 'site')
subprocess.run([sys.executable, os.path.join(HERE, 'build.py'), '--prod', site], check=True)
shutil.rmtree(os.path.join(site, 'portfolio'), ignore_errors=True)   # real 301 in the plugin
shutil.copy(os.path.join(HERE, 'llms.txt'), site); shutil.copy(os.path.join(HERE, 'plugin', NAME + '.php'), plug)
n = 0
for d, _, fs in os.walk(site):
    for f in fs:
        if not f.endswith(('.html', '.txt', '.xml', '.js')): continue
        p = os.path.join(d, f); s = open(p, encoding='utf-8').read()
        if BANNED.search(s): sys.exit(f'{p}: {BANNED.search(s)[0]!r} is not allowed')
        if f.endswith('.html'):
            s = s.replace('/assets/', ASSETS).replace('<meta name="robots"', '<meta name="rp-site" content="novo"><meta name="robots"', 1); n += 1
            open(p, 'w', encoding='utf-8').write(s)
VER = re.search(r'\* Version: (\S+)', open(os.path.join(plug, NAME + '.php')).read())[1]
z = os.path.join(OUT, f'{NAME}-{VER}.zip')   # version in the name: old and new zips must not look alike
if os.path.exists(z): os.remove(z)
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f:
    for d, _, fs in os.walk(plug):
        for x in sorted(fs): p = os.path.join(d, x); f.write(p, os.path.relpath(p, tmp))
shutil.rmtree(tmp); print(n, 'html files,', os.path.getsize(z) // 1024, 'KB')

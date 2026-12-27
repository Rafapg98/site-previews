#!/usr/bin/env python3
"""Builds the package the owner uploads: rp-site-publicar/rp-novo.zip + bloco-htaccess.txt
Run from the repo root: python3 rp-site-fonte/empacotar.py"""
import os, re, shutil, subprocess, sys, tempfile, zipfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'rp-site-publicar'); os.makedirs(OUT, exist_ok=True)
tmp = tempfile.mkdtemp(); site = os.path.join(tmp, 'rp-novo')
subprocess.run([sys.executable, os.path.join(HERE, 'build.py'), '--prod', site], check=True)
shutil.rmtree(os.path.join(site, 'portfolio'), ignore_errors=True)   # handled by a real 301 below
shutil.copy(os.path.join(HERE, 'llms.txt'), site)
open(os.path.join(site, 'assets', '.htaccess'), 'w').write('''<IfModule mod_headers.c>
<FilesMatch "\\.(webp|woff2|png|jpg)$">
Header set Cache-Control "public, max-age=2592000"
</FilesMatch>
</IfModule>
''')
slugs = sorted(d for d in os.listdir(site) if os.path.isfile(os.path.join(site, d, 'index.html')))
block = f'''# BEGIN RP NOVO SITE
# Para voltar ao site antigo: apague deste BEGIN ate o END e limpe o cache.
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /
# www -> sem www (so paginas, nunca o painel)
RewriteCond %{{HTTP_HOST}} ^www\\.(.+)$ [NC]
RewriteCond %{{REQUEST_URI}} !^/wp- [NC]
RewriteCond %{{REQUEST_METHOD}} =GET
RewriteRule ^(.*)$ https://%1/$1 [R=301,L]
# home (as telas de edicao do WordPress continuam no WordPress)
RewriteCond %{{QUERY_STRING}} !(^|&)(p|page_id|post_type|preview|preview_id|elementor-preview|elementor_library|rest_route|customize_changeset_uuid|wc-ajax|s)= [NC]
RewriteRule ^$ /rp-novo/index.html [L]
# paginas
RewriteCond %{{QUERY_STRING}} !(^|&)(preview|preview_id|elementor-preview)= [NC]
RewriteRule ^({'|'.join(slugs)})/$ /rp-novo/$1/index.html [L]
RewriteRule ^({'|'.join(slugs)})$ /$1/ [R=301,L]
RewriteRule ^assets/(.+)$ /rp-novo/assets/$1 [L]
RewriteRule ^(sitemap\\.xml|llms\\.txt)$ /rp-novo/$1 [L]
# enderecos antigos
RewriteRule ^portfolio/?$ /projects/ [R=301,L]
RewriteRule ^kitchen-remodeling/?$ /kitchen-renovations/ [R=301,L]
RewriteRule ^bathroom-remodeling/?$ /bathroom-renovations/ [R=301,L]
RewriteRule ^flooring/?$ /services/ [R=301,L]
RewriteRule ^outdoor-pavers/?$ /outdoor-renovation/ [R=301,L]
RewriteRule ^guides-costs/?$ /blog/ [R=301,L]
</IfModule>
# END RP NOVO SITE
'''
open(os.path.join(OUT, 'bloco-htaccess.txt'), 'w').write(block)
z = os.path.join(OUT, 'rp-novo.zip')
if os.path.exists(z): os.remove(z)
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as f:
    for d, _, fs in os.walk(site):
        for n in sorted(fs): p = os.path.join(d, n); f.write(p, os.path.relpath(p, tmp))
shutil.rmtree(tmp); print(len(slugs) + 1, 'pages,', os.path.getsize(z) // 1024, 'KB')

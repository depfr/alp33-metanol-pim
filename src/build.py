import os, sys
# Rakit index.html dari src/. Jalankan dari mana saja: python src/build.py
SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)
def baca(f): return open(os.path.join(SRC, f), encoding='utf-8').read()
coast = baca('coast.json')
mods = ['j1_core.js','j2_sim.js','j3_risk.js','j5_map.js','j6_game.js','j7_qa.js','j8_kerangka.js','j9_strategi.js','j10_keu.js','j11_laporan.js','j12_gd.js','j13_tim.js','j14_bab.js','j17_bim.js','j18_cari.js','j16_home.js','j20_video.js','j15_embed.js','j19_lapbab.js']
mods = [m for m in mods if os.path.exists(os.path.join(SRC, m))]
js = ''.join(baca(f) + '\n' for f in mods).replace('__COAST__', coast)
html = baca('p1_head.html') + baca('p2_body.html') + '\n<script>\n{\n' + js + '\n}\n</script>\n</body>\n</html>\n'
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'index.html')
with open(out, 'w', encoding='utf-8', newline='\n') as f: f.write(html)
print(len(html))

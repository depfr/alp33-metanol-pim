"""Rakit index.html dari bagian-bagian di folder src/. Jalankan: python3 src/build.py"""
import pathlib
S=pathlib.Path(__file__).parent; R=S.parent
coast=(S/'coast.json').read_text()
parts=['j1_core.js','j2_sim.js','j3_risk.js','j5_map.js','j4_slides.js','j6_game.js','j7_qa.js','j8_kerangka.js']
js=''.join((S/f).read_text()+'\n' for f in parts).replace('__COAST__',coast)
html=(S/'p1_head.html').read_text()+(S/'p2_body.html').read_text()+'\n<script>\n{\n'+js+'\n}\n</script>\n</body>\n</html>\n'
(R/'index.html').write_text(html); print('index.html dibuat')

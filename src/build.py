import json
coast=open('/home/claude/img/coast.json').read()
js=''.join(open(f).read()+'\n' for f in ['j1_core.js','j2_sim.js','j3_risk.js','j5_map.js','j4_slides.js','j6_game.js','j7_qa.js','j8_kerangka.js','j9_strategi.js','j10_keu.js','j11_laporan.js','j12_gd.js']).replace('__COAST__',coast)
open('all.js','w').write('{\n'+js+'\n}')
html=open('p1_head.html').read()+open('p2_body.html').read()+'\n<script>\n{\n'+js+'\n}\n</script>\n</body>\n</html>\n'
open('index.html','w').write(html)
print(len(html))

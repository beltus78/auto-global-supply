# Copies cropped photos (out/<veh>_<ptype>[_<side>].jpg) to public/parts/<slug>.jpg
import json,shutil,os,sys
src=sys.argv[1]
rows=json.load(open('scripts/top70-prices.json'))
os.makedirs('public/parts',exist_ok=True)
n=0
for r in rows:
    k=r['veh'].replace(':','_')
    f=f"{src}/{k}_{r['ptype']}.jpg" if r['ptype']=='front-grille' else f"{src}/{k}_{r['ptype']}_{r['side']}.jpg"
    if os.path.exists(f): shutil.copy(f,f"public/parts/{r['slug']}.jpg"); n+=1
print(n,'photos placed')

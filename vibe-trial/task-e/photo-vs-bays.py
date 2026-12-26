"""Compare each model's live bays with the shop glass read off the 2025 photos.
usage: python3 photo-vs-bays.py <repo> [model-substring]  -> per front: photo shop spans vs bay spans (metres from a)."""
import json, math, sys, glob, os
repo = sys.argv[1]; only = sys.argv[2] if len(sys.argv) > 2 else ''
READS = os.path.join(os.path.dirname(os.path.abspath(__file__)),'narrow-fronts.json')
NARROW = os.path.join(os.path.dirname(os.path.abspath(__file__)),'narrow.json')
def rd2wgs(x, y):
    dx = (x - 155000) * 1e-5; dy = (y - 463000) * 1e-5
    K = [(0,1,3235.65389),(2,0,-32.58297),(0,2,-0.2475),(2,1,-0.84978),(0,3,-0.0665),(2,2,-0.01709),(1,0,-0.00738),(4,0,0.0053),(2,3,-3.9e-4),(4,1,3.3e-4),(1,1,-1.2e-4)]
    L = [(1,0,5260.52916),(1,1,105.94684),(1,2,2.45656),(3,0,-0.81885),(1,3,0.05594),(3,1,-0.05607),(0,1,0.01199),(3,2,-0.00256),(1,4,0.00128),(0,2,2.2e-4),(2,0,-2.2e-4),(5,0,2.6e-4)]
    lat = 52.15517440 + sum(c * dx**p * dy**q for p, q, c in K) / 3600
    lng = 5.38720621 + sum(c * dx**p * dy**q for p, q, c in L) / 3600
    return lng, lat
def side(rec):
    a = rd2wgs(rec['a']['x'], rec['a']['y']); b = rd2wgs(rec['b']['x'], rec['b']['y'])
    kx = 111320 * math.cos(math.radians(a[1])); ky = 111320
    ux, uy = (b[0]-a[0])*kx, (b[1]-a[1])*ky; L = math.hypot(ux, uy); ux, uy = ux/L, uy/L
    def proj(p):
        px, py = (p[0]-a[0])*kx, (p[1]-a[1])*ky
        return px*ux + py*uy, abs(-px*uy + py*ux)
    return proj
models = {p['pand'][-16:]: p['model'] for p in json.load(open(NARROW))['pands']}
cars = {}
# the published table: every model's bays (landmark sidecars, per-house recipes, block faces) where the game draws them
for pid, bl in json.load(open(f'{repo}/public/data/extracts/amsterdam/retail-bays.json'))['bays'].items():
    cars.setdefault(pid[-16:], []).extend(bl)
tot = [0, 0]; rows = []
for r in json.load(open(READS)):
    pid = r['pand'][-16:]; m = models.get(pid, '?')
    if only and only not in m: continue
    if r.get('blocked'): continue
    glass = [o['x'] for o in r['openings'] if o['what'] in ('window', 'shop-door') and o['z'][0] < 1.6]
    proj = side(r); bays = []
    for b in cars.get(pid, []):
        (sa, da), (sb, db) = proj(b['a']), proj(b['b'])
        if max(da, db) < 6: bays.append(sorted([round(sa, 2), round(sb, 2)]))
    def cov(spans, by):
        return sum(max(0, min(x1, y1) - max(x0, y0)) for x0, x1 in spans for y0, y1 in by)
    g = sum(x1 - x0 for x0, x1 in glass); c = cov(glass, bays)
    tot[0] += g; tot[1] += c
    rows.append((round(c / g, 2) if g else 1, m, pid[-6:], r['width'], glass, bays, [(o['what'], o['x']) for o in r['openings'] if o['what'] == 'home-door']))
rows.sort()
for row in rows:
    if row[0] < 0.75: print(*row)
print(f'photo shop glass covered by live bays: {tot[1]:.0f} of {tot[0]:.0f} m ({tot[1]/max(tot[0],1):.0%}); fronts under 75 %: {sum(r[0] < 0.75 for r in rows)} of {len(rows)}')

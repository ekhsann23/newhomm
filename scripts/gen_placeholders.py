import sys, os
out = sys.argv[1]
W, H = 1200, 900

def frame(sky1, sky2, ground, body, label):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" role="img" aria-label="{label}">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky1}"/><stop offset="1" stop-color="{sky2}"/></linearGradient></defs>
<rect width="{W}" height="{H}" fill="url(#s)"/>
<rect y="{H-170}" width="{W}" height="170" fill="{ground}"/>
{body}
<text x="{W-28}" y="{H-24}" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="22" fill="#ffffff" fill-opacity=".85" letter-spacing="3">PLACEHOLDER · new.Homm</text>
</svg>'''

def windows(x, y, cols, rows, w, h, gx, gy, fill, frame_c=None):
    s = ''
    for r in range(rows):
        for c in range(cols):
            s += f'<rect x="{x+c*(w+gx)}" y="{y+r*(h+gy)}" width="{w}" height="{h}" rx="3" fill="{fill}"/>'
    return s

def tree(x, y, r, c='#5f7f62'):
    return f'<rect x="{x-6}" y="{y}" width="12" height="{r*1.4}" fill="#6b5a4a"/><circle cx="{x}" cy="{y-r*0.2}" r="{r}" fill="{c}"/><circle cx="{x-r*.6}" cy="{y+r*.2}" r="{r*.7}" fill="{c}" opacity=".9"/>'

def palm(x, y, h):
    s = f'<path d="M{x} {y} q 14 {-h/2} 4 {-h}" stroke="#7a6a55" stroke-width="10" fill="none"/>'
    tx, ty = x+4, y-h
    for dx, dy in [(-90,20),(90,20),(-70,-30),(70,-30),(0,-60)]:
        s += f'<path d="M{tx} {ty} q {dx/2} {dy-30} {dx} {dy}" stroke="#3f6b4e" stroke-width="14" fill="none" stroke-linecap="round"/>'
    return s

imgs = {}

# modern house
b = '<rect x="250" y="380" width="520" height="350" fill="#f4f4f2"/><rect x="560" y="260" width="400" height="470" fill="#2f3337"/>'
b += '<rect x="230" y="360" width="560" height="26" fill="#2f3337"/><rect x="540" y="240" width="440" height="26" fill="#1f2226"/>'
b += windows(600, 300, 3, 2, 90, 150, 25, 40, '#cfe0ea')
b += '<rect x="300" y="450" width="220" height="190" fill="#a9c4d3"/><rect x="390" y="560" width="60" height="170" fill="#8a6a4e"/>'
b += tree(140, 600, 70) + tree(1080, 600, 60)
imgs['house-modern'] = frame('#dbe7ef', '#f6f2ec', '#c9d3c0', b, 'Ilustrasi rumah modern')

# apartment
b = '<rect x="380" y="120" width="440" height="610" fill="#3d5a73"/><rect x="820" y="260" width="180" height="470" fill="#e9edf0"/><rect x="200" y="320" width="180" height="410" fill="#e9edf0"/>'
b += windows(410, 150, 5, 9, 62, 44, 20, 20, '#9fc3dd')
b += windows(840, 290, 2, 7, 60, 40, 20, 22, '#b9c6cf') + windows(220, 350, 2, 6, 60, 40, 20, 22, '#b9c6cf')
imgs['apartment'] = frame('#9cc8ea', '#e8f3fb', '#b7c4b5', b, 'Ilustrasi gedung apartemen')

# villa
b = '<rect x="260" y="420" width="680" height="300" fill="#fbf7f0"/><polygon points="220,430 600,270 980,430" fill="#b45f45"/>'
b += windows(320, 500, 4, 1, 110, 150, 45, 0, '#9cc7d8')
b += '<rect x="230" y="700" width="740" height="40" fill="#e8dfcf"/><rect x="300" y="740" width="600" height="60" rx="8" fill="#6fc3d6"/>'
b += palm(150, 730, 330) + palm(1060, 730, 300)
imgs['villa'] = frame('#7fc4ea', '#fdebd6', '#d9c9a5', b, 'Ilustrasi villa tropis')

# land
b = '<path d="M0 560 Q 300 470 600 540 T 1200 520 V 900 H0z" fill="#9bbf7a"/><path d="M0 650 Q 400 590 800 660 T 1200 640 V 900 H0z" fill="#7da862"/>'
b += '<rect x="420" y="560" width="8" height="140" fill="#fff"/><rect x="780" y="580" width="8" height="140" fill="#fff"/><path d="M424 600 L784 620" stroke="#F04450" stroke-width="5" stroke-dasharray="14 10"/>'
b += tree(180, 520, 60, '#4e7a4f') + tree(1020, 500, 70, '#4e7a4f')
imgs['land'] = frame('#a8d3f0', '#f3f7ea', '#7da862', b, 'Ilustrasi kavling tanah')

# commercial
b = '<rect x="220" y="300" width="760" height="430" fill="#ececec"/><rect x="220" y="300" width="760" height="70" fill="#2a2a2a"/>'
b += '<text x="600" y="348" text-anchor="middle" font-family="Inter,Arial" font-size="32" fill="#fff" letter-spacing="8">RUANG USAHA</text>'
b += '<rect x="260" y="420" width="680" height="310" fill="#a3bfcf"/>' + ''.join(f'<rect x="{260+i*170}" y="420" width="6" height="310" fill="#2a2a2a"/>' for i in range(5))
imgs['commercial'] = frame('#cfdde8', '#f5f5f5', '#bdbdbd', b, 'Ilustrasi properti komersial')

# interior kitchen
b = '<rect width="1200" height="900" fill="#efe9e1"/><rect x="0" y="620" width="1200" height="280" fill="#7a5c45"/>'
b += '<rect x="120" y="160" width="520" height="200" fill="#4a3426"/>' + windows(140, 180, 4, 1, 110, 160, 14, 0, '#5b4031')
b += '<rect x="700" y="160" width="380" height="300" fill="#dfeef3"/><rect x="700" y="300" width="380" height="8" fill="#fff"/><rect x="886" y="160" width="8" height="300" fill="#fff"/>'
b += '<rect x="260" y="470" width="640" height="200" fill="#5b4031"/><rect x="240" y="455" width="680" height="24" fill="#d9d2c7"/>'
b += '<path d="M380 120 V260" stroke="#333" stroke-width="3"/><path d="M350 260 h60 l-12 30 h-36z" fill="#333"/><path d="M780 120 V260" stroke="#333" stroke-width="3"/><path d="M750 260 h60 l-12 30 h-36z" fill="#333"/>'
imgs['interior'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="Ilustrasi interior dapur">' + b + '<text x="1172" y="876" text-anchor="end" font-family="Inter,Arial" font-size="22" fill="#fff" fill-opacity=".85" letter-spacing="3">PLACEHOLDER · new.Homm</text></svg>'

# porch
b = '<rect width="1200" height="900" fill="#e9eef3"/>' + ''.join(f'<rect x="0" y="{i*34}" width="760" height="30" fill="#8ea2b5"/>' for i in range(27))
b += '<rect x="120" y="260" width="200" height="560" fill="#1e2a35"/><rect x="430" y="300" width="200" height="300" fill="#f4f7fa" stroke="#fff" stroke-width="14"/>'
b += '<rect x="760" y="0" width="440" height="900" fill="#cfe3c2"/><rect x="0" y="820" width="1200" height="80" fill="#cfc6b8"/>'
b += '<rect x="830" y="600" width="200" height="140" rx="20" fill="#f2f2f2"/><rect x="840" y="740" width="12" height="80" fill="#ddd"/><rect x="1008" y="740" width="12" height="80" fill="#ddd"/>'
imgs['porch'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="Ilustrasi teras rumah">' + b + '<text x="1172" y="876" text-anchor="end" font-family="Inter,Arial" font-size="22" fill="#555" letter-spacing="3">PLACEHOLDER · new.Homm</text></svg>'

# hero grayscale classic house (tall)
hb = '<rect width="1200" height="1000" fill="#e6e6e6"/><rect y="800" width="1200" height="200" fill="#9a9a9a"/>'
hb += '<polygon points="140,520 420,180 700,520" fill="#3a3a3a"/><rect x="180" y="500" width="480" height="320" fill="#5a5a5a"/>'
hb += '<polygon points="560,470 840,130 1120,470" fill="#2e2e2e"/><rect x="600" y="450" width="480" height="370" fill="#6a6a6a"/>'
hb += windows(240, 560, 3, 2, 90, 100, 50, 40, '#e9e9e9') + windows(660, 520, 3, 2, 100, 110, 50, 50, '#f2f2f2')
hb += '<rect x="370" y="330" width="100" height="110" fill="#efefef"/><rect x="790" y="290" width="100" height="120" fill="#efefef"/>'
hb += '<text x="1172" y="976" text-anchor="end" font-family="Inter,Arial" font-size="22" fill="#fff" letter-spacing="3">PLACEHOLDER · new.Homm</text>'
imgs['hero-house'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1000" role="img" aria-label="Ilustrasi rumah klasik hitam putih">' + hb + '</svg>'

# tall building (features) portrait
tb = '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7fc4"/><stop offset="1" stop-color="#cfe2f3"/></linearGradient></defs><rect width="900" height="1100" fill="url(#s)"/>'
tb += '<circle cx="180" cy="200" r="90" fill="#fff" opacity=".7"/><circle cx="260" cy="210" r="70" fill="#fff" opacity=".7"/>'
tb += '<polygon points="300,1100 380,180 760,260 760,1100" fill="#f3f3f3"/><polygon points="300,1100 380,180 300,240" fill="#d8d8d8"/>'
tb += windows(430, 300, 4, 11, 60, 50, 22, 26, '#3e4650')
tb += '<text x="872" y="1076" text-anchor="end" font-family="Inter,Arial" font-size="22" fill="#555" letter-spacing="3">PLACEHOLDER · new.Homm</text>'
imgs['building-tall'] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1100" role="img" aria-label="Ilustrasi gedung tinggi">' + tb + '</svg>'

# contact wood house
b = '<rect x="230" y="330" width="760" height="400" fill="#7b5b40"/><polygon points="200,340 560,120 1020,340" fill="#3a3a3a"/>'
b += ''.join(f'<rect x="{250+i*95}" y="360" width="10" height="370" fill="#5a412d"/>' for i in range(8))
b += '<rect x="230" y="520" width="760" height="14" fill="#5a412d"/>' + windows(270, 380, 7, 1, 75, 120, 20, 0, '#c9d3d6') + windows(270, 560, 7, 1, 75, 140, 20, 0, '#b8c3c6')
b += tree(110, 600, 90, '#3b5a3d') + tree(1100, 580, 100, '#3b5a3d')
imgs['house-wood'] = frame('#c9cfd3', '#eef0f0', '#4f6a4a', b, 'Ilustrasi rumah kayu')

os.makedirs(out, exist_ok=True)
for k, v in imgs.items():
    open(os.path.join(out, k + '.svg'), 'w').write(v)
print(len(imgs), 'files')

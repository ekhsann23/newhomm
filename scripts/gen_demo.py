import json, sys, os
root = sys.argv[1]
P = '/images/placeholders/'
def IMG(k):
    # 'photo-…' = foto gratis Unsplash (Unsplash License); selain itu placeholder SVG lokal
    return 'https://images.unsplash.com/' + k if k.startswith('photo-') else P + k + '.svg'
ADDR = 'Alamat demo — bukan properti nyata'
cats = [
  ('house','House','Rumah tapak untuk keluarga, dari rumah minimalis hingga hunian premium.','photo-1591474200742-8e512e6f98f8',1),
  ('apartment','Apartment','Unit apartemen praktis di pusat kota.','photo-1624204386084-dd8c05e32226',2),
  ('villa','Villa','Villa untuk hunian maupun investasi sewa.','photo-1581974206939-b42731ea9dc9',3),
  ('land','Land','Kavling tanah siap bangun.','photo-1494187570835-b188e7f0f26e',4),
  ('commercial','Commercial Property','Ruko, kantor, dan ruang usaha.','photo-1621831337128-35676ca30868',5),
]
props = [
 dict(n=1,title='Oscanada Residence',type='house',price=3250000000,period='sale',loc='Jakarta Selatan',la=180,ba=220,bed=4,bath=3,fl=2,fac=['Carport 2 mobil','Taman belakang','Dapur bersih & kotor','Keamanan 24 jam'],st='available',feat=True,rating=4.8,imgs=['photo-1580587771525-78b9dba3b914','photo-1600121848594-d8644e57abab'],days=2),
 dict(n=2,title='Pullman Loft',type='apartment',price=12500000,period='month',loc='Jakarta Pusat',la=None,ba=56,bed=1,bath=1,fl=1,fac=['Kolam renang','Gym','Akses kartu','Furnished'],st='available',feat=False,rating=4.5,imgs=['photo-1545324418-cc1a3fa10c00','photo-1617228069096-4638a7ffc906'],days=4),
 dict(n=3,title='Holiday Villa Canggu',type='villa',price=45000000,period='month',loc='Badung, Bali',la=300,ba=210,bed=3,bath=3,fl=2,fac=['Private pool','Taman tropis','Furnished','Dekat pantai'],st='available',feat=True,rating=5,imgs=['photo-1613977257592-4871e5fcd7c4','photo-1590476490365-e1a8e952fee4'],days=1),
 dict(n=4,title='Venice Townhouse',type='house',price=1850000000,period='sale',loc='Tangerang Selatan',la=120,ba=150,bed=3,bath=2,fl=2,fac=['One gate system','Taman','Carport'],st='available',feat=True,rating=4.6,imgs=['photo-1628744448840-55bdb2497bd4','photo-1556911220-bff31c812dba'],days=6),
 dict(n=5,title='Grizzly Cottage',type='house',price=2100000000,period='sale',loc='Bandung',la=250,ba=190,bed=4,bath=3,fl=2,fac=['Teras luas','Udara sejuk','Carport','Halaman depan'],st='sold',feat=True,rating=4.7,imgs=['photo-1518107784960-eb57c673a7ba','photo-1598928506311-c55ded91a20c'],days=9),
 dict(n=6,title='Kavling Hijau Sentul',type='land',price=950000000,period='sale',loc='Bogor',la=400,ba=None,bed=None,bath=None,fl=None,fac=['SHM (perlu verifikasi)','Akses jalan 6 m','Lingkungan hijau'],st='available',feat=False,rating=None,imgs=['photo-1495107334309-fcf20504a5ab'],days=12),
 dict(n=7,title='Ruko Niaga Darmo',type='commercial',price=180000000,period='year',loc='Surabaya',la=90,ba=240,bed=None,bath=2,fl=3,fac=['Area parkir','Pinggir jalan utama','Listrik 11.000 VA'],st='rented',feat=False,rating=4.2,imgs=['photo-1634316010579-465525ebab20'],days=15),
 dict(n=8,title='Skyline Suites',type='apartment',price=1250000000,period='sale',loc='Surabaya',la=None,ba=72,bed=2,bath=1,fl=1,fac=['City view','Kolam renang','Lobby 24 jam'],st='available',feat=False,rating=4.4,imgs=['photo-1580216643062-cf460548a66a','photo-1600121848594-d8644e57abab'],days=18),
 dict(n=9,title='Rumah Kayu Batu',type='house',price=1400000000,period='sale',loc='Batu, Jawa Timur',la=200,ba=140,bed=3,bath=2,fl=2,fac=['Pemandangan gunung','Balkon','Taman'],st='available',feat=False,rating=4.9,imgs=['photo-1756706718604-ef4af3970e33','photo-1512917774080-9991f1c4c750'],days=21),
]
def slug(s): return ''.join(c if c.isalnum() else '-' for c in s.lower()).strip('-') + '-demo'
def desc(p): return f"[DEMO] Data contoh untuk pengembangan — bukan properti nyata dan tidak untuk dijual/disewakan. {p['title']} adalah contoh listing {dict((c[0],c[1]) for c in cats)[p['type']].lower()} di area {p['loc']} untuk menampilkan tata letak halaman detail. Ganti atau hapus data ini melalui dashboard admin."
pid = lambda n: f'00000000-0000-4000-8000-{n:012d}'
cid = lambda i: f'00000000-0000-4000-9000-{i:012d}'
iid = lambda n,i: f'00000000-0000-4000-a000-{n:06d}{i:06d}'

# --- TS ---
ts_props = []
for p in props:
    imgs = [dict(id=iid(p['n'],i), property_id=pid(p['n']), image_url=IMG(im), alt_text=f"Foto ilustrasi Unsplash, bukan foto {p['title']} (DEMO)", display_order=i) for i,im in enumerate(p['imgs'])]
    ts_props.append(dict(id=pid(p['n']), title=f"{p['title']} (DEMO)", slug=slug(p['title']), description=desc(p), property_type=p['type'], price=p['price'], price_period=p['period'], location=p['loc'], address=ADDR, land_area=p['la'], building_area=p['ba'], bedrooms=p['bed'], bathrooms=p['bath'], floors=p['fl'], facilities=p['fac'], status=p['st'], featured=p['feat'], is_published=True, is_demo=True, rating=p['rating'], created_at=f"__DAYS__{p['days']}", updated_at=f"__DAYS__{p['days']}", property_images=imgs))
ts_cats = [dict(id=cid(c[4]), slug=c[0], name=c[1], description=c[2], image_url=IMG(c[3]), display_order=c[4]) for c in cats]
js = json.dumps(ts_props, ensure_ascii=False, indent=2)
import re
js = re.sub(r'"__DAYS__(\d+)"', r'daysAgo(\1)', js)
ts = f"""// AUTO-GENERATED oleh tools/gen_demo.py — sama dengan supabase/seed.sql.
// Data ini HANYA dipakai saat Supabase belum dikonfigurasi (mode pratinjau).
// Semua item berlabel DEMO dan bukan properti nyata.
import type {{ Category, Property }} from '@/types';

const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();

export const DEMO_CATEGORIES: Category[] = {json.dumps(ts_cats, ensure_ascii=False, indent=2)};

export const DEMO_PROPERTIES: Property[] = {js};
"""
open(os.path.join(root,'src/services/demoData.ts'),'w').write(ts)

# --- SQL ---
def q(v):
    if v is None: return 'null'
    if isinstance(v,bool): return 'true' if v else 'false'
    if isinstance(v,(int,float)): return str(v)
    return "'" + str(v).replace("'","''") + "'"
sql = ["-- Seed data DEMO untuk new.Homm. Semua properti berlabel DEMO dan BUKAN properti nyata.",
       "-- Aman dijalankan ulang (ON CONFLICT DO NOTHING).", "",
       "insert into public.categories (id, name, slug, description, image_url, display_order) values"]
sql.append(',\n'.join(f"  ({q(cid(c[4]))}, {q(c[1])}, {q(c[0])}, {q(c[2])}, {q(IMG(c[3]))}, {c[4]})" for c in cats) + "\non conflict (slug) do nothing;\n")
sql.append("insert into public.properties (id, title, slug, description, property_type, price, price_period, location, address, land_area, building_area, bedrooms, bathrooms, floors, facilities, status, featured, is_published, is_demo, rating, created_at, updated_at) values")
rows=[]
for p in props:
    rows.append(f"  ({q(pid(p['n']))}, {q(p['title']+' (DEMO)')}, {q(slug(p['title']))}, {q(desc(p))}, {q(p['type'])}, {p['price']}, {q(p['period'])}, {q(p['loc'])}, {q(ADDR)}, {q(p['la'])}, {q(p['ba'])}, {q(p['bed'])}, {q(p['bath'])}, {q(p['fl'])}, {q(json.dumps(p['fac'],ensure_ascii=False))}::jsonb, {q(p['st'])}, {q(p['feat'])}, true, true, {q(p['rating'])}, now() - interval '{p['days']} days', now() - interval '{p['days']} days')")
sql.append(',\n'.join(rows) + "\non conflict (slug) do nothing;\n")
sql.append("insert into public.property_images (id, property_id, image_url, alt_text, display_order) values")
rows=[]
for p in props:
    for i,im in enumerate(p['imgs']):
        rows.append(f"  ({q(iid(p['n'],i))}, {q(pid(p['n']))}, {q(IMG(im))}, {q('Foto ilustrasi Unsplash, bukan foto '+p['title']+' (DEMO)')}, {i})")
sql.append(',\n'.join(rows) + "\non conflict (id) do nothing;\n")
settings = {
 'brand_name':'new.Homm','logo_url':None,'hero_headline':'Find Your Dream Home',
 'hero_subheadline':'Temukan hunian impian Anda dengan pilihan properti terbaik, lokasi strategis, dan informasi yang transparan.',
 'brand_description':'Platform pencarian dan promosi properti modern untuk membantu Anda menemukan rumah, apartemen, dan properti yang sesuai kebutuhan.',
 'whatsapp_number':'','contact_email':'','contact_phone':'','office_address':'','social_links':{},'footer_note':''}
sql.append("-- Pengaturan website. Kontak sengaja kosong: isi lewat dashboard admin.")
sql.append("insert into public.website_settings (setting_key, setting_value) values")
sql.append(',\n'.join(f"  ({q(k)}, {q(json.dumps(v,ensure_ascii=False))}::jsonb)" for k,v in settings.items()) + "\non conflict (setting_key) do nothing;\n")
open(os.path.join(root,'supabase/seed.sql'),'w').write('\n'.join(sql))
print('ok')

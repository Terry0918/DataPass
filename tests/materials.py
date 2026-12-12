"""Offline user journeys and independent OOXML checks. Optional second input is a private project."""
from pathlib import Path
from zipfile import ZipFile
from io import BytesIO
from xml.etree import ElementTree as ET
import json,sys,hashlib,tempfile
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(tempfile.mkdtemp())
out.mkdir(parents=True,exist_ok=True)
checks=[];errors=[];web=[]
def check(label,ok):
 if not ok:raise AssertionError(label)
 checks.append(label)
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
def click(a):p.locator(f'[data-act="{a}"]').first.click()
def select(k,v):p.locator(f'[data-decision="{k}"]').select_option(v)
def download(a,name):
 with p.expect_download() as info:click(a)
 f=out/name;info.value.save_as(f);return f
def page(w=1366):
 pg=c.new_page();pg.set_viewport_size({'width':w,'height':910});pg.set_default_timeout(6500)
 pg.on('pageerror',lambda e:errors.append(str(e)))
 pg.on('request',lambda r:web.append(r.url) if r.url.startswith(('http:','https:')) else None)
 pg.on('dialog',lambda d:d.accept());pg.goto((root/'index.html').as_uri());return pg
def extract(data):
 with ZipFile(BytesIO(data)) as z:
  assert z.testzip() is None
  assert set(z.namelist())=={'word/document.xml','word/styles.xml','word/_rels/document.xml.rels','_rels/.rels','[Content_Types].xml'}
  for n in z.namelist():ET.fromstring(z.read(n))
  rels=ET.fromstring(z.read('word/_rels/document.xml.rels'))
  assert len(rels)>1 and all(r.attrib['Target'].startswith('https://') for r in list(rels)[1:])
  body=ET.fromstring(z.read('word/document.xml'))
  assert len(body.findall('.//{*}p'))>=11
  return ''.join(body.itertext())
def check_width():
 return p.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1')
with sync_playwright() as driver:
 b=driver.chromium.launch()
 c=b.new_context(accept_downloads=True,offline=True,locale='zh-CN',permissions=['clipboard-read','clipboard-write'])
 p=page();click('materials')
 check('50 indexed',p.locator('[data-pick]').count()==50)
 check('no fictitious sales facts','采购联系人' not in p.locator('#mat-body').inner_text())
 p.locator('#mat-search').fill('隐私协议')
 check('alias',p.locator('[data-pick="B01"]').count()==1)
 p.locator('details.fill summary').click()
 sentinel='试用 A&B <例> “项目”'
 p.locator('[data-fill="通用/产品"]').fill(sentinel)
 check('live preview',sentinel in p.locator('#mat-body').inner_text())
 doc=download('mat-single','draft.docx')
 check('single editable DOCX',sentinel in extract(doc.read_bytes()))
 check('one blank omits all data',sentinel not in extract(download('mat-empty','blank.docx').read_bytes()))
 click('mat-copy')
 p.wait_for_timeout(150)
 check('copy or manual fallback',sentinel in (p.locator('#copy-text').input_value() if p.locator('#copy-text').count() else p.evaluate('navigator.clipboard.readText()')))
 if p.locator('#copy-text').count():click('close')
 pack=download('mat-blank','DataPass-50-Word.zip')
 check('browser matches shipped bundle',pack.read_bytes()==(root/'DataPass-50-Word.zip').read_bytes())
 with ZipFile(pack) as z:
  names=[n for n in z.namelist() if n.endswith('.docx')]
  check('50 unique safe names and index',len(names)==len({n[:3] for n in names})==50 and len(z.namelist())==51 and not any('/' in n or '\\' in n for n in names))
  for n in names:
   body=extract(z.read(n))
   check('OOXML '+n[:3],sentinel not in body and '内部草稿' in body and '【' in body and n[:3] in body)
  check('blank index omits data',sentinel not in z.read('00 使用说明与材料目录.txt').decode())
 click('mat-pack-site');check('bundle',p.locator('[data-pick]:checked').count()==7)
 click('mat-open-B02');check('shared field',sentinel in p.locator('#mat-body').inner_text())
 click('mat-toggle');check('remove from bundle',p.locator('[data-pick]:checked').count()==6)
 click('mat-clear');p.locator('[data-pick="A03"]').check()
 check('manual selection','已选 1 份' in p.locator('#mat-count').inner_text())
 p.locator('#risk-help summary').click();select('special','yes');select('scale','yes')
 check('DPIA triggered through detail questions','优先做 DPIA' in p.locator('.advisor').inner_text())
 select('special','no');p.locator('#risk-help summary').click()
 for k,v in [('role','c'),('vendor','yes'),('risk','yes'),('route','third'),('exporter','yes'),('adequate','no'),('tool','scc'),('importer','no'),('outRole','c'),('inRole','p'),('auth','specific')]:select(k,v)
 check('module 2', '候选模块二' in p.locator('.verdict').inner_text())
 p.locator('#notice').wait_for(state='hidden');p.evaluate('window.scrollTo(0,0)');p.screenshot(path=out/'decision.png')
 click('mat-recommend');click('mat-open-E03')
 p.locator('#catalog').scroll_into_view_if_needed();p.screenshot(path=out/'catalog.png')
 with ZipFile(download('mat-export','selected.zip')) as z:
  ids=[n[:3] for n in z.namelist()]
  check('conditioned pack',all(k in ids for k in ['E05','E08','E09','E10','E11','D02']) and not any(k in ids for k in ['E04','E06','E07','C01']))
  check('module is filled','候选模块二' in extract(z.read(next(n for n in z.namelist() if n.startswith('E03')))))
 saved=download('save','filled.json')
 p=page();p.locator('#projectfile').set_input_files(saved);p.locator('.guide-top').wait_for()
 click('materials');check('reopened project',sentinel in p.locator('#mat-body').inner_text() and '模块二' in p.locator('.verdict').inner_text() and p.locator('[data-pick="E10"]').is_checked())
 select('adequate','yes');click('mat-recommend')
 check('change to adequacy',p.locator('[data-pick="E05"],[data-pick="E11"]').count()==0)
 click('mat-back');check('return to original view',p.locator('.guide-top').is_visible())
 for w in [360,390,430]:
  p=page(w);click('materials');click('mat-pack-tax')
  check(f'mobile {w}',check_width() and p.locator('[data-pick]').count()==2)
  p.locator('.fill summary').click();check(f'fit input {w}',check_width())
  if w==390:p.screenshot(path=out/'mobile.png',full_page=True)
 if len(sys.argv)>2:
  p=page();p.locator('#projectfile').set_input_files(Path(sys.argv[2]).resolve())
  p.locator('.guide-top,.finding,.steps').first.wait_for();click('materials');click('mat-recommend')
  pilot=download('mat-export','private.zip')
  with ZipFile(pilot) as z:
   ids=[n[:3] for n in z.namelist()]
   check('direct pilot no SCC','B01' in ids and 'E03' not in ids and 'E11' not in ids)
   check('unconfirmed fields stay open','【数据类别】' in extract(z.read(next(n for n in z.namelist() if n.startswith('B01')))))
 check('no external requests or page errors',not web and not errors)
 result={'chromium':b.version,'index':sha(root/'index.html'),'pack':sha(pack),'checks':checks,'errors':errors,'web':web}
 (out/'receipt.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),'utf8')
 print('PASS',len(checks),b.version,sha(pack));b.close()

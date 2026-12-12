"""Offline notice, public sources, purpose matrix and Word table regression."""
from pathlib import Path
from io import BytesIO
from zipfile import ZipFile
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
import hashlib,json,sys,tempfile
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(tempfile.mkdtemp())
out.mkdir(parents=True,exist_ok=True)
errors=[];web=[];checks=[]
def check(k,v):
 if not v:raise AssertionError(k)
 checks.append(k)
def fresh(w=1380):
 p=c.new_page();p.set_viewport_size({'width':w,'height':970});p.set_default_timeout(4500)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('request',lambda r:web.append(r.url) if r.url.startswith(('http:','https:')) else None)
 p.on('dialog',lambda d:d.accept());p.goto((root/'index.html').as_uri());return p
def click(k):p.locator('[data-act="'+k+'"]').first.click()
def ensure_editor():
 if not p.locator('.policy-editor').evaluate('el=>el.open'):p.locator('.policy-editor summary').click()
def market(k):p.locator('#ling-market').select_option(k)
def download(k,name):
 with p.expect_download() as info:click(k)
 f=out/name;info.value.save_as(f);return f
def source(k,v):p.locator('[data-fill="'+k+'"]').fill(v)
def trans(k,v):p.locator('[data-field="'+k+'"]').fill(v)
def table(data):
 with ZipFile(BytesIO(data)) as z:
  assert z.testzip() is None
  x=ET.fromstring(z.read('word/document.xml'))
  assert len(x.findall('.//{*}tbl'))==1
  rows=[[''.join(cell.itertext()) for cell in r.findall('{*}tc')] for r in x.findall('.//{*}tr')]
  assert all(len(r)==5 for r in rows)
  return rows
def see(k):return p.locator(k).inner_text()
def width():return p.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1')
with sync_playwright() as drv:
 b=drv.chromium.launch();c=b.new_context(offline=True,accept_downloads=True,locale='zh-CN')
 p=fresh();click('materials');market('de');p.locator('[data-tongue="en"]').check()
 p.locator('.policy-sources summary').click()
 links=p.locator('.policy-sources a').evaluate_all('els=>els.map(el=>el.href)')
 check('8 separate authority and model links',len(set(links))==8 and all(t.startswith('https://') for t in links))
 check('pinned open templates',sum('/blob/' in x for x in links)==4 and sum('general-legal' in x.lower() for x in links)==2)
 p.locator('#preview').evaluate('(el)=>el.scrollIntoView()');p.screenshot(path=out/'sources.png')
 p.locator('.policy-sources summary').click()
 p.locator('details.fill summary').click()
 for k,v in zip(['通用/目的','B01/对应数据','通用/依据','通用/接收方','通用/保留期限'],['回复主动询价','工作邮箱','待核示例依据','销售团队','示例期限甲']):source(k,v)
 p.locator('.policy-editor summary').click();click('policy-order')
 for k,v in zip(['目的','对应数据','依据','接收方','保留期限'],['发出货物','收件地址','待核示例乙','物流商','示例期限乙']):source('B01/清单.eu.order.'+k,v)
 check('second purpose and simple first row','发出货物' in see('.policy-scroll') and '工作邮箱' in see('.policy-scroll'))
 p.locator('.policy-scroll').screenshot(path=out/'detail.png')
 p.locator('.policy-scroll').evaluate('(el)=>el.scrollIntoView({block:"center"})');p.screenshot(path=out/'table.png')
 z=table(download('mat-single','cn.docx').read_bytes())
 check('native Word table CN',len(z)==3 and z[1][1]=='工作邮箱' and z[2][3]=='物流商')
 click('ling-set-en');check('open editor after changing language',p.locator('.policy-editor').evaluate('el=>el.open'))
 check('untranslated CN suppressed','发出货物' not in see('#mat-body'))
 trans('清单.eu.order.目的','Ship goods');trans('清单.eu.order.对应数据','Address <A> & B')
 t=table(download('ling-doc','en.docx').read_bytes())
 check('EN row and escape','Ship goods' in t[2][0] and t[2][1]=='Address <A> & B' and '物流商' not in str(t))
 check('blank export excludes project',len(table(download('ling-empty','blank.docx').read_bytes()))==2)
 saved=download('save','case.json')
 p=fresh();p.locator('#projectfile').set_input_files(saved);p.locator('.guide-top').wait_for()
 click('materials');click('ling-set-en')
 check('reopen row', 'Ship goods' in see('.policy-scroll'))
 click('ling-set-source');p.locator('.policy-editor summary').click()
 source('B01/清单.eu.order.目的','重新定稿')
 click('ling-set-en')
 check('changed source stops use','Ship goods' not in see('#mat-body') and '待重译' in see('#missing'))
 ensure_editor();click('policy-order')
 check('hidden removed from preview and output',len(table(download('ling-doc','removed.docx').read_bytes()))==2)
 click('policy-order');market('ca');click('ling-open-B01')
 check('EU rows do not migrate to California',len(p.locator('.policy-scroll tbody tr').all())==1 and 'Sale or sharing' in see('.policy-scroll'))
 ensure_editor();click('policy-promo');trans('清单.us.promo.出售共享明细','Sample decision')
 with ZipFile(download('ling-core','us.zip')) as z:
  t=table(z.read('B01-us-en.docx'))
  check('California has independent purpose table',t[2][3]=='Sample decision' and 'Address' not in str(t))
  check('credit inside guide','General Legal' in z.read('00 语言交付清单.txt').decode())
 raw=download('policy-pack','privacy.zip').read_bytes()
 check('14 blank drafts match shipped pack after project input',raw==(root/'DataPass-Privacy.zip').read_bytes())
 click('mat-go-B03')
 check('short notice references and no full matrix',p.locator('.policy-sources a').count()==8 and p.locator('.policy-editor').count()==0)
 click('mat-go-B01')
 check('paired navigation keeps US filing','Sale or sharing' in see('.policy-scroll') and 'Sample decision' in see('.policy-scroll'))
 for w in [360,390,430]:
  p=fresh(w);click('materials');market('fr');click('ling-open-B01')
  p.locator('.policy-editor summary').click();click('policy-quote')
  check('mobile '+str(w),width())
 check('offline no page errors',not web and not errors)
 (out/'receipt.json').write_text(json.dumps({'checks':checks,'web':web,'errors':errors,'links':links,'index':hashlib.sha256((root/'index.html').read_bytes()).hexdigest(),'version':b.version},ensure_ascii=False,indent=2),'utf8')
 print('PASS',len(checks),b.version);b.close()

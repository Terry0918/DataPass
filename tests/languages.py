"""Run from a release checkout. Only fabricated company facts are used."""
from pathlib import Path
from zipfile import ZipFile
from io import BytesIO
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
import hashlib,sys,tempfile,json,re
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else Path(tempfile.mkdtemp())
out.mkdir(parents=True,exist_ok=True)
errors=[];remote=[];checks=[]
def check(k,v):
 if not v:raise AssertionError(k)
 checks.append(k)
def page(width=1380):
 p=c.new_page();p.set_viewport_size({'width':width,'height':960});p.set_default_timeout(5500)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('request',lambda r:remote.append(r.url) if r.url.startswith(('https:','http:')) else None)
 p.on('dialog',lambda d:d.accept());p.goto((root/'index.html').as_uri())
 return p
def click(k):p.locator('[data-act="'+k+'"]').first.click()
def market(k):p.locator('#ling-market').select_option(k)
def tongue(k):p.locator('[data-tongue="'+k+'"]').check()
def download(k,name):
 with p.expect_download() as info:click(k)
 f=out/name;info.value.save_as(f);return f
def xml(buf):
 with ZipFile(BytesIO(buf)) as z:
  assert z.testzip() is None
  for n in z.namelist():ET.fromstring(z.read(n))
  doc=ET.fromstring(z.read('word/document.xml'))
  return ''.join(doc.itertext())
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
def body():return p.locator('#mat-body').inner_text()
def fill_src(v):
 p.locator('.fill summary').click();p.locator('[data-fill="通用/产品"]').fill(v)
def fit():return p.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1')
with sync_playwright() as driver:
 b=driver.chromium.launch();c=b.new_context(offline=True,accept_downloads=True,locale='zh-CN')
 p=page();click('materials')
 check('unspecified market',p.locator('.lang-advice').inner_text().find('待确认')!=-1)
 starter=download('ling-all','all.zip')
 check('browser reproduces archive',sha(starter)==sha(root/'DataPass-42-Languages.zip'))
 with ZipFile(starter) as z:
  docs=[k for k in z.namelist() if k.endswith('.docx')]
  check('42 unique documents',len(set(docs))==len(docs)==42)
  for k in docs:
   text=xml(z.read(k))
   check('localized '+k,'【' in text and len(text)>200 and not re.search('[一-龥]',text))
 market('ca');tongue('en');tongue('es')
 check('California language guidance','CCPA' in p.locator('.lang-advice').inner_text())
 p.locator('#language').scroll_into_view_if_needed();p.screenshot(path=out/'language.png')
 with ZipFile(download('ling-core','core.zip')) as z:
  check('one click 6 local drafts',len(z.namelist())==7 and 'B03-us-es.docx' in z.namelist())
 click('ling-open-B01')
 check('US English privacy','12 months' in body() and 'EEA' not in body())
 click('ling-set-source');fill_src('内部业务甲')
 click('ling-set-en')
 check('Chinese stays out','内部业务甲' not in body())
 p.locator('.fill summary').click()
 check('reference in form','内部业务甲' in p.locator('.translation-row').nth(1).inner_text())
 p.locator('[data-field="产品"]').fill('Example & Partners')
 check('English value', 'Example & Partners' in body())
 en=xml(download('ling-doc','english.docx').read_bytes())
 check('download English','Example & Partners' in en and '内部业务甲' not in en)
 check('blank never includes text','Example & Partners' not in xml(download('ling-empty','blank.docx').read_bytes()))
 click('ling-set-es');check('US Spanish separate','12 meses' in body() and 'Example & Partners' not in body())
 click('mat-toggle');click('ling-open-B02');click('mat-toggle')
 click('ling-open-B03');click('mat-toggle')
 with ZipFile(download('ling-batch','US.zip')) as z:
  check('3 US docs in 2 languages',len(z.namelist())==7 and all('us-' in n for n in z.namelist() if n.endswith('docx')))
  check('shared translation included', 'Example & Partners' in xml(z.read('B02-us-en.docx')))
 f=download('save','case.json');p=page()
 p.locator('#projectfile').set_input_files(f);p.locator('.guide-top').wait_for();click('materials')
 click('ling-open-B01');check('read back language, translation and selections','Example & Partners' in body() and p.locator('[data-pick]:checked').count()==3)
 click('ling-set-source');fill_src('内部业务乙');click('ling-set-en')
 check('stale translation suppressed','Example & Partners' not in body() and '待重译' in p.locator('#missing').inner_text())
 check('stale in export','Example & Partners' not in xml(download('ling-doc','stale.docx').read_bytes()))
 market('fr');click('ling-open-B01');check('France French','représentant' in body())
 click('ling-set-en');check('English European scope','EEA' in body() and '12 months' not in body())
 market('de');click('ling-open-B02');check('German contract','Vertragsschluss' in body())
 market('es');click('ling-open-B03');check('Spain notice','base de' in body())
 market('eu');tongue('it');click('ling-open-B01');click('ling-set-it')
 check('offline handoff for absent language',p.locator('.lang-fallback').is_visible() and p.locator('[data-act="ling-doc"]').count()==0)
 sheet=xml(download('ling-sheet','translation.docx').read_bytes())
 check('editable handoff','意大利语' in sheet and '译文' in sheet and '内部业务乙' in sheet)
 market('ca');click('mat-open-B05');click('ling-set-es')
 check('no US fallback to EU cookie draft',p.locator('.lang-fallback').is_visible())
 for w in [360,390,430]:
  p=page(w);click('materials');market('de');tongue('en');tongue('es')
  check('language panel fits '+str(w),fit())
  click('ling-open-B02');p.locator('.fill summary').click()
  check('translation editor fits '+str(w),fit())
 check('offline with no client errors',not errors and not remote)
 result={'chromium':b.version,'index':sha(root/'index.html'),'bundle':sha(starter),'checks':checks,'errors':errors,'requests':remote}
 (out/'receipt.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),'utf8')
 print('PASS',len(checks),b.version)
 b.close()

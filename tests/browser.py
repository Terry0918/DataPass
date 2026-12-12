"""Offline browser checks. Pass an optional local form snapshot to run a private pilot."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from collections import Counter
from html.parser import HTMLParser
import csv,io,hashlib,json,sys,tempfile
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]) if len(sys.argv)>1 else Path(tempfile.mkdtemp())
out.mkdir(exist_ok=True,parents=True)
out=out.resolve()
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest()
events=[];errors=[];remote=[]
def check(m,c):
 if not c:raise AssertionError(m)
 events.append(m)
class Fields(HTMLParser):
 def __init__(self):
  super().__init__();self.names=[]
 def handle_starttag(self,tag,attrs):
  if tag in ['textarea','input','select'] and dict(attrs).get('name'):self.names.append(dict(attrs)['name'])
def click(key):page.locator('[data-act="'+key+'"]').first.click()
def pick(key,val):page.locator('[data-key="'+key+'"]').select_option(val)
def write(key,val):page.locator('[data-key="'+key+'"]').fill(val)
def answer(key,val):page.locator('input[name="'+key+'"][value="'+val+'"]').check()
def save(key,name):
 with page.expect_download() as dl:click(key)
 target=out/name;dl.value.save_as(target);return target
def ids():return page.locator('[data-task]').evaluate_all('(e)=>e.map(x=>x.dataset.task)')
def fits(label):check(label,page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'))
def read_csv(file):return list(csv.reader(io.StringIO(file.read_text('utf-8-sig'))))
def attach(pg):
 pg.on('pageerror',lambda err:errors.append(str(err)))
 pg.on('request',lambda r:remote.append(r.url.split(':')[0]) if r.url.startswith(('http:','https:')) else None)
 pg.on('dialog',lambda d:d.accept())
 pg.set_default_timeout(4500)
 pg.goto((root/'index.html').as_uri())
pilot={}
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True)
 ctx=b.new_context(offline=True,viewport={'width':1366,'height':950},locale='zh-CN',accept_downloads=True)
 page=ctx.new_page();attach(page)
 click('classic');check('6 scenarios',page.locator('.scene').count()==6)
 click('resources');check('12 GitHub projects',page.locator('article').count()==12);click('close')
 click('demo');check('demo flow',{'REP','DE','COOKIE'}.issubset(ids()) and 'TRANSFER' not in ids())
 click('new');click('classic');click('scene-robot');pick('market','fr');pick('role','p');click('next')
 check('robot field preset',page.locator('.field').count()==5)
 page.locator('#filter').select_option('risk');check('field filter',page.locator('.field').count()==2)
 click('paste');page.locator('#names').fill('diagnosis,unknown_column');click('merge')
 check('add fields',page.locator('.field').count()==7)
 page.locator('[data-index="6"]').select_option('sys');click('remove-6')
 click('next');pick('route','third');pick('scope','local');answer('publicArea','yes');answer('china','yes');answer('special','yes');answer('scale','yes');answer('core','yes')
 click('next');check('robot scenario and processor',{'DPO','DPIA','FR','DPA','TRANSFER','CN','SENSOR','SENSITIVE'}.issubset(ids()) and 'BASIS' not in ids())
 page.locator('#mode').select_option('0');check('task filter',page.locator('.task .p1').count()==0 and page.locator('.task').count()>=3)
 page.locator('#mode').select_option('all')
 scope=page.locator('[data-task="SCOPE"]');proof=scope.locator('[data-entry="proof"]');done=scope.locator('[data-entry="done"]')
 done.click();check('completion requires proof',not done.is_checked())
 proof.fill('DEMO-E01');scope.locator('[data-entry="owner"]').fill('演练员');done.check()
 saved=save('save','demo.json')
 page=ctx.new_page();attach(page);page.locator('#projectfile').set_input_files(saved)
 check('fresh tab restore proof and owner',page.locator('[data-task="SCOPE"] [data-entry="done"]').is_checked() and page.locator('[data-task="SCOPE"] [data-entry="owner"]').input_value()=='演练员')
 click('step-2');pick('route','employee');click('next')
 check('edit invalidates completion, retains proof','TRANSFER' not in ids() and not page.locator('[data-task="SCOPE"] [data-entry="done"]').is_checked() and page.locator('[data-task="SCOPE"] [data-entry="proof"]').input_value()=='DEMO-E01')
 page.locator('#projectfile').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':b'{"v":2}'})
 page.locator('#notice').filter(has_text='未导入').wait_for()
 check('invalid file non-destructive','FR' in ids())
 click('new');click('classic');click('step-1')
 page.locator('#datafile').set_input_files({'name':'demo.csv','mimeType':'text/csv','buffer':b'email,phone,=2+2,other\nno-send@example.org,secret,1,2'})
 page.locator('.field').first.wait_for()
 outcsv=save('save','csv-test.json').read_text('utf8');check('CSV header only',len(json.loads(outcsv)['fields'])==4 and 'secret' not in outcsv and 'no-send' not in outcsv)
 click('step-3');fields=read_csv(save('fields','test-fields.csv'));check('spreadsheet formula escaped',fields[3][0]=="'=2+2")
 click('new');click('classic');write('name','<img src="https://invalid.invalid/pixel">');click('step-1')
 page.locator('#datafile').set_input_files({'name':'test.html','mimeType':'text/html','buffer':b'<img src="https://invalid.invalid/test"><input name=email value="do-not-copy"><script>alert(10)</script>'})
 page.locator('.field').first.wait_for();check('local HTML not rendered',page.locator('img').count()==0 and 'do-not-copy' not in save('save','html-test.json').read_text('utf8'))
 page=ctx.new_page();attach(page)
 if len(sys.argv)>2:
  click('classic');src=Path(sys.argv[2]); parser=Fields();parser.feed(src.read_text('utf8'));names=list(dict.fromkeys(parser.names))
  write('name',(sys.argv[3] if len(sys.argv)>3 else '询盘')+' 德国询价演练（市场与路径为假设）');pick('market','de');pick('role','c');click('next')
  page.locator('#datafile').set_input_files(src)
  page.locator('.field').nth(len(names)-1).wait_for()
  check('static field list cross-check',page.locator('.field code').all_text_contents()==names)
  page.screenshot(path=out/'pilot-fields.png')
  click('next');pick('scope','target');pick('route','direct');write('from',sys.argv[4] if len(sys.argv)>4 else '本地历史快照');write('to','演练假设为个人直接提交给中国企业，后续路径未查')
  click('next');pilotIds=ids(); print('PILOT',pilotIds,len(names),[n for n in names if 'consent' in n],page.locator('.metrics').inner_text())
  check('pilot defers unconfirmed facts',{'GAPS','DPA','COOKIE','DE','REP','DYNAMIC'}.issubset(pilotIds) and 'TRANSFER' not in pilotIds and 'CN' not in pilotIds)
  page.screenshot(path=out/'pilot.png')
  project=save('save','pilot-project.json');data=json.loads(project.read_text('utf8'))
  kit=read_csv(save('kit','pilot-kit.csv'));check('worksheet sections',len(kit)>15 and all(len(r)==10 for r in kit) and sum(r[0].startswith('05D') for r in kit)==4)
  taskrows=read_csv(save('tasks','pilot-tasks.csv'));fieldrows=read_csv(save('fields','pilot-fields.csv'));ropa=read_csv(save('ropa','pilot-ropa.csv'));md=save('brief','pilot.md').read_text('utf8')
  check('dynamic names kept separate',data['dynamic']==['attribution_consent'] and 'Google tag' in data['tags'] and 'attribution_consent' not in names)
  check('downloaded results match UI',len(taskrows)==len(pilotIds)+1 and len(fieldrows)==len(names)+1 and len(ropa)==2 and all(x in md for x in pilotIds))
  page.pdf(path=out/'pilot.pdf',format='A4',print_background=True,margin={'top':'13mm','bottom':'13mm','left':'10mm','right':'10mm'})
  pilot={'file':src.name,'sha256':sha(src),'fields':len(names),'worksheetRows':len(kit)-1,'dynamic':data['dynamic'],'tags':data['tags'],'kinds':dict(Counter(f['kind'] for f in data['fields'])),'unclassified':[f['label'] for f in data['fields'] if f['kind']=='other'],'tasks':pilotIds,'facts':page.locator('.metrics').inner_text(),'assumptions':'德国定向、控制者、个人直接向中国企业提交均为假设。其他风险选择待查。'}
  click('step-2');pick('route','third');click('next');check('different recipient triggers transfer step','TRANSFER' in ids())
  page=ctx.new_page();attach(page);page.locator('#projectfile').set_input_files(project)
  check('private pilot readback',ids()==pilotIds)
 for width in [360,390,430,768,1366]:
  page=ctx.new_page();page.set_viewport_size({'width':width,'height':864});attach(page)
  click('classic')
  for i in range(4):
   if i:click('next')
   fits(str(width)+' step '+str(i+1))
   if width==390:page.screenshot(path=out/('mobile'+str(i)+'.png'),full_page=True)
  page.close()
 check('no unexpected HTTP requests',not remote);check('no JS exceptions',not errors)
 receipt={'status':'PASS','browser':b.version,'indexSHA256':sha(root/'index.html'),'checks':events,'externalRequests':len(remote),'pageErrors':errors,'pilot':pilot}
 (out/'browser.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2),'utf8')
 print('PASS',len(events),b.version,pilot)
 b.close()

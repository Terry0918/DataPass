"""Run in Chromium offline. Files under output/ are test data only."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import csv, hashlib, json, sys, tempfile
root=Path(__file__).resolve().parent.parent
out=Path(sys.argv[1]) if len(sys.argv)>1 else Path(tempfile.mkdtemp())
out=out.resolve();out.mkdir(parents=True,exist_ok=True)
checks=[];errors=[];requests=[]
def check(label,value):
 if not value:raise AssertionError(label)
 checks.append(label)
def button(a):return pg.locator('button[data-act="'+a+'"]:visible').first
def click(a):button(a).click()
def key(k):return pg.locator('[data-key="'+k+'"]').first
def choice(k,v):pg.locator('input[name="'+k+'"][value="'+v+'"]').check()
def report(k):return pg.locator('[data-op="'+k+'"]')
def paper(k):return pg.locator('[data-paper="'+k+'"]')
def text(q):return pg.locator(q).first.inner_text()
def save(a,name):
 with pg.expect_download() as event:click(a)
 f=out/name;event.value.save_as(f);return f
def read(f):return json.loads(f.read_text('utf8'))
def start(width=1366):
 p=ctx.new_page();p.set_default_timeout(4000);p.set_viewport_size({'width':width,'height':920})
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('request',lambda r: requests.append(r.url) if r.url.startswith(('https:','http:')) else None)
 p.on('dialog',lambda d:d.accept())
 p.goto((root/'index.html').as_uri());return p
def reopen(f):
 p=start();p.locator('#projectfile').set_input_files(f)
 p.locator('.guide-top,.finding,.steps').first.wait_for();return p
def clear_width():return pg.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1")
with sync_playwright() as env:
 b=env.chromium.launch()
 ctx=b.new_context(offline=True,accept_downloads=True,locale='zh-CN')
 pg=start()
 pg.screenshot(path=out/'welcome.png',full_page=True)
 click('company');check('starts in company view','企业填报' in text('.guide-top'))
 click('choose-web');key('name').fill('演练 · 欧洲零配件询价');key('market').select_option('fr')
 click('forward');pg.locator('#verifyFields').check();click('forward')
 key('from').fill('法国询价页面');key('to').fill('法国销售部门')
 for k,v in [('route','local'),('role','c'),('scope','local')]:choice(k,v)
 pg.screenshot(path=out/'flow.png',full_page=True)
 click('forward')
 for k in ['vendor','track','china']:choice(k,'no')
 click('forward')
 for k in ['monitor','publicArea','scoring','special','gov']:choice(k,'no')
 check('irrelevant followups hidden',pg.locator('#sensitivity').is_hidden())
 click('forward')
 for k,v in [('storage','演练区内机房'),('controller','演练销售主体'),('basis','演练中的法务依据记录 L-01'),('security','按岗位授权'),('retention','按报价归档期限表清理')]:key(k).fill(v)
 click('forward');check('worksheet screen','填写执行底稿' in text('.chapter'))
 paper('state').select_option('recorded');paper('note').fill('仅回复欧洲采购询价，暂不用于营销')
 check('record without evidence incomplete','0 /' in text('#paperCount'))
 paper('evidence').fill('DEMO-01');check('fact and evidence counted','1 /' in text('#paperCount'))
 click('paper-next');paper('state').select_option('na');check('exclusion requires reason','1 /' in text('#paperCount'))
 paper('note').fill('示例用途，记录不适用原因');check('exclusion with reason','2 /' in text('#paperCount'))
 saved=save('save','handoff.json');pg=reopen(saved)
 check('resumes same row',pg.locator('#sheet').input_value()=='1' and paper('state').input_value()=='na')
 click('switch');click('paper-prev');check('lawyer sees company evidence',paper('evidence').input_value()=='DEMO-01')
 paper('review').fill('虚构示范，限定为回复报价');pg.screenshot(path=out/'sheet.png',full_page=True)
 n=pg.locator('#sheet option').count()
 for i in range(2,n):
  pg.locator('#sheet').select_option(str(i))
  paper('note').fill('虚构演练记录 %d，非真实证明'%i);paper('evidence').fill('SAMPLE-%02d'%i);paper('state').select_option('recorded')
 check('all applicable worksheets covered',text('#paperCount').endswith(str(n)+' / '+str(n)))
 click('forward');report('decision').select_option('limited')
 check('partial opinion is not final','未填齐' in text('#opStatus'))
 for k,v in [('reviewer','虚构复核人'),('date','2026-12-12'),('reason','仅用于模拟软件操作，不构成法律意见'),('limit','只限虚构记录，不含真实个人信息')]:report(k).fill(v)
 click('forward')
 check('distinct system and review output','已有复核意见' in text('.finding') and '建议限定范围试点' in text('.opinion'))
 md=save('brief','analysis.md').read_text('utf8')
 kit=save('kit','papers.csv')
 check('worksheet and analysis export',all(v in md for v in ['系统初筛','虚构复核人','DEMO-01','虚构示范']) and '虚构示范' in kit.read_text('utf-8-sig'))
 check('nonempty annotated rows',len(list(csv.reader(kit.open(encoding='utf-8-sig'))))==n+1)
 complete=save('save','reviewed.json');pg=reopen(complete)
 check('review survives fresh open','建议限定范围试点' in text('.opinion'))
 click('jump-2');choice('route','third');click('jump-7');click('forward')
 check('material change retires old opinion','待重审' in text('.opinion') and '建议限定范围试点' not in text('.opinion'))
 check('third party opens protection path',pg.locator('[data-task="TRANSFER"]').count()==1)
 click('focus-TRANSFER');check('citation focus opens corresponding rule',pg.locator('[data-task="TRANSFER"]').get_attribute('open') is not None)
 click('jump-6');check('facts retained but completion invalidated',text('#paperCount').startswith('已记录或排除 0 /'))
 pg.locator('#sheet').select_option('0');check('retains prior evidence',paper('evidence').input_value()=='DEMO-01')
 click('jump-7');click('reaffirm');check('re-review explicit','建议限定范围试点' in text('#opStatus'))
 click('jump-1');click('remove-0');check('editing fields clears verification',not pg.locator('#verifyFields').is_checked())
 pg=start();click('lawyer');check('direct lawyer start','律师复核' in text('.guide-top'))
 click('choose-clinic');click('jump-4');choice('special','no');click('jump-7');click('forward')
 check('contradiction visible','不一致' in pg.locator('.finding').text_content())
 check('unanswered never passes','先补事实' in text('.finding'))
 for w in [360,390,430,768,1366]:
  pg=start(w);check(str(w)+' landing width',clear_width());click('company')
  for i in range(8):
   check(str(w)+' guided step '+str(i),clear_width())
   if i==6 and w==390:pg.screenshot(path=out/'mobile.png',full_page=True)
   click('forward')
  check(str(w)+' report width',clear_width())
 if len(sys.argv)>2:
  pg=reopen(Path(sys.argv[2]).resolve())
  check('v1 import',pg.locator('[data-task]').count()>0)
  click('jump-1');check('pilot fields',pg.locator('.field').count()==26)
  click('jump-6');paper('note').fill('本地历史演练。销售市场和业务关系均待确认。');click('switch')
  paper('review').fill('待核实际接收主体、备份和归因请求。不对真实业务作放行判断。')
  click('forward');click('forward');check('pilot unresolved','先补事实' in text('.finding'))
  save('save','private-project.json');save('brief','private-review.md');save('kit','private-kit.csv')
  pg.evaluate("window.scrollTo(0,0)");pg.screenshot(path=out/'private-report.png')
  pg.pdf(path=out/'private-report.pdf',format='A4',margin={'left':'12mm','right':'12mm','top':'12mm','bottom':'12mm'})
 check('no network calls',not requests);check('no client exceptions',not errors)
 rec={'status':'PASS','browser':b.version,'checks':checks,'count':len(checks),'index':hashlib.sha256((root/'index.html').read_bytes()).hexdigest(),'requests':len(requests),'errors':errors,'demoPapers':n}
 (out/'guided.json').write_text(json.dumps(rec,ensure_ascii=False,indent=2),'utf8')
 print('PASS',len(checks),'checks',n,'demo papers',b.version);b.close()

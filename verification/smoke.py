import serve
from playwright.sync_api import sync_playwright
import sys,os
p=sync_playwright().start()
b=p.chromium.launch(headless=not sys.argv[0].endswith("review.py"),executable_path=os.environ.get('CHROMIUM_PATH'),args=['--disable-dev-shm-usage'])
def openpage(mode='poll',w=420,h=810,dark=False,dpr=1):
 c=b.new_context(has_touch=w<600,viewport=dict(width=w,height=h),device_scale_factor=dpr,timezone_id='Europe/Moscow',color_scheme='dark' if dark else 'light',service_workers='block')
 c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(('http://127.0.0.1:1235/','blob:','data:')) else r.abort())
 c.route_web_socket('**/*',lambda w:w.close())
 t=c.new_page()
 t.on('pageerror',lambda e:print('ERROR',str(e.stack)[:460],flush=True))
 t.on('console',lambda m: print(m.type,m.text[:380],flush=True) if m.type=='error' and 'WebSocket' not in m.text else None)
 t.clock.set_fixed_time(1800000000)
 t.goto('http://127.0.0.1:1235/demo.html?'+mode,timeout=18000)
 t.wait_for_timeout(1800)
 t.evaluate("if(!document.getElementById('portals'))document.body.append(Object.assign(document.createElement('div'),{id:'portals'}))")
 return t
if __name__=='__main__':
 t=openpage(*sys.argv[1:2])
 print(t.locator('body').inner_text()[:500])
 t.screenshot(path='../verification/check.png')
 b.close();p.stop()

from smoke import *
def shot(name):
 t.wait_for_timeout(550)
 t.screenshot(path='../verification/'+name+'.png')
def txt(x):return t.get_by_text(x,exact=True).first
t=openpage('time')
t.set_default_timeout(5000)
t.locator('#attach-menu-button').tap()
t.wait_for_timeout(400)
txt('Date').click()
t.wait_for_timeout(400)
txt('Compare time zones').click()
t.wait_for_timeout(500)
r=t.locator('input[type=range]').last
r.press('ArrowRight')
for _ in range(23):r.press('ArrowRight')
t.wait_for_timeout(400)
assert t.locator('strong').all_inner_texts()[-3:]==['17:00','09:00','18:00']
print('time',t.locator('strong').all_inner_texts())
shot('bridge')
txt('Save').click()
t.wait_for_timeout(550)
print('date',t.locator('[contenteditable=true]').evaluate_all('els=>els.map(e=>e.innerText)'))
t.screenshot(path='../verification/inserted.png')
assert '17:00' in t.locator('[contenteditable=true]').first.inner_text() and t.evaluate('outputs.length')==0
t.locator('[data-testid=composer-main-button]').last.click()
t.wait_for_timeout(650)
print('date sent',t.evaluate('outputs.map(o=>[o.text,o.entities])'))
assert t.evaluate("outputs.length===1 && outputs[0].entities.length===1 && outputs[0].entities[0].type==='MessageEntityFormattedDate' && outputs[0].entities[0].date===1800021600")
b.close();p.stop()

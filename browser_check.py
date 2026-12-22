from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').getenv('CHROME'),args=['--no-sandbox'])
 a=b.new_page()
 a.set_default_timeout(3500)
 a.on('pageerror',lambda e:print('ERROR',e))
 a.goto('http://127.0.0.1:8080/aura-ai.html')
 a.locator('#vision summary').click()
 a.fill('#seek','7')
 a.wait_for_function("document.querySelector('#vision output').textContent.includes('Vehicle · 20 × 34 px')")
 print(a.inner_text('#vision output'))
 assert 'Vehicle · 20 × 34 px' in a.inner_text('#vision output')
 a.fill('#seek','10')
 a.wait_for_function("document.querySelector('#notice').textContent.includes('conflict')")
 a.set_viewport_size({'width':360,'height':830})
 a.wait_for_function('document.documentElement.scrollWidth === 360')
 a.locator('#overlay').uncheck()
 assert a.locator('#frame span').count()==0
 a.locator('#overlay').check()
 for i in range(13):
  a.locator('#sample').evaluate('(img)=>img.decode()')
  assert a.locator('#frame span').count()==(1 if i<12 else 0)
  a.click('#next')
 assert a.inner_text('#position')=='1 / 13'

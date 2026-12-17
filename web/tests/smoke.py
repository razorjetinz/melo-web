"""Local Chromium smoke test. Uses a synthetic WAV (no bundled music)."""
import math, tempfile, wave, struct, pathlib, subprocess, time, socket, os
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
with socket.socket() as s:
 s.bind(('127.0.0.1',0));port=s.getsockname()[1]
server=subprocess.Popen(['python3','-m','http.server',str(port),'--bind','127.0.0.1','--directory',str(ROOT)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 with tempfile.TemporaryDirectory() as tmp:
  files=[]
  for name in ('Studio tone','Second tone'):
   path=pathlib.Path(tmp)/(name+'.wav')
   with wave.open(str(path),'wb') as w:
    w.setparams((1,2,8000,0,'NONE','not compressed'))
    w.writeframes(b''.join(struct.pack('<h',int(2000*math.sin(2*math.pi*440*i/8000))) for i in range(8000*8)))
   files.append(str(path))
  with sync_playwright() as p:
   browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
   context=browser.new_context(viewport={'width':1366,'height':900})
   page=context.new_page();errors=[];page.on('pageerror',lambda exc:errors.append(str(exc)))
   page.goto(f'http://127.0.0.1:{port}/');page.wait_for_function("document.querySelector('#play-all').disabled")
   if os.environ.get('MELO_SCREENSHOT'):page.screenshot(path=os.environ['MELO_SCREENSHOT'])
   page.locator('#files').set_input_files(files)
   page.get_by_role('button',name='Play Studio tone',exact=True).wait_for()
   page.get_by_role('button',name='Favourite Studio tone',exact=True).click()
   page.get_by_role('button',name='Pin Studio tone',exact=True).click()
   page.get_by_role('button',name='Favourites',exact=True).click()
   assert page.locator('#tracks .track').count()==1
   page.get_by_role('button',name='Play Studio tone',exact=True).click()
   page.wait_for_function("document.querySelector('audio').currentTime > .1")
   assert page.locator('#duration').inner_text()=='0:08'
   page.locator('#play').click()
   page.wait_for_function("document.querySelector('audio').paused")
   page.get_by_role('button',name='New playlist').click()
   page.get_by_label('Playlist name').fill('Work music');page.get_by_role('button',name='Save',exact=True).click()
   page.get_by_role('button',name='All tracks').click()
   page.get_by_role('button',name='Options for Studio tone').click()
   page.get_by_label('Choose action').select_option(label='Add to Work music')
   page.get_by_role('button',name='Continue',exact=True).click()
   page.get_by_role('button',name='Work music',exact=True).click()
   assert page.locator('#tracks .track').count()==1
   page.get_by_role('button',name='All tracks').click()
   page.get_by_role('button',name='Options for Second tone').click()
   page.get_by_label('Choose action').select_option(label='Add to queue')
   page.get_by_role('button',name='Continue',exact=True).click()
   assert page.locator('#queue .queue-row').count()==1
   page.get_by_role('button',name='Next track').click()
   page.wait_for_function("document.querySelector('#now-title').textContent === 'Second tone' && document.querySelector('audio').currentTime > .1")
   page.get_by_role('button',name='+ YouTube link').click()
   page.get_by_label('YouTube video URL').fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ')
   page.get_by_label('Title (optional)').fill('Example link')
   page.get_by_role('button',name='Save',exact=True).click()
   page.get_by_role('button',name='Play Example link').wait_for()
   # No real media availability claim: verify persisted link and configured embed via blocked external request.
   context.route('https://www.youtube-nocookie.com/**', lambda route:route.fulfill(status=200,body='Embedded player test double'))
   page.get_by_role('button',name='Play Example link').click()
   page.locator('#youtube-frame iframe').wait_for()
   assert 'youtube-nocookie.com/embed/' in page.locator('#youtube-frame iframe').get_attribute('src')
   assert page.locator('#local-controls').is_hidden()
   page.reload()
   page.get_by_role('button',name='Play Studio tone',exact=True).wait_for()
   page.get_by_role('button',name='Play Example link').wait_for()
   assert page.locator('#tracks .track').count()==3
   page.get_by_role('button',name='Favourites',exact=True).click()
   assert page.locator('#tracks .track').count()==1
   page.get_by_role('button',name='Play Studio tone',exact=True).click()
   page.wait_for_function("document.querySelector('audio').currentTime > .1")
   page.set_viewport_size({'width':390,'height':844})
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
   assert not errors, errors
   browser.close()
   print('PASS: import, playback progression, pause, favourite, pin, playlist, queue, YouTube link/embed configuration (mocked), persistence, mobile width, JS errors.')
finally:
 server.terminate();server.wait()

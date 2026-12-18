"""Chromium integration tests with synthetic local WAV and mocked provider responses.
No external playback or account credentials are used."""
import math, tempfile, wave, struct, pathlib, subprocess, socket, os, json
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parents[1]
with socket.socket() as s:
    s.bind(('127.0.0.1',0));port=s.getsockname()[1]
server=subprocess.Popen(['python3','-m','http.server',str(port),'--bind','127.0.0.1','--directory',str(ROOT)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    with tempfile.TemporaryDirectory() as tmp:
        files=[]
        for name in ('Artist - Studio tone','Second tone'):
            path=pathlib.Path(tmp)/(name+'.wav')
            with wave.open(str(path),'wb') as w:
                w.setparams((1,2,8000,0,'NONE','not compressed'))
                w.writeframes(b''.join(struct.pack('<h',int(2000*math.sin(2*math.pi*440*i/8000))) for i in range(8000*15)))
            files.append(str(path))
        lrc=pathlib.Path(tmp)/'test.lrc';lrc.write_text('[00:00.00]First line\n[00:03.00]Second line')
        with sync_playwright() as p:
            exe=os.environ.get('CHROMIUM')
            browser=p.chromium.launch(executable_path=exe,args=['--no-sandbox'] if exe else [])
            context=browser.new_context(viewport={'width':1366,'height':900}, service_workers='block')
            page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
            base=f'http://127.0.0.1:{port}/'
            page.goto(base);page.get_by_role('heading',name='Home',exact=True).wait_for()
            assert page.locator('.nav').count()==5
            if os.environ.get('MELO_SCREENSHOT'):page.screenshot(path=os.environ['MELO_SCREENSHOT'])
            page.locator('#files').set_input_files(files)
            page.get_by_role('button',name='Library',exact=True).click()
            page.get_by_role('button',name='Songs',exact=True).click()
            page.get_by_role('button',name='Play Studio tone',exact=True).wait_for()
            page.get_by_role('button',name='Like Studio tone',exact=True).click()
            page.get_by_role('button',name='Options for Studio tone',exact=True).click()
            page.get_by_label('Action').select_option('pin');page.get_by_role('button',name='Continue',exact=True).click()
            page.get_by_role('button',name='Play Studio tone',exact=True).click()
            page.wait_for_function("document.querySelector('audio').currentTime > .05")
            page.get_by_role('button',name='Pause',exact=True).first.click()
            page.wait_for_function("document.querySelector('audio').paused")
            page.locator('#lyrics-file').set_input_files(str(lrc))
            page.get_by_text('First line',exact=True).wait_for()
            page.get_by_role('button',name='Create playlist',exact=True).click()
            page.get_by_label('Name',exact=True).fill('Work music');page.get_by_role('button',name='Create',exact=True).click()
            page.get_by_role('heading',name='Work music',exact=True).wait_for()
            page.get_by_role('button',name='Library',exact=True).first.click()
            page.get_by_role('button',name='Songs',exact=True).click()
            page.get_by_role('button',name='Options for Studio tone',exact=True).click()
            page.get_by_label('Action').select_option(label='Add to Work music');page.get_by_role('button',name='Continue',exact=True).click()
            page.get_by_role('button',name='Playlists',exact=True).click()
            page.get_by_role('button',name='Work music',exact=True).click()
            assert page.locator('#page .track').count()==1
            page.reload();page.get_by_role('button',name='Play Studio tone',exact=True).wait_for()
            # Verify responsive navigation and no horizontal overflow.
            page.set_viewport_size({'width':390,'height':844})
            page.get_by_role('button',name='Home',exact=True).click()
            assert page.evaluate('document.body.scrollWidth===innerWidth')
            page.get_by_role('button',name='Play Studio tone',exact=True).first.click()
            page.wait_for_function("document.querySelector('audio').currentTime > .05")
            page.get_by_role('button',name='Open Now Playing',exact=True).click()
            page.locator('.player.full').wait_for()
            page.get_by_role('button',name='Close Now Playing',exact=True).click()
            # Mock Google sign-in and public API; no actual provider login.
            page.route('https://accounts.google.com/gsi/client',lambda r:r.fulfill(content_type='text/javascript',body="window.google={accounts:{oauth2:{initTokenClient:(cfg)=>({requestAccessToken:()=>cfg.callback({access_token:'fixture-token',expires_in:3600})}),revoke:(token,cb)=>cb()}}};"))
            def youtube(route):
                url=route.request.url
                if '/channels?' in url: data={'items':[{'snippet':{'title':'Test channel'}}]}
                elif '/search?' in url: data={'items':[{'id':{'videoId':'abcDEF12_-3'},'snippet':{'title':'Test video','channelTitle':'Test artist'}}]}
                elif '/playlists?' in url: data={'items':[{'id':'test-list','snippet':{'title':'Test playlist'},'contentDetails':{'itemCount':1}}]}
                else: data={'items':[]}
                route.fulfill(json=data,headers={'Access-Control-Allow-Origin':'*'})
            page.route('https://www.googleapis.com/youtube/v3/**',youtube)
            page.get_by_role('button',name='Accounts',exact=True).click()
            assert page.get_by_label('Google OAuth web client ID').count()==0
            page.goto(base+'developer.html')
            page.get_by_label('Google public OAuth Web Client ID').fill('fixture.apps.googleusercontent.com')
            page.get_by_role('button',name='Save browser test configuration').click()
            page.get_by_text('Browser test configuration saved.',exact=False).wait_for()
            page.goto(base+'#accounts')
            page.get_by_role('button',name='Sign in with Google').click()
            page.get_by_text('Test channel',exact=True).wait_for()
            page.get_by_role('button',name='Open YouTube library',exact=True).click()
            page.get_by_role('button',name='Test playlist',exact=True).wait_for()
            page.get_by_role('button',name='Search',exact=True).click()
            page.get_by_role('searchbox').fill('Test music')
            page.get_by_role('button',name='Submit search').click()
            page.get_by_role('button',name='Play Test video',exact=True).wait_for()
            page.get_by_role('button',name='Account',exact=True).click()
            page.get_by_role('button',name='Disconnect',exact=True).click()
            page.get_by_role('button',name='Sign in with Google',exact=True).wait_for()
            # Spotify companion configuration and denial/state handling.
            page.goto(base+'spotify.html?code=invalid&state=forged')
            page.get_by_text('Authorization state invalid or expired.',exact=False).wait_for()
            assert not page.evaluate("location.search")
            assert not errors,errors
            browser.close()
        print('Melo responsive UI, audio, library, lyrics and mocked Google smoke tests passed.')
finally:
    server.terminate()

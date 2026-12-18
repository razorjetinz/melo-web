import {providerConfig} from './config.js?v=2.0.2';
import {getConfig,setConfig} from './providers.js?v=2.0.2';
const $=id=>document.getElementById(id);
const cfg=getConfig();$('google-id').value=cfg.googleClientId||'';
$('sp-id').value=providerConfig.spotifyClientId||localStorage.getItem('melo-spotify:client-id')||'';
$('origin').textContent=location.origin;
const base=new URL('./',location.href);$('redirect').textContent=new URL('spotify.html',base).href;
$('dev-form').onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));const g=data.googleClientId.trim(),s=data.spotifyClientId.trim();if(g&&!/^[\w.-]+\.apps\.googleusercontent\.com$/.test(g)){ $('status').textContent='Invalid Google client ID.';return;}if(s&&!/^[a-fA-F0-9]{32}$/.test(s)){ $('status').textContent='Invalid Spotify client ID.';return;}try{setConfig({...getConfig(),googleClientId:g});if(s)localStorage.setItem('melo-spotify:client-id',s);else localStorage.removeItem('melo-spotify:client-id');$('status').textContent='Browser test configuration saved. Deployment IDs take precedence.'}catch(e){$('status').textContent='Unable to save browser settings.'}};

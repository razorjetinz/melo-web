/* SPDX-License-Identifier: GPL-3.0-only */
export function mix(list){const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
export function parseYouTube(value){try{const u=new URL(value.trim()); if(!['https:','http:'].includes(u.protocol)||u.username||u.password)return null;let id;if(u.hostname==='youtu.be')id=u.pathname.split('/')[1];else if(['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com','www.youtube-nocookie.com'].includes(u.hostname)){if(u.pathname==='/watch')id=u.searchParams.get('v');else if(/^\/(embed|shorts|live)\//.test(u.pathname))id=u.pathname.split('/')[2];}return /^[\w-]{11}$/.test(id||'')?id:null;}catch{return null;}}

export function parseLrc(input) {
  const result=[];
  for (const line of String(input).split(/\r?\n/)) {
    const matches=[...line.matchAll(/\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g)];
    const text=line.replace(/\[[^\]]*\]/g,'').trim();
    if(text)for(const m of matches)result.push({at:Number(m[1])*60+Number(m[2])+Number('0.'+(m[3]||'0')),text});
  }
  return result.sort((a,b)=>a.at-b.at);
}

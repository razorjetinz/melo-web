/* SPDX-License-Identifier: GPL-3.0-or-later */
export const $=id=>document.getElementById(id);
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 explore:'<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.2 5-5 2.2 2.2-5z"/>',
 search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
 library:'<path d="M4 4v16M9 4v16m5-14 5 13"/>',
 podcasts:'<circle cx="12" cy="12" r="2"/><path d="M7 17a7 7 0 1 1 10 0M4 20a11 11 0 1 1 16 0M11 16l-1 5h4l-1-5"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-.7 2.6-2 .9L4 5.8 2.8 8l1.8 1.9v2.2L2.8 14l1.2 2.2 2.5-.7 2 .9L9 19h3l.7-2.6 2-.9 2.5.7 1.2-2.2-1.8-1.9V10l1.8-2-1.2-2.2-2.5.7-2-.9L12 3z" transform="translate(1.5 1)"/>',
 user:'<circle cx="12" cy="8" r="3.3"/><path d="M4 20v-2a8 8 0 0 1 16 0v2"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 music:'<path d="M9 18V5l12-2v13M9 9l12-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="18" cy="16" rx="3" ry="2.5"/>',
 heart:'<path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 6l-1-1.2a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8z"/>',
 heartFill:'<path fill="currentColor" d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0L12 6l-1-1.2a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.4a5.5 5.5 0 0 0 0-7.8z"/>',
 history:'<path d="M3 12a9 9 0 1 1 3 6.7M3 5v7h7M12 7v5l3 2"/>',
 playlist:'<path d="M4 6h16M4 11h16M4 16h9m4 0v4m-2-2h4"/>',
 album:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
 more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>', back:'<path d="m15 6-6 6 6 6"/>',
 play:'<path fill="currentColor" d="m8 5 12 7-12 7z"/>',pause:'<path d="M9 5v14m6-14v14" stroke-width="4"/>',
 prev:'<path d="M5 5v14"/><path fill="currentColor" d="m19 5-12 7 12 7z"/>',next:'<path d="M19 5v14"/><path fill="currentColor" d="m5 5 12 7-12 7z"/>',
 shuffle:'<path d="M3 6h3c6 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3c6 0 6-12 12-12h3m-4-4 4 4-4 4"/>',
 repeat:'<path d="m17 2 4 4-4 4M3 11V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4m14-1v3a2 2 0 0 1-2 2H3"/>',
 volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 expand:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
 queue:'<path d="M4 6h16M4 11h16M4 16h9m3-2 5 4-5 4z"/>', pin:'<path d="m16 3 5 5-5 3-3 6-6-6 6-3zM10 14l-7 7"/>',
 youtube:'<rect x="3" y="5" width="18" height="14" rx="4"/><path fill="currentColor" d="m10 9 5 3-5 3z"/>',
 file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 13h6m-6 4h6"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>',
 check:'<path d="m5 12 4 4L19 6"/>',link:'<path d="m10 13 4-4m-7 7-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 5 0m6-3 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-5 0" transform="translate(2 1) scale(.85)"/>',
 logout:'<path d="M10 4H4v16h6m3-12 4 4-4 4m-5-4h12"/>',
 mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 5V2m-3 0h6m-3 6v5l4 2"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>'
};
export const icon=name=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+(paths[name]||paths.music)+'</svg>';
export const action=(name,label,content,cls='icon',id='',extra='')=>'<button type="button" class="'+cls+'" data-action="'+esc(name)+'" data-id="'+esc(id)+'" aria-label="'+esc(label)+'" title="'+esc(label)+'" '+extra+'>'+content+'</button>';
export const icoButton=(name,label,glyph=name,id='',extra='')=>action(name,label,icon(glyph),'icon',id,extra);
export const safeArt=url=>{try{const u=new URL(url);return u.protocol==='https:'&&(/(^|\.)ytimg\.com$|(^|\.)googleusercontent\.com$|(^|\.)scdn\.co$|(^|\.)spotifycdn\.com$/.test(u.hostname))?u.href:''}catch{return ''}};
export function art(t,cls='art',glyph='music'){const src=safeArt(t?.artwork);return '<span class="'+cls+'">'+(src?'<img src="'+esc(src)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':icon(glyph))+'</span>'}
export function duration(n){return Number.isFinite(n)&&n>=0?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'0:00'}

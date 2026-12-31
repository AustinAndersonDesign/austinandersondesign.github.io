/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const e=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=t=>String(t||'').split(/\n\s*\n/).filter(x=>x.trim()).map(p=>`<p>${e(p.trim())}</p>`).join('');
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const small=()=>matchMedia('(max-width:700px)').matches;
/* only real web, email and phone links are ever turned into links */
const link=u=>/^(https?:|mailto:|tel:)/i.test(String(u||'').trim())?String(u).trim():'';
const ytId=u=>{const m=String(u||'').match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);return m?m[1]:null};
const REAL=document.documentElement.dataset.site==='live'; // the real site uses /the-rook/ addresses; the preview uses #the-rook
const Z=window.SIZES;

/* ---------- the content: every word, setting and picture choice lives in content.json ---------- */
let S,T,L,A,C,N,E,live,NAV;
const byId=id=>live.find(p=>p.id===id);
const resById=id=>S.research.find(r=>r.id===id&&!r.project);
const SECTION_IDS=['beyond','media','work','research','about'];
/* fills in anything an older saved version does not have, so every backup and history entry still opens */
function normalize(d){
 d.layout=(d.layout||[]).filter(x=>x&&x.id);if(!d.layout.some(x=>x.id==='media')){const i=d.layout.findIndex(x=>x.id==='beyond');d.layout.splice(i+1,0,{id:'media',show:true})}
 for(const id of SECTION_IDS)if(!d.layout.some(x=>x.id===id))d.layout.push({id,show:true});
 d.custom??=[];d.layout=d.layout.filter(x=>SECTION_IDS.includes(x.id)||d.custom.some(c=>c.id===x.id));for(const c of d.custom){c.images??=[];if(!d.layout.some(x=>x.id===c.id))d.layout.push({id:c.id,show:true})}
 d.signs??={};d.uploads??={};d.media??=[];d.research??=[];d.look??={preset:'town',accent:'',band:''};d.theater??={on:false};d.leadership.photos??=[];
 for(const p of d.projects){p.images??=[];if(!p.videos)p.videos=p.video?[{url:p.video,title:''}]:[]}
 for(const r of d.research){if(r.cities){r.gallery??=[];r.facts??=[['Course','ARCH 474'],['School','NDSU SoDAA'],['Method','Eleven paper models'],['Cities','Eleven across Europe']]}}
 const t=d.text;t.tipHover??='Hover over a building to see which project it is. Click to step inside.';t.tipTap??='Tap a building to see which project it is. Tap again to step inside.';t.nextLabel??='Next stop';t.nextButton??='Step inside';
 return d}
function bind(d){S=normalize(d);T=S.text;L=S.leadership;A=S.about;C=S.contact;N=T.nav;E=S.explore;live=S.projects.filter(p=>!p.hidden);
 NAV=S.layout.filter(x=>x.show).map(x=>{const c=S.custom.find(y=>y.id===x.id);return c?(c.menu?[c.id,c.menu]:null):(x.id==='media'&&!S.media.length)||(x.id==='work'&&!live.length)||(x.id==='research'&&!S.research.length)?null:[x.id,N[x.id]]}).filter(Boolean);
 if(E.show)NAV.push(['explorations',E.navLabel]);NAV.push(['contact',N.contact]);bindSigns();applyLook()}

/* ---------- colors: the same named colorways as before, plus the one this design starts with ---------- */
const LOOKS={town:['Town Sage','#56795A','#56795A'],portfolio:['Portfolio Sage','#4B6B4E','#252E28'],teal:['Teal Prairie','#1E6B66','#123A37'],sky:['Prairie Sky','#2A5DB0','#13284B'],gold:['Harvest Gold','#8A6A12','#2E2A1A'],sage:['Sage','#4E6B45','#1F2E1E'],graphite:['Graphite','#3F4A57','#1E242B'],bison:['Bison Green','#0A5640','#0A3326'],pine:['Pine','#1F5C4F','#0F2A24'],forest:['Forest','#2F6B3A','#13291A'],olive:['Olive','#66651C','#2A2A14'],lake:['Lake Superior','#1D5F73','#122E38'],ocean:['Ocean','#126A86','#0E2F3B'],navy:['Navy','#1F3A68','#0F1C33'],midnight:['Midnight','#2B3A55','#0B0F17'],lavender:['Lavender','#5E4F9A','#221D3A'],plum:['Plum','#7A3B6E','#2E1A2B'],rose:['Rose','#A23B5C','#361824'],brick:['Brick','#9B2C2C','#341515'],terracotta:['Terracotta','#A4472B','#3A1E16'],copper:['Copper','#94501C','#33210F'],sandstone:['Sandstone','#87573A','#2F231B'],mono:['Black & White','#2B2B2B','#1A1A1A']};
/* studied combinations from the taste skill's library: accent, Leadership band and a matching quiet background */
const COMBOS={navywhite:['Navy on white','#1D2B5C','#1D2B5C','#EBEBEB'],frost:['Frost and slate','#067987','#262F33','#E3E5E6'],blueprint:['Stone and blueprint','#0A42D1','#26251E','#D9D9D6'],stones:['Three stones','#6F655A','#333231','#D9D4CC'],mosssand:['Sand and moss','#4F6238','#3F5A2A','#DDD8CC'],bonegreen:['Bone, green, chocolate','#456F3A','#261E1B','#D9D5CD'],olivebone:['Olive on bone','#3E5004','#38450F','#D8D7D3'],cobalt:['Cobalt on sand','#062B8A','#343840','#DED6C6'],oxblood:['Oxblood and grey','#83060F','#7D0C14','#DADADA'],putty:['Putty, black, teal','#08809F','#0A0A0A','#D5D1CA'],aubergine:['Blush and aubergine','#4B0431','#351A2B','#E8D3CA'],biro:['Sheet and biro','#0A3BD1','#111111','#EBEBEB']};
Object.assign(LOOKS,COMBOS);
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const contrast=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const inkOn=h=>contrast('#ffffff',h)>=4?'#fff':'#222';
/* a custom accent that would be hard to read on white is darkened until it is not */
const readable=h=>{let c=h,n=0;while(contrast(c,'#ffffff')<4.5&&n++<14)c='#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*.9).toString(16).padStart(2,'0')).join('');return c};
const hex=h=>/^#[0-9a-f]{6}$/i.test(h||'')?h:'';
/* a background too dark to read on is lightened until it is not */
const soft=h=>{let c=h,n=0;while(contrast(c,'#222222')<9&&n++<20)c='#'+[1,3,5].map(i=>{const v=parseInt(c.slice(i,i+2),16);return Math.round(v+(255-v)*.18).toString(16).padStart(2,'0')}).join('');return c};
function applyLook(){const k=LOOKS[S.look.preset]||LOOKS.town,acc=readable(hex(S.look.accent)||k[1]),band=hex(S.look.band)||k[2],r=document.documentElement.style;r.setProperty('--sage',acc);r.setProperty('--hov',acc);r.setProperty('--hovink',inkOn(acc));r.setProperty('--band',band);r.setProperty('--bandink',inkOn(band));r.setProperty('--act',acc);r.setProperty('--grey',soft(hex(S.look.soft)||k[3]||'#E4E4E4'))}

/* ---------- pictures ---------- */
/* where a picture file lives and how big it is: the site's own set, a photo uploaded from the edit page, or an older upload */
const PENDING=new Map(); // photos added in the editor and not published yet
const picOf=src=>{if(!src)return null;const n=src.replace(/\.(jpe?g|png|webp)$/i,''),q=PENDING.get(src);if(q)return{src:q.url,w:q.w,h:q.h,big:q.url};
 const z=Z[n];if(z){const s=Z[n+'-s'],l=Z[n+'-l'];return{src:`i/${n}.webp`,w:z[0],h:z[1],big:`i/${l?n+'-l':n}.webp`,set:s?`i/${n}-s.webp ${s[0]}w, i/${n}.webp ${z[0]}w${l?`, i/${n}-l.webp ${l[0]}w`:''}`:''}}
 const u=S.uploads[src];if(u)return{src:`i/${n}.jpg`,w:u[0],h:u[1],big:`i/${n}.jpg`,set:u[2]?`i/${n}-s.jpg ${u[2]}w, i/${n}.jpg ${u[0]}w`:''};
 return{src,w:1600,h:1000,big:src}};
const ratio=src=>{const p=picOf(src);return p?p.w/p.h:1.6};
const img=(src,alt,sizes='100vw',o={})=>{const p=picOf(src);if(!p)return '';return `<img src="${e(p.src)}"${p.set?` srcset="${p.set}" sizes="${sizes}"`:''} width="${p.w}" height="${p.h}" alt="${e(alt)}" ${o.now?'fetchpriority="high"':'loading="lazy"'} decoding="async" style="--r:${p.w}/${p.h}${o.pos?`;object-position:${e(o.pos)};--o:${e(o.pos)}`:''}${o.zoom>1?`;--z:${+o.zoom}`:''}">`};
const soon=t=>`<div class="soon"><b>Coming soon</b><span>${e(t)}</span></div>`;
const cover=(p,sz)=>p.images[0]?.src?img(p.images[0].src,`${p.title}, ${p.images[0].caption}`,sz):soon(p.images[0]?.caption||'');
const line=p=>[p.type,p.location,p.date].filter(Boolean).join(', ');

/* ---------- addresses ---------- */
const U=id=>id==='home'?(REAL?'/':'#home'):REAL&&(byId(id)||resById(id)||id==='explorations')?`/${id}/`:REAL?`/#${id}`:`#${id}`;
const where=()=>{const h=decodeURIComponent(location.hash.slice(1));if(!REAL)return h;const p=decodeURIComponent(location.pathname).replace(/^\/|\/?(index\.html)?$/g,'');return p&&p!=='404.html'?p:h};

/* ---------- pieces used on more than one page ---------- */
const facts=(rows,c='')=>`<dl class="fact ${c}">${(rows||[]).filter(r=>r[1]).map(([a,b])=>`<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>`;
const glance=c=>{const p=S.profile;return facts([p.status,p.school,p.hours,p.base].map((v,i)=>[T.block[i],v]),c)};
const meta=(p,c='row')=>facts([['Project',p.type],['Location',p.location],['Date',p.date],['Team',p.team||'Individual']],c);
const header=()=>`<a class="me" href="${U('home')}">${e(S.profile.name)}</a><button class="mb" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${NAV.map(([i,l])=>`<a href="${U(i)}" data-n="${i}">${e(l)}</a>`).join('')}</nav>`;
const ways=()=>`<div class="ways">${C.email?`<a class="btn" href="mailto:${e(C.email)}">${e(C.email)}</a>`:''}${C.phone?`<a class="btn line" href="tel:+1${C.phone.replace(/\D/g,'').replace(/^1(?=\d{10})/,'')}">${e(C.phone)}</a>`:''}${link(C.linkedin)?`<a class="btn line" href="${e(link(C.linkedin))}" target="_blank" rel="noopener me">LinkedIn</a>`:''}${link(C.instagram)?`<a class="btn line" href="${e(link(C.instagram))}" target="_blank" rel="noopener me">Instagram</a>`:''}</div>`;
const act=m=>/video/i.test(m.kind)||ytId(m.url)?'Watch the video':/feature/i.test(m.kind)?'Read the feature':/podcast/i.test(m.kind)?'Listen':/award/i.test(m.kind)?'See the award':/post/i.test(m.kind)?'Read more':'Read the article';
/* on the real site a YouTube link plays right here; the link itself still works if the player cannot load */
const play=u=>REAL&&ytId(u)?` data-play="${ytId(u)}"`:'';
/* cards in the media row share one square crop: `pos` is the part to keep in view, `zoom` how far in */
const cropPos=im=>/^\d+(\.\d+)?% \d+(\.\d+)?%$/.test(im?.pos||'')?im.pos:'50% 25%';
const cropSize=im=>{const k=(Math.max(1,ratio(im.src)||1)*(+im.zoom||1)).toFixed(2);return `(max-width:700px) calc(30vw*${k}), calc(20vw*${k})`};
const M=(m,sz,cls='')=>{const u=link(m.url),tag=u?'a':'div';return `<${tag} class="m ${cls} ${m.image?.src?'':'nopic'}"${u?` href="${e(u)}" target="_blank" rel="noopener"${play(u)}`:''}>${m.image?.src?`<div class="mp">${img(m.image.src,m.title,cls?sz:cropSize(m.image),{pos:cropPos(m.image),zoom:cls?1:+m.image.zoom})}</div>`:''}<div class="mt"><span class="kind">${e([m.kind,m.source,m.date].filter(Boolean).join(', '))}</span><h3>${e(m.title)}</h3>${P(m.text)}${u?`<span class="kind go">${act(m)}</span>`:''}</div></${tag}>`};
const roles=()=>L.roles.filter(r=>r[0]||r[1]).length?`<h3 class="also">${e(T.alsoLabel)}</h3><ul class="roles">${L.roles.filter(r=>r[0]||r[1]).map(r=>`<li>${/^member$/i.test(r[0])?e(r[1]):e([r[0],r[1]].filter(Boolean).join(', '))}</li>`).join('')}</ul>`:'';
const skills=()=>`<div class="skills">${[[T.proTitle,A.pro],[T.techTitle,A.tech]].filter(x=>x[1]?.length).map(([t,l])=>`<div><h3>${e(t)}</h3><p>${l.map(e).join(', ')}</p></div>`).join('')}</div>`;
const credits=p=>(p.credits||[]).length?`<div class="credits"><h3>Team and credits</h3><p>${p.credits.map(c=>{const[n,r]=c.split('|').map(t=>t.trim());return e(n)+(r?` (${e(r)})`:'')}).join(', ')}</p></div>`:'';
const videos=(list,poster,title)=>list.filter(v=>link(v.url)).map((v,i)=>{const im=v.image?.src||poster(i);return `<a class="vid ${im?'':'novp'}" href="${e(link(v.url))}" target="_blank" rel="noopener"${play(v.url)}>${im?img(im,`${title}, ${v.title||'video'}`,'(max-width:700px) 100vw, 1240px'):''}<span class="btn">${e(v.title||(i?'Watch the video':'Watch the video tour'))}</span></a>`}).join('');
/* Any number of images, in the order set on the edit page. Every image is shown whole. Each row runs edge to edge:
   two side by side share one height; an odd number starts with one large image beside a stack of two. */
function gallery(all,title){const ims=(all||[]).filter(Boolean),n=ims.length;if(!n)return '';
 const ar=m=>m.src?ratio(m.src):1.6;
 const f=(m,s,st='')=>`<figure class="${m.src?(m.fit==='contain'?'dw':'ph'):'soon-f'}" style="${st}">${m.src?`<button class="open" data-open="${e(m.src)}" data-cap="${e(m.caption)}" aria-label="Enlarge: ${e(m.caption||title)}">${img(m.src,`${title}${m.caption?', '+m.caption:''}`,s)}</button>`:soon('')}<figcaption>${e(m.caption)}</figcaption></figure>`;
 const half='(max-width:700px) 100vw, 50vw',out=[];let i=0;
 if(n===1)return `<div class="gal"><div class="one" style="--a:${ar(ims[0]).toFixed(4)}">${f(ims[0],'(max-width:700px) 100vw, 1100px')}</div></div>`;
 if(n%2){const[a,b,c]=ims,s=1/ar(b)+1/ar(c),r=1/ar(a);out.push(`<div class="trio" style="--k:${(s/(r+s)).toFixed(5)};--q:${(1/(r+s)).toFixed(5)}">${f(a,'(max-width:700px) 100vw, 56vw')}<div>${f(b,half)}${f(c,half)}</div></div>`);i=3}
 for(;i<n;i+=2)out.push(`<div class="duo">${f(ims[i],half,`flex:${ar(ims[i]).toFixed(4)} 1 0`)}${f(ims[i+1],half,`flex:${ar(ims[i+1]).toFixed(4)} 1 0`)}</div>`);
 return `<div class="gal">${out.join('')}</div>`}
/* click any image to see it large; arrows move through the page's images, Escape closes */
let box;function enlarge(b){const all=$$('[data-open]');if(!box){box=document.createElement('dialog');box.className='big-img';box.innerHTML='<div class="bi"></div><div class="bb"><p></p><button data-m="-1">Previous</button><button data-m="1">Next</button><button data-m="0">Close</button></div>';document.body.append(box);box.addEventListener('click',ev=>{const m=ev.target.closest('[data-m]');if(m&&+m.dataset.m)step(+m.dataset.m);else if(m||!ev.target.closest('img,.bb'))box.close()});box.addEventListener('keydown',ev=>{if(ev.key==='ArrowRight')step(1);if(ev.key==='ArrowLeft')step(-1)})}
 const show=()=>{const x=box.list[box.k],p=picOf(x.dataset.open);$('.bi',box).innerHTML=`<img src="${e(p.big)}" width="${p.w}" height="${p.h}" alt="${e(x.dataset.cap)}">`;$('p',box).textContent=x.dataset.cap;$$('[data-m="1"],[data-m="-1"]',box).forEach(y=>y.hidden=box.list.length<2)};
 box.list=all;box.k=all.indexOf(b);box.show2=show;show();box.showModal();box.addEventListener('close',()=>box.list[box.k]?.focus({preventScroll:true}),{once:true})}
function step(d){box.k=(box.k+d+box.list.length)%box.list.length;box.show2()}
/* the video player: opens over the page, nothing plays until it is asked to */
let theaterBox;function player(id,from){if(!theaterBox){theaterBox=document.createElement('dialog');theaterBox.className='player';theaterBox.innerHTML='<div class="pf"></div><button class="btn">Close video</button>';document.body.append(theaterBox);theaterBox.addEventListener('click',ev=>{if(ev.target===theaterBox||ev.target.closest('.btn'))theaterBox.close()});theaterBox.addEventListener('close',()=>{$('.pf',theaterBox).innerHTML='';theaterBox.from?.focus({preventScroll:true})})}
 theaterBox.from=from;$('.pf',theaterBox).innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Video player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;theaterBox.showModal()}
/* the full paper, word for word, behind one button */
const essay=x=>{if(!x?.text)return '';const b=x.text.split(/\n\s*\n/);let h='',li='';const cut=()=>{if(li)h+=`<ul>${li}</ul>`;li=''};b.forEach(p=>{if(p.startsWith('- ')){p.split('\n').forEach(q=>li+=`<li>${e(q.replace(/^- /,''))}</li>`);return}cut();h+=p.startsWith('## ')?`<h3>${e(p.slice(3))}</h3>`:`<p>${e(p)}</p>`});cut();const min=Math.max(1,Math.round(x.text.split(/\s+/).length/230));
 return `<details class="essay"><summary><b>${e(x.title||'Read the full essay')}</b><span class="em">${min} minute read</span><i aria-hidden="true"></i></summary><div class="et">${x.byline?`<p class="kind">${e(x.byline)}</p>`:''}${h}${x.refs?.length?`<h3>Bibliography</h3><ul class="rf">${x.refs.map(r=>`<li>${e(r)}</li>`).join('')}</ul>`:''}<button class="btn" data-shut>Close the essay</button></div></details>`};
/* the page for a research entry that is not tied to a project */
const researchPage=id=>{const r=resById(id);return `<div class="plain pad">${backLink()}<h1 tabindex="-1">${e(r.title)}</h1>${facts(r.facts?.length?r.facts:[['Course',r.course]],'row')}<div class="split"><div class="txt">${P(r.summary)}${r.questions?.length?`<ul class="qs">${r.questions.map(q=>`<li>${e(q)}</li>`).join('')}</ul>`:''}${r.methods?`<h3>Method</h3>${P(r.methods)}`:''}${r.refs?`<h3>Reading</h3>${P(r.refs)}`:''}</div><div>${r.image?.src?img(r.image.src,r.title,'(max-width:700px) 100vw, 45vw',{now:1}):''}</div></div>${essay(r.essay)}${gallery(r.gallery,r.title)}${r.cities?.length?`<h2>${e(T.typTitle)}</h2><ul class="typ">${r.cities.map(c=>`<li><h3>${e(c[0])}</h3><span class="kind">${e(c[1])}</span><p>${e(c[2])}</p></li>`).join('')}</ul>`:''}</div>`};
const explorePage=()=>`<div class="plain pad"><h1 tabindex="-1">${e(E.title)}</h1><p class="lede">${e(E.sub)}</p>${E.groups.map(g=>`<section><h2>${e(g.title)}</h2><p>${e(g.sub)}</p><div class="xg">${g.items.map(x=>`<article><div class="xp">${x.image?.src?img(x.image.src,x.title,'(max-width:700px) 100vw, 30vw'):soon('')}</div><h3>${e(x.title)}</h3><span class="kind">${e([x.kind,x.year].filter(Boolean).join(', '))}</span>${P(x.text)}${link(x.link)?`<a class="kind go" href="${e(link(x.link))}" target="_blank" rel="noopener"${play(x.link)}>Open ${e(x.title)}</a>`:''}</article>`).join('')}</div></section>`).join('')}</div>`;

/* ---------- pages: every project has its own address, and Back works ---------- */
let here=null,homeY=0;
/* where a project was opened from, so leaving it goes back to that same spot: the town, or a section of the page */
let origin=null,fresh=false;
const isPage=r=>!!r&&(r.v==='project'||r.v==='folds'),isRoot=r=>!!r&&(r.v==='home'||r.v==='full');
const fromSpot=()=>!!origin&&origin.sec!=='town'&&S.layout.some(x=>x.id===origin.sec&&x.show);
const secName=id=>{const c=S.custom.find(x=>x.id===id);return c?c.title:({beyond:N.beyond,media:T.mediaTitle,work:T.workTitle,research:T.researchTitle,about:T.aboutTitle})[id]||'home'};
const backLink=()=>`<a class="back exit" href="${U(fromSpot()&&origin.v==='full'?origin.id:'home')}">${fromSpot()?`Back to ${e(secName(origin.sec))}`:'Back to the town'}</a>`;
const cardOf=(id,sec)=>$(`#${CSS.escape(sec)} a[href="${U(id)}"]`);
const isSec=h=>S.layout.some(x=>x.id===h&&x.show);
/* On a phone a menu item opens that section in full; on a computer it scrolls to it. */
const parse=()=>{const h=where();if(isSec(h)&&small())return{v:'full',id:h};if(byId(h))return{v:'project',id:h};if(resById(h))return{v:'folds',id:h};if(h==='explorations'&&E.show)return{v:'explore'};if(REAL&&h&&location.pathname!=='/'&&h!=='contact'&&!isSec(h))return{v:'lost'};return{v:'home',to:isSec(h)||h==='contact'?h:null}};
function markNav(r){$$('#nav a').forEach(a=>{const n=a.dataset.n,on=(r.v==='project'&&n==='work')||(r.v==='explore'&&n==='explorations')||(r.v==='full'&&n===r.id)||(r.v==='folds'&&n==='research');on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}
const titleOf=r=>{const t=r.v==='project'?byId(r.id).title:r.v==='folds'?resById(r.id).title:r.v==='explore'?E.title:'';return t?`${t} | ${S.profile.name}`:`${S.profile.name} | Architecture Portfolio`};
function paint(r){const app=$('#app');app.innerHTML=THEME[r.v](r.id)+THEME.foot(r);document.title=titleOf(r);markNav(r);THEME.after?.(r)}
function place(r,back){if(r.ret){const o=r.ret,a=cardOf(o.last,o.sec),t=a?.closest('li')||a||document.getElementById(o.sec);if(o.moved&&t){const b=t.getBoundingClientRect();scrollTo({top:b.top+scrollY-(a?Math.max(90,(innerHeight-b.height)/2):64),behavior:'instant'})}else{const c=$(`#${CSS.escape(o.sec)} a[href="${o.href}"]`);scrollTo({top:c?c.getBoundingClientRect().top+scrollY-o.off:o.y,behavior:'instant'})}homeY=scrollY;a?.focus({preventScroll:true});return}
 if(r.v==='home'){if(r.to)document.getElementById(r.to)?.scrollIntoView({behavior:'instant'});else scrollTo({top:back?homeY:0,behavior:'instant'})}else{scrollTo({top:0,behavior:'instant'});$('h1',$('#app'))?.focus({preventScroll:true})}}
async function route(){if(where()==='edit'){openEditor();return}
 if(location.hash==='#contact'&&here){fresh=false;document.getElementById('contact')?.scrollIntoView({behavior:calm()?'auto':'smooth'});return}
 /* an old #the-rook style link quietly becomes the page's real address */
 if(REAL&&location.pathname==='/'&&location.hash){const h=location.hash.slice(1);if(byId(h)||resById(h)||h==='explorations')history.replaceState(null,'',U(h));else if(h==='home')history.replaceState(null,'','/')}
 let r=parse();const was=here;
 /* leaving a project by its Back link, the name at the top, or the browser's Back button; the menu still goes where it says */
 if(isPage(was)&&isRoot(r)&&!fresh){if(fromSpot())r={v:r.v,id:r.id,to:null,ret:{...origin,last:was.id,moved:origin.moved||origin.v!==r.v}};else if(origin){r={v:'home',to:null};homeY=origin.y}else homeY=0}
 if(isPage(was)&&isPage(r)){if(origin)origin.moved=true}else if(!isPage(r))origin=null;
 fresh=false;here=r;if(was&&was.v==='home'&&r.v==='home'){const t=r.to&&document.getElementById(r.to);t?t.scrollIntoView({behavior:calm()?'auto':'smooth'}):scrollTo({top:0,behavior:calm()?'auto':'smooth'});return}
 const back=was&&(r.v==='home'||r.ret);if(was&&THEME.go)await THEME.go(was,r,()=>{paint(r);place(r,back)});else{paint(r);place(r)}}
addEventListener('scroll',()=>{if(here?.v==='home'&&!document.documentElement.classList.contains('moving'))homeY=scrollY},{passive:true});
const setMenu=o=>{$('#nav').classList.toggle('open',o);const b=$('.mb');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'};
document.addEventListener('click',ev=>{const b=ev.target.closest('button,a');if(!b||b.closest('.ed'))return;
 if(b.classList.contains('mb')){setMenu(!$('#nav').classList.contains('open'));return}
 if(b.closest('#nav'))setMenu(false);
 if(b.dataset.play&&!(ev.ctrlKey||ev.metaKey||ev.shiftKey)){ev.preventDefault();player(b.dataset.play,b);return}
 if(b.dataset.shut!==undefined){const d=b.closest('details');d.open=false;d.scrollIntoView({block:'center',behavior:'instant'});$('summary',d).focus({preventScroll:true});return}
 if(b.dataset.open){enlarge(b);return}
 if(b.dataset.phone!==undefined){phone(b.dataset.phone+location.hash);return}
 const h=b.getAttribute('href');/* the map's areas are SVG links, whose .target is an object, so ask for the attribute */
 const away=b.getAttribute('target');if(h&&isRoot(here)&&!away){const c=b.closest('.hero')?'town':b.closest('section[id]')?.id;if(c&&c!=='contact')origin={v:here.v,id:here.id,sec:c,y:scrollY,off:b.getBoundingClientRect().top,href:h,moved:false}}
 if(!h||away||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.button)return;
 fresh=!!b.closest('#nav');
 if(REAL&&/^\/(#|$|[^/])/.test(h)){ev.preventDefault();const same=location.pathname+location.hash===h||(h==='/'&&location.pathname==='/'&&!location.hash);if(!same)history.pushState(null,'',h);route();return}
 if(h[0]==='#'&&h===location.hash){ev.preventDefault();here&&route()}});
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('#nav')?.classList.contains('open')){setMenu(false);$('.mb').focus()}});
/* ---------- the edit page loads only when someone opens it ---------- */
let editorReady=null;
function openEditor(){editorReady??=new Promise((ok,no)=>{const c=document.createElement('link');c.rel='stylesheet';c.href='s/edit.css?v=3';document.head.append(c);const add=f=>new Promise((y,n)=>{const s=document.createElement('script');s.src=f;s.onload=y;s.onerror=n;document.head.append(s)});add('s/pages.js?v=3').then(()=>add('s/edit.js?v=3')).then(ok).catch(()=>{editorReady=null;no()})});editorReady.then(()=>showEditor()).catch(()=>{$('#app').innerHTML='<div class="plain pad"><h1>The edit page could not load</h1><p>Check your connection and refresh.</p></div>'})}
const drawHead=()=>{const t=$('.top');t.innerHTML=header()};
async function start(o={}){try{await begin(o)}catch(x){console.error(x);document.documentElement.classList.remove('js')}}
async function begin(o){const sim=window.name==='phone-sim'||window.name==='site-sim';let d=null;
 /* inside the editor's preview window, show the unpublished version the editor is holding */
 if(sim){try{const P=parent.EDITING;if(P){d=structuredClone(P.site);P.pending.forEach((v,k)=>PENDING.set(k,v))}}catch{}}
 if(!d)d=window.SITE||await window.CONTENT;bind(d);
 const main=$('#app')||document.body.appendChild(Object.assign(document.createElement('main'),{id:'app'}));
 if(o.bar&&!sim){document.documentElement.style.setProperty('--pv','44px');document.body.insertAdjacentHTML('afterbegin',`<div class="preview"><span>${o.bar}</span><a href="#edit">Edit page</a><button data-phone="index.html">Phone view</button></div>`)}
 const top=document.createElement('header');top.className='top pad';main.before(top);drawHead();
 addEventListener(REAL?'popstate':'hashchange',()=>route());if(REAL)addEventListener('hashchange',()=>route());
 document.documentElement.classList.add('ready');await route();document.dispatchEvent(new Event('site-ready'))}

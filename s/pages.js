/* Makes the small page each project has at its own address, so Google and link previews can read it.
   Used twice: when the site is built, and by the edit page every time changes are published. */
const PAGES=(()=>{const x=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const HOME='https://austinandersondesign.github.io/';
 const cut=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();if(s.length<=n)return s;const c=s.slice(0,n);return c.slice(0,c.lastIndexOf(' ')).replace(/[,;:.]$/,'')+'…'};
 const paras=t=>String(t||'').split(/\n\s*\n/).filter(p=>p.trim()).map(p=>`<p>${x(p.replace(/^(## |- )/gm,''))}</p>`).join('\n');
 const pic=(S,src,sizes)=>{if(!src)return '';const n=src.replace(/\.(jpe?g|png|webp)$/i,'');return S.uploads?.[src]?`i/${n}.jpg`:`i/${n}.webp`};
 const list=S=>{const live=S.projects.filter(p=>!p.hidden),out=[];
  for(const p of live)out.push({id:p.id,title:p.title,desc:cut([p.type,p.location,p.date].filter(Boolean).join(', ')+'. '+p.text,155),img:p.images?.[0]?.src,body:paras([p.type,p.location,p.date].filter(Boolean).join(', '))+paras(p.text)+(p.images||[]).filter(i=>i.src&&i.caption).map(i=>`<p>${x(i.caption)}</p>`).join('')});
  for(const r of S.research||[])if(!r.project)out.push({id:r.id,title:r.title,desc:cut(r.summary,155),img:r.image?.src,body:paras(r.course)+paras(r.summary)+paras(r.methods)+paras(r.essay?.text)});
  if(S.explore?.show)out.push({id:'explorations',title:S.explore.title,desc:cut(S.explore.sub,155),body:paras(S.explore.sub)+S.explore.groups.map(g=>`<h2>${x(g.title)}</h2>`+g.items.map(i=>`<h3>${x(i.title)}</h3>${paras(i.text)}`).join('')).join('')});
  return out};
 const head=(S,p)=>{const name=S.profile.name,t=p?`${p.title} | ${name}`:`${name} | Architecture Portfolio, ${S.profile.school}`,d=p?p.desc:`${name} is an ${/^m\.?arch/i.test(S.profile.status)?S.profile.status:'architecture student'} at ${S.profile.school}. Architecture projects, leadership, media and research.`,u=HOME+(p?p.id+'/':''),im=HOME+(p?.img?pic(S,p.img):'og.jpg');
  const who={'@context':'https://schema.org','@type':p?'CreativeWork':'ProfilePage',...(p?{name:p.title,description:p.desc,url:u,image:im,creator:{'@type':'Person',name,url:HOME}}:{url:HOME,mainEntity:{'@type':'Person',name,url:HOME,description:'Architecture student',affiliation:{'@type':'CollegeOrUniversity',name:S.profile.school},sameAs:[S.contact.linkedin,S.contact.instagram].filter(Boolean)}})};
  return `<title>${x(t)}</title>\n<meta name="description" content="${x(d)}">\n<link rel="canonical" href="${u}">\n<meta property="og:type" content="website">\n<meta property="og:url" content="${u}">\n<meta property="og:title" content="${x(t)}">\n<meta property="og:description" content="${x(d)}">\n<meta property="og:image" content="${im}">\n<meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">${JSON.stringify(who).replace(/</g,'\\u003c')}</script>`};
 const put=(shell,a,b,v)=>{const i=shell.indexOf(a),j=shell.indexOf(b);if(i<0||j<i)throw new Error('page template marks missing');return shell.slice(0,i+a.length)+'\n'+v+'\n'+shell.slice(j)};
 const page=(shell,S,p)=>put(put(shell,'<!--head-->','<!--/head-->',head(S,p)),'<!--body-->','<!--/body-->',p?`<article class="static"><h1>${x(p.title)}</h1>${p.body}<p><a href="/">${x(S.profile.name)}, all projects</a></p></article>`:`<article class="static"><h1>${x(S.profile.name)}</h1><p>${x(S.profile.intro)}</p><ul>${list(S).map(q=>`<li><a href="/${q.id}/">${x(q.title)}</a></li>`).join('')}</ul>${paras(S.about.text)}<p><a href="mailto:${x(S.contact.email)}">${x(S.contact.email)}</a></p></article>`);
 const sitemap=S=>`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['',...list(S).map(p=>p.id+'/')].map(u=>`<url><loc>${HOME}${u}</loc></url>`).join('\n')}\n</urlset>\n`;
 return{list,page,sitemap}})();
if(typeof module!=='undefined')module.exports=PAGES;

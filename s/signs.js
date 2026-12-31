/* Town signs. Each one is plain data: a shape, one of the drawing's own colors, and the words. The sign maker edits this same list.
   Rules after the unslop pass: one line weight, one lettering size and weight, one steel post (the street lamps in the drawing),
   colors sampled from the drawing, and one idea per sign, carried by the shape of the board and nothing else. */
const PAL={gold:'#F4CD7B',yellow:'#F8E89F',orange:'#FABC7A',pink:'#F794C7',coral:'#F2888C',blue:'#9CD1EB',teal:'#7FCBCB',green:'#7FD09C',leaf:'#C3E39F',white:'#FFFFFF'};
const STEEL='#6B7573',LET=20,LEAD=22,DX=7,DY=-5;
const SIGNS={
 'the-rook':{shape:'battlement',color:'gold',text:['the ROOK']},
 'continuum':{shape:'wave',color:'blue',text:['CONTINUUM']},
 '24':{shape:'blades',color:'green',text:['24th St','Dodge St']},
 'locavore':{shape:'awning',color:'orange',text:['LOCAVORE']},
 'ndsu-museum':{shape:'steps',color:'green',text:['NDSU Museum','& Archives']},
 'sanford':{shape:'board',color:'white',text:['Sanford Physical','Therapy Clinic'],logo:'sanford'},
 'ellipses-ink':{shape:'book',color:'blue',text:['Ellipses','& Ink']},
 'rpcc':{shape:'sun',color:'gold',text:['Radiant Pathways','Cultural Center']},
 'teal-prairie':{shape:'arrows',color:'teal',text:['Teal','Prairie']},
 'pella':{shape:'window',color:'white',text:['PELLA Windows','& Doors'],logo:'pella'},
 'thesis':{shape:'roofs',color:'pink',text:['The Neighborhood','That Owns Itself']},
 'personal':{shape:'blocks',color:'leaf',text:['Personal','Project']}
};
const SHAPES={board:'Plain board',battlement:'Battlement',roofs:'Rooftops',steps:'Stepped',sun:'Sunrise',wave:'Wave',awning:'Awning',blocks:'Blocks',window:'Window frame',book:'Open book',arrows:'Trail arrows',blades:'Street blades'};
const amp=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const wide=s=>[...String(s)].reduce((n,c)=>n+(/[ilIj.,'’:;|]/.test(c)?.27:/[mwMW]/.test(c)?.86:/[A-Z&]/.test(c)?.67:/[ frt]/.test(c)?.35:.565),0)*LET;
const tx=(s,x,y)=>`<text x="${x}" y="${y}" font-size="${LET}" text-anchor="middle">${amp(s)}</text>`;
const darker=h=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*.74).toString(16).padStart(2,'0')).join('');
const post=(x,h)=>`<path d="M${x-3} 0V${-h}h6V0Z" fill="${STEEL}"/>`;
const dd=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
/* a cut-out board with real thickness: only the edges that face up and right show their side. A third value of 1 marks a point on a curve. */
const cut=(p,c)=>{const k=darker(c);let f='',l='',n=p.length;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];if((b[1]-a[1])*DX-(b[0]-a[0])*DY>.01){f+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}l${DX} ${DY}L${a[0]+DX} ${a[1]+DY}Z" fill="${k}" stroke="${k}" stroke-width=".6"/>`;l+=`M${a[0]+DX} ${a[1]+DY}L${b[0]+DX} ${b[1]+DY}`;for(const v of[a,b])if(!v[2])l+=`M${v[0]} ${v[1]}l${DX} ${DY}`}}return f+`<path d="${l}" fill="none"/><path d="${dd(p)}" fill="${c}"/>`};
const words=(t,x,mid)=>t.map((s,i)=>tx(s,x,mid+7+(i-(t.length-1)/2)*LEAD)).join('');
const curve=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const LEG=32;
/* outlines, clockwise from the top left. w and h are the lettering area; y0 is the bottom edge. */
const TOP={
 board:(l,r,t)=>[[l,t],[r,t]],
 window:(l,r,t)=>[[l,t],[r,t]],
 battlement:(l,r,t)=>{const n=7,u=(r-l)/n,o=[];for(let i=0;i<n;i++){const y=i%2?t:t-14;o.push([l+u*i,y],[l+u*(i+1),y])}return o},
 roofs:(l,r,t)=>{const n=4,u=(r-l)/n,o=[[l,t]];for(let i=0;i<n;i++)o.push([l+u*(i+.5),t-(i%2?22:16)],[l+u*(i+1),t]);return o},
 steps:(l,r,t)=>{const w=r-l;return[[l,t],[l+w*.2,t],[l+w*.2,t-10],[l+w*.4,t-10],[l+w*.4,t-22],[l+w*.7,t-22],[l+w*.7,t-10],[l+w*.86,t-10],[l+w*.86,t],[r,t]]},
 sun:(l,r,t)=>{const m=(l+r)/2,o=[[l,t]],n=7;for(let i=0;i<=2*n;i++){const a=Math.PI*i/(2*n),k=i%2?46:28;o.push([m-Math.cos(a)*k*1.3,t-Math.sin(a)*k])}o.push([r,t]);return o},
 wave:(l,r,t)=>[[l,t],[r,t]],
 awning:(l,r,t)=>[[l,t],[r,t]],
 blocks:(l,r,t)=>[[l,t+12],[l+12,t+12],[l+12,t],[l+24,t],[l+24,t-12],[l+48,t-12],[l+48,t],[r-12,t],[r-12,t+12],[r,t+12]]
};
const BOT={
 wave:(l,r,b)=>curve(24,k=>[r-(r-l)*k,b+4-Math.sin(k*Math.PI*4)*7,k>0&&k<1?1:0]),
 blocks:(l,r,b)=>[[r,b-12],[r-12,b-12],[r-12,b],[l+12,b],[l+12,b-12],[l,b-12]]
};
const legs=(w,h=LEG+6)=>w<96?post(0,h):post(-w*.32,h)+post(w*.32,h);
const drawSign=g=>{const c=PAL[g.color]||g.color||PAL.gold,t=(g.text||[]).filter(Boolean),z=g.logo&&window.SIZES['logo-'+g.logo];
 if(z&&(g.shape==='board'||g.shape==='window')){const a=g.logo==='pella'?104:136,k=a/z[0],b=z[1]*k,W=a+40,H=b+36,l=-W/2,r=W/2,y=-LEG;return legs(W)+cut([[l,y-H],[r,y-H],[r,y],[l,y]],'#FFFFFF')+(g.shape==='window'?`<rect x="${l+7}" y="${y-H+7}" width="${W-14}" height="${H-14}" fill="none"/>`:'')+`<image href="i/logo-${g.logo}.webp" x="${-a/2}" y="${y-H/2-b/2}" width="${a}" height="${b}"/>`}
 if(g.shape==='blades'){const f=(s,y,k)=>{const w=wide(s)+28;return `<g transform="translate(-10 ${y}) skewY(${k})">${`<rect width="${w}" height="30" fill="${c}"/>`}${tx(s,w/2,22)}</g>`};return post(0,112)+f(t[0]||'',-100,-22)+(t[1]?f(t[1],-60,9.7):'')}
 if(g.shape==='arrows'){const f=(s,y,d)=>{const w=wide(s)+30,l=d>0?-w/2+4:-w/2-4,r=l+w,p=d>0?[[l,y],[r,y],[r+15,y+16],[r,y+32],[l,y+32]]:[[l,y],[r,y],[r,y+32],[l,y+32],[l-15,y+16]];return cut(p,c)+tx(s,(l+r)/2,y+23)};return post(0,116)+(t[1]?f(t[1],-60,-1):'')+f(t[0]||'',-104,1)}
 if(g.shape==='book'){const w=Math.max(...t.map(wide),60)+22,H=52,b=-LEG-12,page=s=>{const top=curve(10,k=>[s*w*k,b-H+(-Math.sin(k*Math.PI*.8)*9+(1-k)*4)]),bot=curve(10,k=>[s*w*(1-k),b+(-Math.sin((1-k)*Math.PI*.8)*9+k*4)]);return dd([...top,...bot])},cov=s=>dd([...curve(10,k=>[s*(w+6)*k,b+10+(-Math.sin(k*Math.PI*.8)*9+(1-k)*4)]),[s*(w+6),b-H+8],[0,b-H+8]]);return post(0,LEG+14)+[-1,1].map(s=>`<path d="${cov(s)}" fill="${c}"/>`).join('')+[-1,1].map(s=>`<path d="${page(s)}" fill="#fff"/>`).join('')+tx(t[0]||'',-w/2,b-H/2)+(t[1]?tx(t[1],w/2,b-H/2):'')}
 const w=Math.max(...t.map(wide),40)+(g.shape==='blocks'?44:36),h=t.length*LEAD+22,l=-w/2,r=w/2,b=-LEG,y=b-h;
 const p=[...(TOP[g.shape]||TOP.board)(l,r,y),...(BOT[g.shape]?BOT[g.shape](l,r,b):[[r,b],[l,b]])];
 let o=legs(w)+cut(p,g.shape==='awning'?'#FFFFFF':c);
 if(g.shape==='window')o+=`<rect x="${l+6}" y="${y+6}" width="${w-12}" height="${h-12}" fill="none"/>`;
 if(g.shape==='awning'){const n=7,u=(w+16)/n;for(let i=0;i<n;i++){const x=l-8+u*i;o+=`<path d="M${l+(w/n)*i} ${y-26}H${l+(w/n)*(i+1)}L${x+u} ${y+2}a${u/2} 8 0 0 1 ${-u} 0Z" fill="${i%2?'#fff':c}"/>`}}
 return o+words(t,0,(y+b)/2+(g.shape==='awning'?4:0))};
const goldWords=()=>`${S.profile.signoff}, ${S.profile.name.split(' ')[0]}`;
const SIGN={
 gold:()=>`<g fill="#8B6B4E"><rect x="22" y="-62" width="11" height="62"/><rect x="267" y="-62" width="11" height="62"/></g><rect x="0" y="-170" width="300" height="112" fill="#F6C445"/><rect x="9" y="-161" width="282" height="94" fill="none" /><text x="150" y="-103" font-size="${Math.min(34,34*17/goldWords().length)}" text-anchor="middle" style="font-family:Baskervville,serif;font-style:italic;font-weight:500">${amp(goldWords())}</text>`
};
/* where each sign stands (on the building or its plot), and the outline that lights up */
const SPOT={
'the-rook':[470,168,'140,88 192,70 240,90 305,50 395,12 445,2 525,12 640,36 730,18 790,20 790,58 816,66 800,218 770,250 700,272 625,300 575,318 500,310 300,278 140,250'],
'personal':[760,522,'590,517 850,400 1170,455 1120,480 1045,474 905,522 803,550 800,577'],
'24':[1040,600,'803,552 830,543 1040,474 1290,503 1290,630 1230,700 1100,720 1080,765 960,770 815,732 803,700'],
'continuum':[470,586,'260,530 330,512 420,508 480,515 522,495 525,505 575,515 648,580 650,672 540,662 500,625 430,632 262,612'],
'thesis':[1300,268,'1150,262 1478,110 1478,314'],
'pella':[1368,478,'1170,455 1478,314 1478,508'],
'locavore':[235,770,'76,758 150,718 225,735 335,698 395,740 395,775 255,820 180,832 76,810'],
'teal-prairie':[1330,752,'1095,765 1478,593 1478,855 1150,798'],
'ndsu-museum':[352,925,'235,940 282,935 282,895 340,862 385,865 428,885 428,905 462,912 460,985 385,1015 330,1015 300,998 235,992'],
'sanford':[1055,910,'740,945 905,915 910,880 965,858 1008,868 1010,850 1072,845 1085,858 1170,818 1260,838 1262,880 1365,882 1140,965 1060,1005 960,990'],
'ellipses-ink':[300,1240,'177,1195 240,1172 422,1212 420,1322 360,1337 205,1312 200,1290 178,1270'],
'rpcc':[1165,1160,'922,1118 975,1108 1060,1112 1065,1085 1110,1076 1272,1090 1272,1105 1410,1145 1408,1250 1300,1262 1260,1282 1185,1272 1110,1255 1045,1240 1000,1195 925,1185']};
/* the camera frame for each project page: x, y, w, h in town units */
const FOCUS={'the-rook':[130,-14,700,474],'continuum':[245,486,590,226],'locavore':[45,672,500,172],'ndsu-museum':[200,838,460,162],'sanford':[735,806,640,302],'ellipses-ink':[135,1130,500,226],'rpcc':[905,1050,520,310],'teal-prairie':[1110,549,440,232],'pella':[1148,275,440,232],'thesis':[1080,65,440,232],'personal':[540,319,440,232]};
const TILE={'the-rook':[60,0,860,470],'continuum':[150,480,660,230],'locavore':[20,650,470,240],'ndsu-museum':[180,840,480,240],'sanford':[640,800,840,310],'ellipses-ink':[100,1160,520,202],'rpcc':[850,1060,630,302]};
/* signs lean with the streets of the drawing; street blades have their own angles, and company logos are never slanted */
const SK=id=>{const g=SIGNS[id];return g&&(g.shape==='blades'||g.logo&&window.SIZES['logo-'+g.logo])?'':'skewY(7)'};
const signArt=(id,box)=>`<svg class="art" viewBox="${box}" aria-hidden="true"><g class="ink">${SIGN[id]()}</g></svg>`;

/* ---------- the signs as saved on the edit page ---------- */
const BUILT={signs:structuredClone(SIGNS),spot:structuredClone(SPOT),focus:structuredClone(FOCUS)};
/* empty plots a new project's sign can stand on until it is moved */
const FREE=[[300,420],[790,1080],[930,330],[560,1170],[1330,1010],[120,560],[760,800],[1080,300],[620,390],[900,1230]];
let ORDER=[];
const link24=()=>link(S.media.find(m=>/24th/.test(m.title))?.url);
const splitTitle=t=>{const w=String(t||'New project').split(/\s+/);if(w.length<2||t.length<13)return[w.join(' ')];let b=1,d=1e9;for(let i=1;i<w.length;i++){const x=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(x<d){d=x;b=i}}return[w.slice(0,b).join(' '),w.slice(b).join(' ')]};
const around=(x,y,w=230)=>`${x-w/2},${y-20} ${x-w/2},${y-170} ${x+w/2},${y-170} ${x+w/2},${y+14} ${x-w/2},${y+14}`;
function bindSigns(){for(const o of[SIGNS,SPOT,FOCUS])for(const k in o)delete o[k];for(const k in SIGN)if(k!=='gold')delete SIGN[k];
 const used=[],colors=Object.keys(PAL),put=(k,g,x,y,poly,focus)=>{SIGNS[k]=g;SPOT[k]=[x,y,poly];FOCUS[k]=focus;SIGN[k]=()=>drawSign(SIGNS[k]);used.push([x,y])};
 const ids=[...live.map(p=>p.id),...(link24()?['24']:[])];
 for(const k of ids){const b=BUILT.signs[k],o=S.signs[k]||{};if(o.off||(!b&&!Number.isFinite(o.x)))continue;
  const at=b?BUILT.spot[k]:[o.x,o.y],x=o.x??at[0],y=o.y??at[1],moved=x!==at[0]||y!==at[1],g={shape:o.shape||b?.shape||'board',color:o.color||b?.color||'yellow',text:o.text||b?.text||splitTitle(byId(k)?.title)};const lg=o.logo===undefined?b?.logo:o.logo;if(lg)g.logo=lg;
  put(k,g,x,y,b&&(TILE[k]||k==='24'||!moved)?at[2]:around(x,y),TILE[k]?BUILT.focus[k]:[x-220,y-203,440,232])}
 /* a project nobody has made a sign for yet still gets one, on the first empty plot */
 live.forEach((p,i)=>{if(SIGNS[p.id]||S.signs[p.id]?.off)return;const f=FREE.find(q=>!used.some(u=>Math.hypot(u[0]-q[0],u[1]-q[1])<150));if(f){const o=S.signs[p.id]||{};put(p.id,{shape:o.shape||'board',color:o.color||colors[i%(colors.length-1)],text:o.text||splitTitle(p.title)},f[0],f[1],around(...f),[f[0]-220,f[1]-203,440,232])}});
 ORDER=Object.keys(SIGNS).sort((a,b)=>SPOT[a][1]-SPOT[b][1])}

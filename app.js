(()=>{
const $=i=>document.getElementById(i),main=$('main'),bar=$('bar'),live=$('live'),tip=$('tip'),dI=$('dIdx'),dD=$('dDet'),dZ=$('dZoom');
const MB=matchMedia('(max-width:799px)'),RM=matchMedia('(prefers-reduced-motion:reduce)');
const H=(e,h)=>{e.innerHTML=h};
const range=n=>[...Array(n).keys()],fmt=n=>n.toLocaleString('en-US'),sum=a=>a.reduce((x,y)=>x+y,0);
/* صورة بداية أوضح لمقطع f1 */
const PO={f1:'f1-poster'};
const src=k=>`img/${PO[k]||k}.${IMG[k][2]||'jpg'}`,ratio=k=>IMG[k][0]/IMG[k][1];
/* صورة قابلة للتكبير */
const im=(k,c,o={})=>`<button class="im ${o.cls||''}" data-z="${o.z||k}" data-c="${c}"${o.v?` data-v="${k}"`:''} data-r="${ratio(k)}" data-n="${o.max?Math.min(IMG[k][1],o.max/ratio(k)):IMG[k][1]}" style="${o.s||''}" aria-label="${o.v?'تشغيل':'تكبير'}: ${c}"><img src="${src(k)}" width="${IMG[k][0]}" height="${IMG[k][1]}" alt="${c}"${o.lazy?' loading="lazy"':''}>${o.v&&!o.np?'<span class="pl">تشغيل</span>':''}</button>`;
const MAXW={oct5:800,'x-nc2':800,rb2:800};
/* صفوف متساوية الارتفاع بنسب الملفات */
const rows=(items,per,o={})=>{const h=[];for(let i=0;i<items.length;i+=per){const g=items.slice(i,i+per),rs=g.map(x=>ratio(x[0])),r=sum(rs),miss=per-g.length,all=r+(miss&&items.length>per?miss*r/g.length:0),cap=o.h||620,mh=Math.min(cap,...g.map(x=>IMG[x[0]][1])),gp=o.z?0:16;
 h.push(`<div class="rw${o.z?' z':''}" style="max-width:${Math.round(all*mh+gp*(per-1))}px">${g.map((x,j)=>`<figure style="flex:${rs[j]} 1 0">${im(x[0],x[1],{v:x[2],lazy:1})}${o.fc?`<span class="fc">${x[1]}</span>`:''}</figure>`).join('')}${all>r?`<s style="flex:${all-r} 1 0"></s>`:''}</div>`)}return h.join('')};

/* فهرس التعليقات */
const CAP={};for(const p of PROJECTS)for(const s of p.steps)for(const a of s[3])CAP[a[0]]??=a[1];
for(const d of Object.values(DET))for(const g of d.g||[])for(const a of g[1])CAP[a[0]]??=a[1];

/* الصفحات والخطوات والأوقات */
const EN=['Scope Media','Highlights','Team','Creative','Production','Marketing','Projects','Activations','Sales','Challenges','In Numbers'],DECK='أثر سكوب ميديا 2026';
const CHAP=['الغلاف','أبرز إنجازات سكوب','الفريق','قسم الكرييتف','قسم الإنتاج المرئي','قسم التسويق','أبرز المشاريع','التفعيلات الخارجية','المبيعات','أبرز التحديات','سكوب في أرقام'];
const SEC=['cover','highlights','team','creative','production','marketing','projects','activations','sales','challenges','numbers'];
const MK=r=>MARKET.find(x=>r.test(x[1]))[0],VT=sum(CLIENTS.map(c=>c[1])),HEAD=d=>TEAM.find(t=>t[5]=='head'&&t[6]==d)[1];
/* غلاف كل قسم: [الرقم من البيانات، السطر، الصورة، وصفها]، وبلا صورة يظهر التوهج الأخضر */
const DV={team:()=>[TCOUNT.at(-1),'فريق العمل'],creative:()=>[TOTAL.designs,'تصميمًا في الربع الأخير','nov1','ماجستيك: الشعار'],production:()=>[VT,'عملًا مرئيًا من يونيو إلى ديسمبر','f2-6','فيلم السبت البنفسجي لقدراتي، المبنى مضاء'],marketing:()=>[MK(/^منشور/),'منشورات في ستة أشهر','rb-street','روابط: لوحة الشارع'],projects:()=>[PROJECTS.length,'مشاريع','f6-4','إعلان «رايح جاي»، مبنى المركز'],activations:()=>[MK(/^تفعيل/),'تفعيلًا خارجيًا في آخر ستة أشهر','e-nc1','نصوح: المكعبات البنفسجية'],sales:()=>[TOTAL.contracts,'عقود مع عملاء جدد'],challenges:()=>[CH.length,'تحديات، ولكل تحدٍ حل'],numbers:()=>[MONTHS.length,'أشهر، من يونيو إلى ديسمبر']};
const dv=id=>({id:id+'-cover',c:SEC.indexOf(id),n:1,t:5,k:'div',s:id,name:CHAP[SEC.indexOf(id)]});
const sp=(s,c)=>{const [name,n,t,det]=STATS[s];return{id:'stats-'+s,c,n,t,k:'stat',s,name,det}};
const PT={yalla:50,rawabet:60,yearend:50,reg:55,templates:60,nasooh:45,majestic:45,effleure:50};
const PAGES=[{id:'cover',c:0,n:1,t:15,k:'cover',name:'الغلاف'},{id:'highlights',c:1,n:1,t:20,k:'high',name:CHAP[1]},
 dv('team'),{id:'team',c:2,n:7,t:80,k:'team',name:'هيكلية الشركة'},
 dv('creative'),sp('designs',3),{id:'accounts',c:3,n:DET.acc.g.length,t:65,k:'acc',name:'الحسابات'},
 dv('production'),sp('videos',4),{id:'films',c:4,n:1,t:25,k:'films',name:'أفلام من أعمال السنة'},
 dv('marketing'),sp('marketing',5),
 dv('projects'),...PROJECTS.map((p,i)=>({id:p.id,c:6,n:p.steps.length,t:PT[p.id],k:'proj',d:p,i,name:p.name,det:p.det})),
 dv('activations'),{id:'activations',c:7,n:3,t:55,k:'act',name:'التفعيلات الخارجية'},
 dv('sales'),sp('leads',8),
 dv('challenges'),...CH.flatMap((c,i)=>[0,1].map(a=>({id:c.id+(a?'-done':''),c:9,n:1,t:i<2?33:32,k:'ch',d:c,i,done:a,name:a?c.a:c.q,pair:c.id}))),
 dv('numbers'),...MONTHS.map((m,i)=>({id:m.id,c:10,n:1,t:18,k:'month',d:m,i,name:m.name,det:m.det})),
 {id:'closing',c:10,n:1,t:29,k:'end',name:'حصيلة السنة',det:['end','sum','map']}];
const PI=Object.fromEntries(PAGES.map((p,i)=>[p.id,i])),DP={};
PAGES.forEach(p=>(p.det||[]).forEach(d=>DP[d]??=p.id));
let at=-1,st=0,wide=!MB.matches;

/* الغلاف */
const vCover=()=>`<section class="pg cover" id="p-cover"><h1><span>أثر</span> <span>سكوب</span> <span>ميديا</span> <span>2026</span></h1><div class="tx"><p>كرييتف، وإنتاج مرئي، وتسويق، ومبيعات. سبعة أشهر بالأعداد والصور.</p><button class="btn p" data-next>ابدأ العرض</button></div></section>`;

const vDiv=P=>{const [n,l,f,a]=DV[P.s]();return`<section class="pg dv" id="p-${P.id}" data-s="${P.s}"><div class="dvt"><h1>${P.name}</h1><p class="en">${EN[P.c]}</p>${DEP.slice(0,3).includes(P.s)?`<p class="own">${HEAD(P.s)}</p>`:''}<p class="big"><span class="num"><bdi>${n}</bdi></span></p><p class="bl">${l}</p></div><div class="dvi${f?f[0]=='e'?' cut':'':' glow'}">${f?im(f,a,f=='e-nc1'?{z:'oct5'}:{}):''}</div></section>`};

/* الفريق: عمود لكل قسم، ومكان الجميع محجوز من أول خطوة */
const DEP=['creative','production','marketing','sales'];
const tWho=(t,s,tag='li')=>`<${tag} class="who${s&&t[4]==s?' new':''}${t[4]>s?' off':''}"><b>${t[1]}</b><small>${[t[2],t[3]].filter(Boolean).join('، ')}</small></${tag}>`;
const tCol=(d,s)=>{const h=TEAM.find(t=>t[5]=='head'&&t[6]==d)||NATHIR;return`<div class="col"><div class="hd"><b>${h[1]}</b><small>${h[2]}</small></div><ul>${TEAM.filter(t=>t[5]!='head'&&t[6]==d).map(t=>tWho(t,s)).join('')}</ul></div>`};
const tOrg=s=>{const L=TEAM.find(t=>t[5]=='sup');return`<div class="org"><div class="lead"><div class="hd"><b>${L[1]}</b><small>${L[2]}</small></div>${TEAM.filter(t=>t[5]=='aide').map(t=>tWho(t,s,'div')).join('')}</div><div class="cols">${DEP.map(d=>tCol(d,s)).join('')}</div></div>`};
const vTeam=s=>`<section class="pg team${mv?' fw':''}" id="p-team"><h2 class="vh">من يقود العمل، ومن انضم</h2><div class="rt"><h1>${MONTHS[s].name}</h1><p class="big"><span class="num" id="tn">${TCOUNT[s]}</span>${s?`<bdi class="plus">+${TCOUNT[s]-TCOUNT[s-1]}</bdi>`:''}</p><p class="bl">فريق العمل</p></div>${tOrg(s)}</section>`;
const vTeamM=()=>`<section class="pg team" id="p-team"><h2 class="vh">من يقود العمل، ومن انضم</h2><div class="rt"><p class="big"><span class="num">${TCOUNT.at(-1)}</span></p><p class="bl">فريق العمل</p><ol class="gr">${MONTHS.map((m,s)=>`<li><b>${TCOUNT[s]}</b><small>${m.name}</small></li>`).join('')}</ol></div>${tOrg(6).replaceAll(' new"','"')}</section>`;
/* العدّ من مجموع الخطوة السابقة إلى الحالية، صعودًا أو نزولًا */
const tCount=(a,b)=>{const e=$('#tn');if(!e||a==b||RM.matches)return;const t0=performance.now(),D=Math.min(700,240+Math.abs(b-a)*150);e.textContent=a;const f=t=>{if(!e.isConnected)return;const k=Math.max(0,Math.min(1,(t-t0)/D));e.textContent=Math.round(a+(b-a)*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(()=>e.textContent=b,D+80)};

/* المشاريع */
/* وسم نوع العمل، بصياغة موجودة في بيانات المشروع */
const TAG={yalla:'هوية',rawabet:'فيلم، وتفعيل',yearend:'منشورات',reg:'فيلم عمودي',templates:'قوالب',nasooh:'دليل اتجاه بصري',majestic:'دليل هوية',effleure:'اسم، وشعار، وتطبيقات'};
const PHOTO=new Set(['rb-street','oct5','x-nc2','x-nf','x-np','ey-sc']),med=s=>s[0]=='film'||s[0]=='one'&&PHOTO.has(s[3][0][0]);
const tagOf=(p,s)=>(p.steps[s]?.[4]||{}).tag||TAG[p.id];
const vHead=(p,i,s)=>`<div class="hdr"><h2>${p.name}</h2><span class="tgo">${tagOf(p,s)}</span></div><p class="vh">المشروع ${i+1} من ${PROJECTS.length}</p>`;
const vCards=p=>`<div class="cds" style="grid-template-columns:${p.out?'1fr 1.6fr':'1fr'}"><div class="cd"><b>الجهة العميل</b><div><span class="c">${p.who}</span></div></div>${p.out?`<div class="cd"><b>المخرجات</b><div>${p.out}</div></div>`:''}</div>`;
const vLink=p=>p.act!=null?`<button class="btn" data-go="activations" data-st="${p.act}">شاهد التفعيل</button>`:p.link?`<a class="btn" href="${p.link[0]}" target="_blank" rel="noopener">${p.link[1]}</a>`:'';
const vScene=k=>{const s=SCENES[k];return`<div class="scn ${s.cls||''}" data-sr="${s.r}" style="aspect-ratio:${s.r}">${s.it.map(([f,x,b,w,z,c,l])=>im(f,c,{z,s:`left:${x}%;bottom:${b}%;width:${w}%;z-index:${l}`})).join('')}</div>`};
const vLine=o=>`<ol class="tln">${o.line.map(([t,h,f,n,q])=>`<li><div class="up">${n?`<div class="pgs" aria-hidden="true">${'<i></i>'.repeat(n)}</div><p class="num">${n}<small>صفحة</small></p>`:''}</div><div class="dn2"><span class="dt">${t}</span><h3>${h}</h3>${f?`<p>${f}</p>`:''}${q?`<p>${q}</p>`:''}</div></li>`).join('')}</ol>`;
/* مقطعان جنبًا إلى جنب، ولكل مقطع تشغيله وصوته */
const vClips=a=>`<div class="clips">${a.map(([k,c])=>`<div class="clip" data-r="${ratio(k)}" data-n="1200"><video src="vid/${k}.mp4" poster="${src(k)}" muted loop playsinline preload="${wide?'auto':'none'}" aria-label="${c}"></video><div class="ctr"><button data-cp aria-label="تشغيل: ${c}">تشغيل</button><button data-cm aria-label="تشغيل الصوت: ${c}">تشغيل الصوت</button></div></div>`).join('')}</div>`;
const clipUI=v=>{const p=v.parentElement.querySelector('[data-cp]'),m=v.parentElement.querySelector('[data-cm]'),c=v.getAttribute('aria-label');p.textContent=v.paused?'تشغيل':'إيقاف';p.setAttribute('aria-label',p.textContent+': '+c);m.textContent=v.muted?'تشغيل الصوت':'كتم الصوت';m.setAttribute('aria-label',m.textContent+': '+c)};
const clipPlay=v=>{document.querySelectorAll('.clip video').forEach(x=>{if(x!=v){x.pause();x.muted=true}});v.play().catch(()=>{})};
const vStage=s=>{const [t,,,a,o={}]=s,I=(x,q)=>im(x[0],x[1],{max:MAXW[x[0]],...q});
 if(t=='film')return`<div class="film"><div class="mn">${im(a[0][0],a[0][1],{v:1,np:1})}</div><button class="stop" data-stop${RM.matches?' data-off':''}>${RM.matches?'تشغيل':'إيقاف'}</button></div>`;
 if(t=='clips')return vClips(a);
 if(t=='tri')return`<div class="fx">${a.map(x=>I(x)).join('')}</div>`;
 if(t=='panels')return`<div class="pan">${range(4).map(i=>`<div class="fx">${a.slice(i*3,i*3+3).map(x=>I(x)).join('')}</div>`).join('')}</div>`;
 if(t=='scene')return vScene(o.scene);if(t=='line')return vLine(o);
 return`<div class="fx g16">${a.map(x=>I(x)).join('')}</div>`};
const vSt=vStage;
const capOf=s=>{const o=s[4]||{};if(o.cap)return o.cap;const c=[...new Set(s[3].map(x=>x[1]))];if(s[0]=='film'||c.length<2)return c[0];const m=c[0].match(/^[^:]+: /)?.[0]||'';return m&&c.every(x=>x.startsWith(m))?m+c.map(x=>x.slice(m.length)).join(' · '):c.join(' · ')};
const vThumbs=(p,s)=>`<div class="th">${p.steps.map((x,i)=>`<button data-s="${i}" class="${i==s?'c':''}" aria-label="${capOf(x)}"${i==s?' aria-current="step"':''}>${x[0]=='line'?'<span class="tt" style="display:flex;align-items:center">'+'<i></i>'.repeat(6)+'</span>':x[3].filter((a,j)=>x[0]!='scene'||a).map(a=>`<img src="${src(a[0])}" data-r="${ratio(a[0])}" alt="">`).join('')}</button>`).join('')}</div>`;
const vSay=s=>`<h3>${s[1]}</h3>${s[2]?`<p>${s[2]}</p>`:''}${s[0]=='film'&&wide?`<div class="sts" style="max-width:calc(${s[3].slice(1).reduce((a,x)=>a+ratio(x[0]),0).toFixed(3)}*var(--sh))">${s[3].slice(1).map(x=>im(x[0],x[1],{s:`flex:${ratio(x[0])} 1 0`})).join('')}</div>`:''}`;
const vProj=(P,s)=>{const p=P.d;return`<section class="pg pj${p.id=='templates'?' wd':''}${p.steps[s][0]=='line'?' tlp':''}" id="p-${p.id}"><div class="cl"><div>${vHead(p,P.i,s)}</div><div class="say">${vSay(p.steps[s])}</div><div class="ft">${vLink(p)}${vCards(p)}</div></div><div class="stg${med(p.steps[s])?' med':''}${/clips|line/.test(p.steps[s][0])?' full':''}"><div class="st">${vSt(p.steps[s])}</div><p class="cap"><span>${capOf(p.steps[s])}</span><span>${s+1} من ${p.steps.length}</span></p>${vThumbs(p,s)}</div></section>`};
const vProjM=P=>{const p=P.d;let last='';return`<section class="pg pj" id="p-${p.id}"><div class="cl">${vHead(p,P.i)}<div class="ft">${vCards(p)}${vLink(p)}</div></div>${p.steps.map(s=>{const hd=s[1]==last?'':`<h3>${s[1]}</h3>${s[2]?`<p>${s[2]}</p>`:''}`;last=s[1];const a=s[3],t=s[0];
 const b=t=='scene'?vScene(s[4].scene):t=='line'?vLine(s[4]):t=='film'?rows([[...a[0],1]],1)+rows(a.slice(1),3):t=='tri'?rows(a,3,{z:1}):t=='panels'?range(4).map(i=>rows(a.slice(i*3,i*3+3),3,{z:1})).join(''):t=='clips'?vClips(a):t=='pair'||a.length==1?rows(a,1):rows(a,2);
 return`<div class="ms">${hd}${b}${t=='line'?'':`<p class="cp">${capOf(s)}</p>`}</div>`}).join('')}${vLinks(p)}</section>`};
const vLinks=p=>(p.go||[]).length+(p.det||[]).length?`<div class="lk">${(p.go||[]).map(g=>`<button data-go="${g}"><small>مشروع</small>${PAGES[PI[g]].name}</button>`).join('')}${(p.det||[]).map(d=>`<button data-det="${d}">${detName(d)}</button>`).join('')}</div>`:'';
const detName=d=>({sales:'المبيعات',videos:'الإنتاج المرئي',designs:'التصاميم',marketing:'التسويق'})[d]||DET[d].t;

/* التفعيلات الخارجية */
const ACT=['active','rawabet-live','active-live'],actP=k=>DET[k].p.replace(' اضغط أي قطعة لتكبيرها.','');
const aHead=k=>`<div class="hdr"><h2>${DET[k].w}</h2><span class="tgo">تفعيل خارجي</span></div>`,aCard=k=>`<div class="cds c1"><div class="cd"><b>المخرجات</b><div>${DET[k].o}</div></div></div>`;
const vAct=s=>{const k=ACT[s];return`<section class="pg pj av" id="p-activations"><div class="cl">${aHead(k)}<div class="say"><p>${actP(k)}</p></div><div class="ft">${aCard(k)}</div></div><div class="stg"><div class="st">${vScene(DET[k].s)}</div></div></section>`};
const vActM=()=>`<section class="pg pj av" id="p-activations">${ACT.map((k,i)=>`<div class="ms" id="av-${i}"><div class="cl">${aHead(k)}<p>${actP(k)}</p></div>${vScene(DET[k].s)}${aCard(k)}</div>`).join('')}</section>`;
const goAct=n=>{show(PI.activations,n);if(!wide)$('av-'+n)?.scrollIntoView()};

/* الأشهر */
const vYear=i=>`<div class="yr">${MONTHS.map((m,j)=>`<button data-go="${m.id}" class="${i==j?'c':''}" aria-label="${m.name}: ${m.v} عملًا مرئيًا"><div class="co">${'<i></i>'.repeat(CONTRACTS.filter(c=>c[2]==m.id).length)}</div><div class="un">${'<i></i>'.repeat(m.v)}</div><span>${m.name} <span style="margin:0;display:inline">${m.v}</span></span></button>`).join('')}</div>`;
const ims=(l,z)=>`<div class="box"><div class="fx" data-w="${z||1}">${l.map(k=>im(k,CAP[k])).join('')}</div></div>`;
let studio=true;
const vHigh=m=>{const id=m.id,tt=d=>`<div class="tt"><p class="hero"><bdi>${d.big[0]}</bdi></p><p>${d.big[1]}</p></div>`,pt=(l,c)=>`<ul class="pts ${c||''}">${l.map(x=>`<li>${x}</li>`).join('')}</ul>`;if(id=='june')return ims(['ju-b1','ju-p1']);if(id=='july')return ims(['jul3']);
 if(id=='august'){const k=studio?'ev-studio':'aug1';return ims([k])+`<p class="nt">${NT}</p>`}
 if(id=='september')return tt(DET.national)+ims(['sep2','sep4','sep6']);
 if(id=='october')return pt(DET.company.l[0][1],'x2');
 if(id=='november')return`<ol class="jr">${STATIONS.map(x=>`<li>${x[0]}<small>${x[1]}</small></li>`).join('')}</ol>`;
 return tt(DET.forum)+`<div style="flex:1"><h3 style="color:var(--mute)">${DET.forum.l[0][0]}</h3>${pt(DET.forum.l[0][1])}</div>`};
/* قطع بعدد الرقم: يُحسب مقاسها في fit لتملأ مكانها، ولكل نوع شكله */
const SH={cn:1,tk:.24,la:1.6,po:.8,a4:.707,ph:.5,ci:1,sk:.62};
const pz=(n,k)=>`<div class="pz ${k}" data-n="${n}" data-k="${k}" aria-hidden="true"><div>${'<i></i>'.repeat(n)}</div></div>`;
const kind=(u,n)=>n>40&&/^تصميم/.test(u)?'tk':/^تصميم|^منشور/.test(u)?'po':/^(فيلم|أفلام|فيديو)/.test(u)?'la':/^(مطبوعات|قوالب|بروفايل)/.test(u)?'a4':/^شاشات/.test(u)?'ph':/^(وجوه|حالات|علام|هوية|فرصة)/.test(u)?'ci':'sk';
/* رقم التصاميم أول الأعداد في كل شهر له رقم */
const isD=r=>/^تصميم/.test(r[1]);
const vMonthB=P=>{const m=P.d,ct=CONTRACTS.filter(c=>c[2]==m.id),ds=m.rows.filter(isD),rs=m.rows.filter(r=>!isD(r)),N=r=>+String(r[0]).replace('+',''),fr=x=>`minmax(0,${x}fr)`,cols=[...ds.map(r=>fr(N(r)>150?2.5:1.7)),...ct.map(c=>fr(c[3]>3e4?1.6:1.25)),...rs.map(r=>fr(N(r)>11?1.2:1))].join(' ');
 const li=r=>`<li>${pz(N(r),kind(r[1],N(r)))}<p class="pn"><bdi>${r[0]}</bdi> <span>${r[1]}</span></p><small>${r[2]}</small></li>`,lc=c=>`<li class="ct">${pz(1,'cn')}<p class="pn"><bdi>1</bdi> <span>عقد</span></p><small><b>${c[0]}</b> ${c[1]}</small></li>`;
 return`<div class="m1"><h1>${m.name}</h1><h3>${m.th}</h3></div><ul class="m2"${wide&&m.id!='august'?` style="grid-template-columns:${cols}"`:''}>${ds.map(li).join('')}${ct.map(lc).join('')}${rs.map(li).join('')}</ul><div class="m3"><div class="side">${vLinks(m)}${m.nt&&m.id!='august'?`<p class="nt">${NT}</p>`:''}</div><div class="hl">${vHigh(m)}</div></div>`};
const vMonth=P=>`<section class="pg mo" id="p-${P.id}" data-m="${P.id}">${vYear(P.i)}<div class="mb">${vMonthB(P)}</div></section>`;

/* التحديات */
const wk=`<div class="wk" aria-hidden="true">${WEEKS.map(w=>`<i class="${w[2]?'e':w[1]==203?'t':''}" style="height:${w[1]/2.03}%"></i>`).join('')}</div>`;
const vEv=(c,m)=>c.ev=='stations'?`<ol>${STATIONS.map(s=>`<li>${s[0]}<small>${s[1]}</small></li>`).join('')}</ol>`:c.ev=='films'?(m?rows(['f9','f10','f11'].map(k=>[k,CAP[k],1]),1):`<div class="fx g16">${['f9','f10','f11'].map(k=>im(k,CAP[k],{v:1})).join('')}</div>`)+`<h3>${c.et}</h3>`:c.ev=='num'?`<p class="hero">13</p><h3>${c.et}</h3>`:`${wk}<h3>${c.et}<br><span class="o">${c.out}</span></h3>`;
const vCh=(P,m)=>{const c=P.d,d=P.done&&!m;return`<section class="pg ch${d?' done':''}" id="p-${c.id}"><p class="dep"><i></i><span class="lbx" style="font:400 var(--t-h3)/1.25 var(--zain)">${c.dep}</span>${c.ext?`<small>${c.ext}</small>`:''}</p><p class="tag"${d?'':' hidden'}>${c.tag}</p>
<div class="ttl">${vTtl(c,d)}</div>${m?`<button class="btn mbo" data-solve style="margin-top:24px">كيف حُل</button><ol class="slm">${c.pts.map((p,i)=>`<li style="--i:${i}"><div class="bx"><i></i></div><p>${p}</p></li>`).join('')}</ol>`:`<div class="sl" aria-hidden="true">${range(3).map(i=>`<div style="--i:${i}"><i></i></div>`).join('')}</div><ol class="ps"${d?'':' aria-hidden="true"'}>${c.pts.map((p,i)=>`<li style="--i:${i}">${p}</li>`).join('')}</ol>`}<div class="evd"><div class="bd"${d||m?'':' inert'}>${vEv(c,m)}</div><hr></div></section>`};
const vTtl=(c,d)=>d?`<p class="q0">${c.q}</p><h1>${c.a}</h1>`:`<h1>${c.q}</h1><p>${c.s}</p>`;

/* الإحصائيات */
const mName=id=>MONTHS.find(m=>m.id==id).name;
const tbl=(cap,hd,rs)=>`<div class="vh"><table><caption>${cap}</caption><tr>${hd.map(x=>`<th>${x}</th>`).join('')}</tr>${rs.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
const other=sum(CLIENTS.slice(5,12).map(c=>c[1])),capB=(n,...k)=>k.map(q=>CAV[n].split('. ')[q].replace(/\.$/,'')+'.').join(' ');
const cLeads=()=>`<ul class="ld">${PIPE.map(([n,k,c])=>`<li><b>${k}</b><span>${n}</span><div class="d ${{a:'a',b:'b',c:'c1',d:'d1'}[c]}" aria-hidden="true">${'<i></i>'.repeat(k)}</div></li>`).join('')}</ul>`;
const cMonths=()=>`<div class="vb" aria-hidden="true">${MONTHS.map((x,i)=>`<div class="${i>3?'t':''}"><b>${x.v}</b><u style="--v:${x.v/20}">${'<i></i>'.repeat(x.v)}</u><span>${x.name}</span></div>`).join('')}</div>${tbl('الأعمال المرئية بالشهر',['الشهر','العدد'],MONTHS.map(x=>[x.name,x.v]))}`;
const cClients=()=>`<ul class="hb">${[...CLIENTS.slice(0,5),['جهات أخرى',other],CLIENTS[12]].map((c,i)=>`<li class="${i<3?'t':c[2]?'e':''}"><span>${c[0]}</span><i style="--v:${c[1]/19}"></i><b>${c[1]}</b></li>`).join('')}</ul>`;
const cWeeks=m=>(m?`<ul class="hb wkm">${WEEKS.map(w=>`<li class="${w[2]?'e':w[1]==203?'t':''}"><span>${w[0]}</span><i style="--v:${w[1]/203}"></i><b>${w[1]}</b></li>`).join('')}</ul>`
 :`<div class="wb" aria-hidden="true">${WEEKS.map(w=>`<div class="${w[2]?'e':w[1]==203?'t':''}">${w[2]?'<small>تقديري</small>':w[1]==203?'<small>الذروة</small>':''}<b>${w[1]}</b><i style="--v:${w[1]/203}"></i></div>`).join('')}${WEEKS.map(w=>`<u>${w[0].replace(/ \S+$/,'')}</u>`).join('')}${['أكتوبر','نوفمبر','ديسمبر'].map(x=>`<em>${x}</em>`).join('')}</div>`)+tbl('التصاميم بالأسبوع',['الفترة','العدد','الحالة'],WEEKS.map(w=>[w[0],w[1],w[2]?'تقديري':'من التقارير']));
const cMarket=()=>`<ul class="mf">${MARKET.slice(1).map(x=>`<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul>`;
/* لكل إحصائية: [الرقم، وصفه، السطر، التحفظ، الرسم] */
const SV={designs:(s,m)=>[TOTAL.designs,'تصميمًا','ذروتها 203 في فترة واحدة',capB('designs',0,2),cWeeks(m)],
 videos:(s,m)=>[73,'عملًا مرئيًا',s?'ثلاث جهات أخذت 41 عملًا من 73':'50 من 73 عملًا مرئيًا خرجت في آخر ثلاثة أشهر',s||m?CAV.unattr:'يونيو إلى ديسمبر.',m?cMonths()+cClients():s?cClients():cMonths()],
 marketing:()=>[305,'منشورات','في ستة أشهر',CAV.marketing,cMarket()],
 leads:()=>[32,'جهة استُهدفت','','',cLeads()]};
const vStat=(P,s,m)=>{const [n,l,t,c,g]=SV[P.s](s,m);return`<section class="pg sv${P.s=='leads'?'':' sm'}" id="p-${P.id}"><div class="svt"><h1>${P.name}</h1><p class="big"><span class="num"><bdi>${n}</bdi></span></p><p class="bl">${l}</p>${t?`<p class="stl">${t}</p>`:''}${c?`<p class="cvt">${c}</p>`:''}</div><div class="svc dr s-${P.s}">${g}</div></section>`};

/* أبرز الإنجازات: كل رقم يفتح قسمه */
const vHigh6=()=>`<section class="pg h6" id="p-highlights"><h1>${CHAP[1]}</h1><ul>${[['creative',TOTAL.designs,'تصميمًا في الربع الأخير'],['production',VT,'عملًا مرئيًا'],['marketing',MK(/^منشور/),'منشورات في ستة أشهر'],['activations',MK(/^تفعيل/),'تفعيلًا خارجيًا'],['sales',TOTAL.contracts,'عقود مع عملاء جدد'],['team',TCOUNT.at(-1),'فريق العمل']].map(([g,n,t])=>`<li><button data-go="${g}-cover"><b><bdi>${n}</bdi></b><span>${t}</span></button></li>`).join('')}</ul></section>`;

/* الحسابات: تبويب لكل حساب، ومنشوراته كما هي في الشبكة */
const AC=DET.acc.g,acN=a=>a[2].replace(/ <bdi>.*/,''),acH=a=>(a[2].match(/<bdi>(.*?)<\/bdi>/)||[])[1]||'';
const acHd=a=>`<div class="ach"><h2>${acN(a)}</h2>${acH(a)?`<bdi>${acH(a)}</bdi>`:''}<p>${a[3]}</p></div>`;
const vAcc=s=>`<section class="pg ac" id="p-accounts"><div class="acl"><h1>الحسابات</h1><p>${DET.acc.t}</p><div class="act" role="group" aria-label="الحسابات">${AC.map((a,i)=>`<button data-s="${i}" aria-pressed="${i==s}">${acN(a)}</button>`).join('')}</div></div><div class="acm">${acHd(AC[s])}<div class="acg" data-per="${AC[s][0]}">${AC[s][1].map(x=>im(x[0],x[1])).join('')}</div></div></section>`;
const vAccM=()=>`<section class="pg ac" id="p-accounts"><h1>الحسابات</h1><p>${DET.acc.t}</p>${AC.map((a,i)=>`<div class="ms" id="ac-${i}">${acHd(a)}<div class="acg">${a[1].map(x=>im(x[0],x[1],{lazy:1})).join('')}</div></div>`).join('')}</section>`;
/* الأفلام: شريطان، العرضي والعمودي معًا */
const FL=DET.production.g.map(g=>g[1]);
const vFilms=m=>`<section class="pg fms" id="p-films"><div class="fmh"><h1>أفلام من أعمال السنة</h1><p>${DET.production.p}</p></div>${m?rows(FL[0],1)+rows(FL[1],3):`<div class="fmb">${[0,3].map(i=>`<div class="fx">${[...FL[0].slice(i,i+3),...FL[1].slice(i,i+3)].map(x=>im(x[0],x[1],{v:1}).replace('<button','<button data-tip="'+x[1]+'"')).join('')}</div>`).join('')}</div>`}</section>`;
/* الختام: السنة في رسم واحد، صف لكل نوع وعمود لكل شهر */
const DM=MONTHS.map(m=>/^(oct|nov|dec)/.test(m.id)?m.rows.find(isD)[0]:0);
const vEnd=()=>`<section class="pg yend" id="p-closing"><h1>حصيلة السنة</h1><div class="yg"><p class="yl" style="--r:1;--c:1"><b><bdi>${TOTAL.designs}</bdi></b>تصميمًا</p><p class="ynt nt" style="--r:1">الحصر الأسبوعي للتصاميم بدأ في أكتوبر</p>${DM.map((n,i)=>n?`<div class="yc" style="--r:1;--c:${i+2}">${pz(+String(n).replace('+',''),'tk')}<b><bdi>${n}</bdi></b></div>`:'').join('')}
<p class="yl" style="--r:2;--c:1"><b>${VT}</b>عملًا مرئيًا</p>${MONTHS.map((m,i)=>`<div class="yc" style="--r:2;--c:${i+2}"><b>${m.v}</b><div class="yv" style="--v:${m.v/20}" aria-hidden="true">${'<i></i>'.repeat(m.v)}</div></div>`).join('')}
<p class="yl i" style="--r:3;--c:1"><b>${CONTRACTS.length}</b>عقود</p>${MONTHS.map((m,i)=>{const k=CONTRACTS.filter(c=>c[2]==m.id).length;return`<div class="yc yk" style="--r:3;--c:${i+2}" aria-label="${m.name}: ${k}">${'<i></i>'.repeat(k)}</div>`}).join('')}
${MONTHS.map((m,i)=>`<button class="ym" data-go="${m.id}" style="--r:4;--c:${i+2}">${m.name}</button>`).join('')}</div><button class="end" data-det="end">وثّقنا حجم العمل، وفي 2027 نقيس عائده</button></section>`;

/* الملاءمة: تُحسب المقاسات من نسب الملفات ولا تتجاوز عرضها الأصلي */
const size=(b,h)=>{b.style.width=h*b.dataset.r+'px';b.style.height=h+'px'};
const fitRow=(e,W,Ht,g)=>{const b=[...e.children],h=Math.max(20,Math.min(Ht,...b.map(x=>+x.dataset.n),(W-g*(b.length-1)-.5)/sum(b.map(x=>+x.dataset.r))));b.forEach(x=>size(x,h));return h};
/* الوسم عند نهاية آخر سطر من العنوان */
const tagAt=C=>{const h=C.querySelector('h2'),t=C.querySelector('.tgo'),g=document.createRange();g.selectNodeContents(h);const q=[...g.getClientRects()].at(-1),R=h.getBoundingClientRect().right;t.style.marginRight=Math.max(0,Math.min(R-q.left-t.offsetWidth*.72,C.clientWidth-t.offsetWidth-4))+'px'};
const fitP=()=>main.querySelectorAll('.pz').forEach(e=>{const d=e.firstElementChild,n=+e.dataset.n,k=e.dataset.k,r=SH[k],W=e.clientWidth-(k=='tk'||k=='sk'?7:1),Ht=e.clientHeight,G=h=>k=='tk'?Math.max(1.6,h*.2):Math.max(3,h*.16);let h=Math.min(Ht,k=='tk'?26:Ht*(n<4?.72:.6),W/r);
 for(;h>4;h-=.25){const g=G(h),c=Math.floor((W+g)/(h*r+g));if(c>0&&(n>5||c>=n||!wide)&&Math.ceil(n/c)*(h+g)-g<=Ht)break}d.style.cssText=`--h:${h}px;--w:${h*r}px;--g:${G(h)}px`});
const fitA=()=>{const e=main.querySelector('.acm .acg');if(!e||!wide)return;const b=[...e.children],per=+e.dataset.per,R=Math.ceil(b.length/per),g=6,r=+b[0].dataset.r,h=Math.min((e.clientHeight-g*(R-1))/R,(e.clientWidth-g*(per-1)-.5)/per/r);b.forEach(x=>size(x,h));e.firstElementChild&&(e.style.setProperty('--gw',(h*r+g)*per-g+1+'px'))};
const fit=()=>{fitP();if(!wide){main.querySelectorAll('.pj .cl').forEach(tagAt);return}const s=main.querySelector('.st');
 if(s){const W=s.clientWidth,Ht=s.clientHeight-parseFloat(getComputedStyle(s).paddingTop)*2,e=s.lastElementChild,c=e.classList;
  if(c.contains('clips'))fitRow(e,W,Ht,16);else if(c.contains('film'))fitRow(e.firstElementChild,W,Ht,0);else if(c.contains('fx')){const b=[...e.children];if(s.closest('.wd')&&b.every(x=>x.dataset.r>1.2)){const h=Math.min((Ht-16*(b.length-1))/b.length,...b.map(x=>W/x.dataset.r)),h2=(W-16*(b.length-1))/sum(b.map(x=>+x.dataset.r));if(h2>h)fitRow(e,W,Ht,16);else{e.style.flexDirection='column';b.forEach(x=>size(x,h))}}else fitRow(e,W,Ht,c.contains('g16')?16:0)}
  else if(c.contains('pan'))e.querySelectorAll('.fx').forEach(f=>fitRow(f,(W-16)/2,(Ht-16)/2,0));
  else if(c.contains('scn')){const r=+e.dataset.sr,w=Math.min(W,Ht*r);e.style.width=w+'px';e.style.height=w/r+'px'}
  if(main.querySelector('.th')){const t=main.querySelector('.th'),is=[...t.querySelectorAll('img')],tx=[...t.querySelectorAll('.tt')],TH=t.clientHeight-6,w=t.clientWidth-8*(t.children.length-1)-sum(tx.map(x=>x.offsetWidth)),h=Math.min(TH,w/sum(is.map(x=>+x.dataset.r))-.05);is.forEach(x=>{x.style.height=h+'px';x.style.width=h*x.dataset.r+'px'});tx.forEach(x=>x.style.height=h+'px')}}
 fitA();main.querySelectorAll('.fmb').forEach(b=>{const f=[...b.children],H2=(b.clientHeight-16)/2;f.forEach(x=>fitRow(x,b.clientWidth,H2,16))});
 main.querySelectorAll('.hl .box,.side .box').forEach(b=>fitRow(b.firstElementChild,b.clientWidth,b.clientHeight,16));
 const e=main.querySelector('.evd .fx');if(e){e.querySelectorAll('.im').forEach(x=>x.style.width=x.style.height='0');fitRow(e,e.clientWidth,Math.min(e.clientHeight,150),16)}
 const T=main.querySelector('.ttl');if(T){const h=T.querySelector('h1');h.style.fontSize='';let f=parseFloat(getComputedStyle(h).fontSize);while((T.scrollHeight>T.clientHeight+1||h.scrollWidth>h.clientWidth+1)&&f>32)h.style.fontSize=(f-=2)+'px'}
 const C=main.querySelector('.pj .cl');if(C){const h=C.querySelector('h2'),o=C.querySelector('.out');h.style.fontSize='';let f=parseFloat(getComputedStyle(h).fontSize);while((C.scrollHeight>C.clientHeight+1||h.scrollWidth>h.clientWidth+1)&&f>26)h.style.fontSize=(f-=2)+'px';tagAt(C)}
 const P=main.querySelector('.sv .num');if(P){P.style.fontSize='';let f=parseFloat(getComputedStyle(P).fontSize);while(P.scrollWidth>P.parentElement.clientWidth&&f>48)P.style.fontSize=(f-=2)+'px'}};

/* الفيديو: صامت في خطوته فقط */
const vid=()=>{main.querySelectorAll('.clip video').forEach((v,i)=>{v.muted=true;['play','pause','volumechange'].forEach(e=>v.addEventListener(e,()=>clipUI(v)));if(wide&&!i&&!RM.matches)clipPlay(v)});const m=main.querySelector('.film .mn');if(!m)return;const b=m.querySelector('.im'),v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.preload=RM.matches?'metadata':'auto';v.src=`vid/${b.dataset.v}.mp4`;v.hidden=true;v.onplaying=()=>v.hidden=false;b.append(v);if(!RM.matches)v.play().catch(()=>{})};

/* العرض */
let dir=1,mv=false,mvT,tp=null;
const view=(P,s)=>P.k=='cover'?vCover():P.k=='div'?vDiv(P):P.k=='team'?vTeam(s):P.k=='proj'?vProj(P,s):P.k=='month'?vMonth(P):P.k=='ch'?vCh(P):P.k=='act'?vAct(s):P.k=='high'?vHigh6():P.k=='acc'?vAcc(s):P.k=='films'?vFilms():P.k=='end'?vEnd():vStat(P,s);
const draw=(o,os)=>{clipStop();const P=PAGES[at],O=PAGES[o],pg=main.firstElementChild;
 if(P==O&&P.k=='proj'){const p=P.d,s=p.steps[st];main.querySelector('.stg').classList.toggle('bk',dir<0);const say=main.querySelector('.say'),h=vSay(s);H(say,h);main.querySelector('.stg').classList.toggle('med',med(s));main.querySelector('.stg').classList.toggle('full',/clips|line/.test(s[0]));main.firstElementChild.classList.toggle('tlp',s[0]=='line');main.querySelector('.tgo').textContent=tagOf(p,st);H(main.querySelector('.st'),vSt(s));H(main.querySelector('.cap'),`<span>${capOf(s)}</span><span>${st+1} من ${p.steps.length}</span>`);main.querySelectorAll('.th button').forEach((b,i)=>{b.classList.toggle('c',i==st);i==st?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')});vid()}
 else if(O&&P.k=='month'&&O.k=='month'){pg.id='p-'+P.id;pg.dataset.m=P.id;pg.querySelectorAll('.yr button').forEach((b,i)=>b.classList.toggle('c',i==P.i));const b=pg.querySelector('.mb'),n=b.cloneNode(false);H(n,vMonthB(P));b.replaceWith(n)}
 else if(O&&P.k=='ch'&&O.pair==P.pair){const d=!!P.done;pg.classList.remove('nw');pg.classList.add('go');pg.classList.toggle('done',d);const t=pg.querySelector('.ttl');H(t,vTtl(P.d,d));pg.querySelector('.tag').hidden=!d;pg.querySelector('.evd .bd').inert=!d;const q=pg.querySelector('.ps');d?q.removeAttribute('aria-hidden'):q.setAttribute('aria-hidden','true')}
 else{mv=P==O&&dir>0;H(main,view(P,st));if(P.k=='team'&&P==O&&tp!=null)tCount(TCOUNT[tp],TCOUNT[st]);tp=P.k=='team'?st:null;if(mv){clearTimeout(mvT);mvT=setTimeout(()=>main.querySelector('.fw')?.classList.remove('fw'),900)}mv=false;if(P.k=='ch')main.firstElementChild.classList.add('nw');vid()}
 fit()};
const ticks=()=>{const P=PAGES[at];$('chap').textContent=(P.k=='ch'?EN[0]:EN[P.c])+' . 2026';
 document.body.dataset.k=P.k;if(!wide)return;bar.querySelectorAll('.ticks button').forEach((b,i)=>{b.className=i==at?'cur':i>at?'aft':'';i==at?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
 $('pv').disabled=!at&&!st;$('nx').disabled=at==PAGES.length-1&&st==P.n-1;$('dt').hidden=!(P.det||[]).length;
 live.textContent=`${P.name}${P.n>1?`، ${st+1} من ${P.n}`:''}`};
const hash=()=>'#'+PAGES[at].id+(st?'/'+(st+1):'');
const show=(i,s=0,o={})=>{if(i<0||i>=PAGES.length)return;s=Math.max(0,Math.min(s,PAGES[i].n-1));const a=at,b=st;if(i==a&&s==b)return;
 if(!wide){at=i;st=0;const e=$('p-'+(PAGES[i].pair||PAGES[i].id));if(PAGES[i].done)solve(e);(PAGES[i].k=='acc'&&s&&$('ac-'+s)||e)?.scrollIntoView();ticks();return}
 dir=i>a||(i==a&&s>b)?1:-1;tick();at=i;st=s;draw(a,b);ticks();if(!o.quiet){const h=hash();if(location.hash!=h)i!=a?history.pushState(null,'',h):history.replaceState(null,'',h)}clock()};
const next=()=>st<PAGES[at].n-1?show(at,st+1):show(at+1),prev=()=>st?show(at,st-1):at&&show(at-1,PAGES[at-1].n-1);

/* المؤقت */
let on=false,total=0,last=0;const used={},TT=1200;
const pk=()=>PAGES[at]?.pair||PAGES[at]?.id,budget=()=>PAGES[at].t*1;
const tick=()=>{const n=performance.now();if(at>0&&last&&wide){const d=n-last;total+=d;used[pk()]=(used[pk()]||0)+d}last=n};
const mm=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const clock=()=>{const c=$('clk');if(!c)return;tick();c.hidden=!on;if(!on)return;const p=(used[pk()]||0)/1000,t=total/1000,b=budget(),x=(v,m)=>v>=m+1?` +${mm(v-m)}`:'';c.classList.toggle('over',p>=b+1||t>=TT+1);c.textContent=`الصفحة ${mm(p)} من ${mm(b)}${x(p,b)} · العرض ${mm(t)} من ${mm(TT)}${x(t,TT)}`};
setInterval(clock,500);
const reset=()=>{total=0;for(const k in used)delete used[k];last=performance.now();clock()};

/* الفهرس */
const openIdx=()=>{clipStop();const bt=(p,l,st)=>`<button data-go="${p}"${st!=null?` data-st="${st}"`:''}>${l}</button>`,hd=c=>`<h3>${bt(SEC[c]+(c<2?'':'-cover'),CHAP[c])}</h3>`,li=(c,f=()=>1)=>PAGES.filter(p=>p.c==c&&p.k!='div'&&!p.done&&f(p)).map(p=>bt(p.id,p.k=='ch'?p.d.dep+': '+p.name:p.name)).join(''),
 col=c=>`<div>${hd(c)}${c==7?ACT.map((k,i)=>bt('activations',DET[k].w,i)).join(''):li(c)}</div>`;
 H(dI,`<div class="lh"><p>الفهرس</p><button class="btn" data-x>إغلاق</button></div><div class="ixl i5"><div>${hd(0)}${hd(1)}</div>${[2,3,4,5].map(col).join('')}</div><h2>${bt('projects-cover',CHAP[6])}</h2><ol class="idx">${PROJECTS.map(p=>`<li><button data-go="${p.id}"><span class="f"><img src="${src(p.img)}" width="${IMG[p.img][0]}" height="${IMG[p.img][1]}" alt=""></span><b>${p.name}</b> <small>${p.who}</small></button></li>`).join('')}</ol><div class="ixl">${[7,8,9,10].map(col).join('')}</div>`);if(!dI.open)dI.showModal();dI.scrollTop=0};

/* التفاصيل */
const list=(l,one)=>`<div class="lst${one?' o1':''}">${l.map(([t,a,p])=>`<div>${t?`<h3>${t}</h3>`:''}${p?`<p>${p}</p>`:''}<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>`;
const FACES=['فخور بتقدمك','متحمس','محايد','مهدد','حزين لأجلك','جاد جدًا'],MOOD=[['سعيد جدًا',3],['سعيد',2],['عادي',1],['حزين',4],['حزين جدًا',5]];
const XV={
 character:()=>`<div class="sect"><h3>ستة وجوه لشخصية واحدة</h3><p>من جاد جدًا إلى فخور بتقدمك.</p><ul class="fcs">${FACES.map((t,i)=>`<li class="lil"><img src="img/nf-${i+1}.webp" width="673" height="580" alt="نصوح: ${t}"><b>${t}</b></li>`).join('')}</ul></div><div class="sect"><h3>ولكل وجه طريقة كلام</h3><p>يحزم عند القسوة على النفس، ويفرح مع التقدم.</p><ul class="tlk">${[[4,'لا أريد سماعك تصدق ذلك عن نفسك ثانيةً!!'],[1,'تقدم ملحوظ! نصوح فخور بأنك استطعت تمالك أعصابك بسهولة هذه المرة']].map(([k,t])=>`<li class="lil"><img src="img/nf-${k}.webp" width="673" height="580" alt=""><p>${t}</p></li>`).join('')}</ul></div>`,
 mood:()=>`<div class="moo two"><div class="list bs">${MOOD.map(([t,k],i)=>`<button data-mood="${k}" aria-pressed="${i==2}">${t}</button>`).join('')}</div><div class="lil"><img id="mimg" src="img/nm-m1.webp" alt="شخصية نصوح: عادي"></div></div>`,
 sales:()=>`<table class="tb"><thead><tr><th>العميل</th><th>الخدمة</th><th>الشهر</th></tr></thead><tbody>${CONTRACTS.map(c=>`<tr><th>${c[0]}</th><td>${c[1]}</td><td>${mName(c[2])}</td></tr>`).join('')}</tbody></table>`,
 videos:()=>`<div class="vlm">${VL.map(([m,l])=>`<div><h3><span>${m}</span><span>${sum(l.map(x=>x[0]))}</span></h3><ul>${l.map(([n,t,w,f])=>`<li><b>${n}</b><span>${t}${w?` <small>${w}</small>`:''}</span><div>${(f||[]).map(k=>im('f'+k,t+(w?'، '+w:''),{v:1,np:1,lazy:1})).join('')}</div></li>`).join('')}</ul></div>`).join('')}<div><h3>ثلاث جهات أخذت 41 عملًا من 73</h3><ul class="hb dhb">${CLIENTS.map((c,i)=>`<li class="${i<3?'t':c[2]?'e':''}" style="border:0;min-height:0"><span>${c[0]}</span><i style="--v:${c[1]/19}"></i><b>${c[1]}</b></li>`).join('')}</ul><p class="nt">${CAV.unattr}</p></div></div><p class="nt" style="margin-top:24px">${CAV.videos}</p>`,
 marketing:()=>`<p class="nt" style="margin-bottom:24px">${CAV.marketing}</p><ul class="big6">${MARKET.map(x=>`<li><b>${x[0]}</b><p>${x[1]}</p></li>`).join('')}</ul>`,
 designs:()=>`<ul class="hb dhb">${WEEKS.map(w=>`<li class="${w[2]?'e':w[1]==203?'t':''}"><span>${w[0]}${w[2]?'، تقديري':''}</span><i style="--v:${w[1]/203}"></i><b>${w[1]}</b></li>`).join('')}</ul><p class="nt" style="margin-top:16px">الذروة: ${CAV.peak}.<br>${CAV.designs}</p>`,
 sum:()=>`<ul class="big6">${[['+696','تصميمًا','من أكتوبر إلى ديسمبر'],['6','عقود','مع عملاء جدد، يوليو إلى ديسمبر'],['73','عملًا مرئيًا','من يونيو إلى ديسمبر'],['305','منشورًا','آخر ستة أشهر، ومعها 34 خطة نشر'],['13','تفعيلًا خارجيًا','آخر ستة أشهر، ومعها سبع حملات'],['+45','فرصة عمل','مع مراحل في ملتقى القصيم']].map(x=>`<li><b>${x[0]}</b><p>${x[1]}</p><span class="nt">${x[2]}</span></li>`).join('')}</ul>`,
 map:()=>`<table class="tb"><tbody>${MP.map(([id,l])=>`<tr><th>${mName(id)}</th><td>${l.map(([n,t])=>`<span style="display:inline-block;margin-inline-end:28px"><span class="n"><bdi>${n}</bdi></span> ${t}</span>`).join('')}</td></tr>`).join('')}</tbody></table>`,
 journey:()=>list([['',STATIONS.map(s=>`${s[0]}<br><span class="nt" style="font-family:var(--ko)">${s[1]}</span>`),'']],1)};
const BIG={videos:'73',designs:'+696'};
const pick=(L,i)=>{const [k,c,s,tag]=L[i];return im(k,c,{})+(tag?`<span class="tag">${tag}</span>`:'')+(s?`<p class="nt">${s}</p>`:'')};
let LV=[];
const detBody=d=>{const D=DET[d];let h='';const big=D.big?.[0]||BIG[d];
 h+=`<div class="dh"><div>${D.w?`<span class="who">${D.w}</span>`:''}${big?`<p class="hero" style="color:#fff;margin:0 0 8px"><bdi>${big}</bdi></p>`:''}<h2>${D.t}</h2>${D.big?`<p>${D.big[1]}</p>`:''}${D.p?`<p>${D.p}</p>`:''}</div>${D.o?`<p class="out"><b>المخرجات</b> ${D.o}</p>`:''}</div>`;
 const m=!wide;
 for(const [per,a,t,p] of D.g||[]){const l=a.filter(x=>x[0]!='ev-studio'||studio);if(!l.length)continue;const n=m?(per>4?3:Math.min(per,2)):per;h+=`${t?`<div class="sect"><h3>${t}</h3><p>${p||''}</p>`:''}${rows(l,m&&ratio(l[0][0])>1.2?1:n,{fc:d!='acc',h:per==1?760:620})}${t?'</div>':''}`}
 if(D.l)h+=list(D.l,D.l.length==1);if(D.s)h+=`<div style="max-width:min(1320px,calc((100svh - 120px)*1.6))">${vScene(D.s)}</div>`;if(D.x)h+=XV[D.x]();
 if(D.b){const [k,n]=D.b;LV=['الغلاف',...n].map((t,i)=>[k+i,D.t+'، '+t]);h+=`<div class="two"><div class="list">${['الغلاف',...n].map((t,i)=>`<button data-pk="${i}" aria-pressed="${!i}">${t}</button>`).join('')}</div><div class="vw">${pick(LV,0)}</div></div>`}
 if(D.i){const [k,s,t,p]=D.i,T='بيانات تجريبية';LV=[...s.map((x,i)=>[k+(i+1),x[0],'الحالة في نظام الدعوات: '+x[2],T]),[k+'-sys',t+'، '+T,'',T]];h+=`<div class="two"><div class="list">${s.map((x,i)=>`<button data-pk="${i}" aria-pressed="${!i}">${x[0]}<small>${x[1]}</small></button>`).join('')}<button data-pk="4" aria-pressed="false">${t}<small>${p}</small></button></div><div class="vw">${pick(LV,0)}</div></div>`}
 if(D.src)h+=`<div class="sect"><h3>المصدر</h3><p>${D.src}</p></div>`;return h};
let DL=[];
const setDet=d=>{H(dD.querySelector('.db'),detBody(d));dD.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==d));dD.scrollTop=0;history.replaceState(null,'','#'+PAGES[at].id+'/'+d)};
const openDet=d=>{if(ACT.includes(d))return goAct(ACT.indexOf(d));const P=PAGES[at],l=(P.det||[]).filter(x=>!ACT.includes(x));d=d||l[0];if(!d||!DET[d])return;clipStop();DL=l.includes(d)?l:[d];H(dD,`<div class="lh"><p>${P.name}</p><button class="btn" data-x>إغلاق</button></div>${DL.length>1?`<div class="tabs">${DL.map(x=>`<button data-tab="${x}">${detName(x)}</button>`).join('')}</div>`:''}<div class="db"></div>`);main.querySelectorAll('video').forEach(v=>v.pause());if(!dD.open)dD.showModal();setDet(d)};
dD.addEventListener('close',()=>{if(dD.open)return;dD.innerHTML='';history.replaceState(null,'',hash());const v=main.querySelector('.film video'),b=main.querySelector('[data-stop]');if(v&&!RM.matches&&b&&!b.dataset.off)v.play().catch(()=>{})});
dI.addEventListener('close',()=>{if(!dI.open)dI.innerHTML=''});

/* التكبير */
const zoom=b=>{const k=b.dataset.z,c=b.dataset.c,v=b.dataset.v;H(dZ,`${v?`<video src="vid/${v}.mp4" poster="${src(k)}" controls playsinline></video>`:`<img src="${src(k)}" width="${IMG[k][0]}" height="${IMG[k][1]}" alt="${c}">`}<p>${c}</p><button class="btn" data-x>إغلاق</button>`);dZ.showModal();if(v)dZ.querySelector('video').play().catch(()=>{})};
dZ.addEventListener('close',()=>{if(!dZ.open)dZ.innerHTML=''});dZ.addEventListener('click',e=>{if(e.target.tagName!='VIDEO')dZ.close()});

/* الأحداث */
const solve=e=>{e.classList.add('done');H(e.querySelector('.ttl'),vTtl(CH.find(c=>'p-'+c.id==e.id),1));e.querySelector('.tag').hidden=false;e.querySelector('[data-solve]')?.remove()};
document.addEventListener('click',e=>{if(e.target.matches('.clip video')){const v=e.target;return v.paused?clipPlay(v):v.pause()}const b=e.target.closest('button');if(!b||dZ.contains(b))return;const d=b.dataset;
 if('x' in d)return b.closest('dialog').close();if('z' in d)return zoom(b);if('next' in d)return wide?next():show(1);
 if('cp' in d||'cm' in d){const v=b.closest('.clip').querySelector('video');if('cp' in d)v.paused?clipPlay(v):v.pause();else{v.muted=!v.muted;if(!v.muted)clipPlay(v)}return}
 if('stop' in d){const v=main.querySelector('.film video');if(v.paused){v.play();delete b.dataset.off;b.textContent='إيقاف'}else{v.pause();b.dataset.off=1;b.textContent='تشغيل'}return}
 if('s' in d)return show(at,+d.s);if('p' in d)return show(+d.p);if('det' in d){if(!wide){const s=b.closest('section');if(s)at=PI[s.id.slice(2)]??at}return openDet(d.det)}if('tab' in d)return setDet(d.tab);
 if('go' in d){if(dI.open)dI.close();if(dD.open)dD.close();if(d.go=='activations'&&d.st)return goAct(+d.st);return show(PI[d.go])}if('solve' in d)return solve(b.closest('section'));
 if('mood' in d){dD.querySelectorAll('[data-mood]').forEach(x=>x.setAttribute('aria-pressed',x==b));const m=$('mimg');m.src=`img/nm-m${d.mood}.webp`;m.alt='شخصية نصوح: '+b.textContent;return}
 if('pk' in d){dD.querySelectorAll('[data-pk]').forEach(x=>x.setAttribute('aria-pressed',x==b));H(dD.querySelector('.vw'),pick(LV,+d.pk));return}
 if(b.id=='nx')next();else if(b.id=='pv')prev();else if(b.id=='dt')openDet();else if(b.id=='ix')openIdx()});
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key,c=e.code;
 if(dZ.open||dD.open||dI.open){if(c=='KeyG'&&dI.open)dI.close();else if(c=='KeyD'&&dD.open&&!dZ.open)dD.close();return}
 if(c=='KeyG')return openIdx();if(c=='KeyD')return openDet();if(!wide)return;
 if(c=='KeyT'){if(e.shiftKey)reset();else{on=!on;clock()}return}
 if(k==' '&&e.target.matches?.('button:focus-visible,a:focus-visible'))return;
 const f={ArrowLeft:next,PageDown:next,' ':next,ArrowRight:prev,PageUp:prev,ArrowDown:()=>show(at+1),ArrowUp:()=>show(at-1)}[k];if(f){e.preventDefault();f()}});
document.addEventListener('pointermove',e=>{const t=wide&&e.target.closest?.('[data-tip]');if(!t){tip.hidden=true;return}tip.textContent=t.dataset.tip;tip.hidden=false;tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,e.clientX-tip.offsetWidth/2))+'px';tip.style.top=e.clientY-tip.offsetHeight-14+'px'});

/* العنوان: الجديد والقديم */
const route=()=>{let h=decodeURIComponent(location.hash.slice(1)),o=h.match(/^([a-z]+)-(\d+)$/);if(o&&OLD[o[1]]){const l=OLD[o[1]];h=l[Math.min(l.length,Math.max(1,+o[2]))-1]}else if(OLD[h]&&!(h in PI))h=OLD[h][0];
 h=ALIAS[h]||h;
 if(h=='index')return{i:0,idx:1};if(!(h.split('/')[0] in PI)&&DP[h])h=DP[h]+'/'+h;let [p,x]=h.split('/');if(p=='stats'){p=DP[x]||'stats-leads';x=DET[x]?x:''}if(ACT.includes(x))return{i:PI.activations,s:ACT.indexOf(x)};const i=PI[p]??0;return/^\d+$/.test(x||'')?{i,s:x-1}:{i,d:DET[x]?x:''}};
const clipStop=()=>document.querySelectorAll('.clip video').forEach(v=>v.pause());
const go=()=>{const r=route();[dZ,dD,dI].forEach(d=>d.open&&d.close());if(r.i!=at||(r.s||0)!=st)show(r.i,r.s||0,{quiet:1});if(r.d)openDet(r.d);else if(r.idx)openIdx();if(!r.d&&wide)history.replaceState(null,'',hash())};
addEventListener('hashchange',go);

/* التشغيل، ويعاد البناء عند تبدل الجوال والكمبيوتر */
const build=()=>{wide=!MB.matches;const i=at<0?-1:at,s=st;at=-1;st=0;main.innerHTML='';
 if(wide){H(bar,`<p class="dn">${DECK}</p><nav class="ticks" aria-label="صفحات العرض">${CHAP.map((c,ci)=>`<div role="group" aria-label="${c}">${PAGES.map((p,j)=>p.c==ci?`<button data-p="${j}" data-tip="${p.name}" aria-label="${p.name}"><i></i></button>`:'').join('')}</div>`).join('')}</nav><p class="clk" id="clk" hidden></p><div class="ctl"><button class="btn" id="dt">التفاصيل</button><button class="btn" id="pv">السابق</button><button class="btn" id="nx">التالي</button></div><p class="br"><b>SCOPE MEDIA</b>Visual Production &amp; Marketing Solutions</p>`);if(i<0)go();else show(i,s,{quiet:1})}
 else{H(bar,'<p id="mc"></p><button class="btn" id="ix">الفهرس</button>');H(main,PAGES.map(P=>P.k=='cover'?vCover():P.k=='div'?vDiv(P):P.k=='team'?vTeamM():P.k=='proj'?vProjM(P):P.k=='month'?vMonth(P):P.k=='ch'?(P.done?'':vCh(P,1)):P.k=='act'?vActM():P.k=='high'?vHigh6():P.k=='acc'?vAccM():P.k=='films'?vFilms(1):P.k=='end'?vEnd():vStat(P,0,1)).join(''));
  main.querySelectorAll('img').forEach(m=>m.loading='lazy');main.querySelectorAll('.mo .box .fx').forEach(f=>{const rs=[...f.children].map(x=>+x.dataset.r);f.style.gap='8px';[...f.children].forEach((x,j)=>x.style.cssText=`flex:${rs[j]} 1 0;min-width:0;height:auto`);f.querySelectorAll('img').forEach(x=>x.style.height='auto')});
  at=0;const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&!wide&&!dD.open){const id=x.target.id.slice(2);at=PI[id]??at;H($('mc'),CHAP[PAGES[at].c]);$('chap').textContent=(PAGES[at].k=='ch'?EN[0]:EN[PAGES[at].c])+' . 2026'}}),{rootMargin:'-45% 0px -50%'});main.querySelectorAll('section').forEach(x=>io.observe(x));if(i>=0)show(i);else go()}};
MB.addEventListener('change',build);addEventListener('resize',()=>{if(!wide)return;const P=PAGES[at];if(P?.k=='team')H(main,vTeam(st));fit()});
/* مشهد الاستديو: يرجع إلى الإعلان تلقائيًا إذا غاب ملفه */
{const t=new Image();t.onload=()=>{IMG['ev-studio']=[t.naturalWidth,t.naturalHeight]};t.onerror=()=>{studio=false;if(!wide||PAGES[at]?.id=='august'){const i=at,s=st;build();show(i,s)}};t.src='img/ev-studio.jpg'}
build();document.fonts?.ready.then(fit);
window.__deck={PAGES,get at(){return at},get st(){return st}};
})();

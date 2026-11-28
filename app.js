(()=>{
'use strict';
const $=id=>document.getElementById(id);
const RECITERS={mins:{n:'محمد صديق المنشاوي',d:'Minshawy_Murattal_128kbps'},hus:{n:'محمود خليل الحصري',d:'Husary_128kbps'}};
/* v9: تجويد على صفحة المصحف */
const RULES=[
['النون الساكنة والتنوين',[
 ['إظهار','عند حروف الحلق الستة: ء ه ع ح غ خ. تُنطق النون واضحة بلا غنة. مثل: مَنْ آمَنَ، مِنْ عِلْمٍ.'],
 ['إدغام بغنة','عند حروف «ينمو»: ي ن م و، بشرط أن تكون في كلمتين. تدخل النون في الحرف الذي بعدها مع غنة حركتين. مثل: مَنْ يَقُولُ، مِنْ مَالٍ. وإذا كانت النون والحرف في كلمة واحدة فهو إظهار، مثل: دُنْيَا، بُنْيَان.'],
 ['إدغام بلا غنة','عند حرفي اللام والراء: ل ر. تدخل النون فيهما دون غنة. مثل: مِنْ رَبِّهِمْ، مِنْ لَدُنْهُ.'],
 ['إقلاب','عند الباء فقط. تُقلب النون أو التنوين ميمًا مخفاة مع غنة حركتين. مثل: مِنْ بَعْدِ، سَمِيعٌ بَصِيرٌ.'],
 ['إخفاء','عند الحروف الخمسة عشر الباقية: ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك. تُنطق النون بين الإظهار والإدغام مع غنة حركتين. مثل: مِنْ قَبْلِكَ، أَنْتُمْ.']
]],
['الميم الساكنة',[
 ['إخفاء شفوي','عند الباء. تُخفى الميم مع غنة حركتين دون إطباق الشفتين تمامًا. مثل: تَرْمِيهِمْ بِحِجَارَةٍ.'],
 ['إدغام شفوي (مثلين صغير)','عند ميم أخرى. تدخل الميم الساكنة في الميم بعدها مع غنة. مثل: لَهُمْ مَا، أَمْ مَنْ.'],
 ['إظهار شفوي','عند باقي الحروف. تُنطق الميم واضحة، ويُنتبه عند الواو والفاء حتى لا تُخفى. مثل: هُمْ فِيهَا، عَلَيْهِمْ وَلَا.']
]],
['الغنة',[
 ['الغنة','صوت لطيف يخرج من الأنف، مقداره حركتان. تظهر كاملة في النون والميم المشددتين، مثل: إِنَّ، ثُمَّ. وتظهر في الإخفاء والإدغام بغنة والإقلاب كما سبق.']
]],
['المدود',[
 ['المد الطبيعي','حركتان. هو المد الذي لا يقوم على سبب بعده، ولا يتوقف وجوده عليه. مثل: قَالَ، يَقُولُ، قِيلَ.'],
 ['المد المتصل','واجب. بعد حرف المد همزة في الكلمة نفسها. يُمد ٤ أو ٥ حركات. مثل: السَّمَاءِ، جَاءَ، سُوءٌ.'],
 ['المد المنفصل','جائز. حرف المد في آخر كلمة والهمزة في أول الكلمة التي بعدها. يُمد ٤ أو ٥ حركات في رواية حفص. مثل: بِمَا أُنزِلَ، فِي أَنفُسِكُمْ.'],
 ['المد العارض للسكون','جائز عند الوقف فقط. بعد حرف المد حرف يسكن للوقوف عليه. يُمد ٢ أو ٤ أو ٦ حركات. مثل: نَسْتَعِينُ، الرَّحِيمِ.'],
 ['المد اللازم','واجب، ٦ حركات. بعد حرف المد سكون أصلي ثابت وصلًا ووقفًا. مثل: الضَّالِّينَ، الْحَاقَّةُ، ألم.']
]],
['القلقلة',[
 ['القلقلة','اضطراب خفيف في الصوت عند النطق بحرف ساكن من حروف «قطب جد»: ق ط ب ج د. تكون صغرى إذا جاء الحرف ساكنًا في وسط الكلمة، مثل: يَقْطَعُونَ، وكبرى إذا وقفت عليه، مثل: الْفَلَقِ، أَحَدٌ.']
]],
['اللام',[
 ['لام التعريف','إن جاء بعدها أحد حروف: ت ث د ذ ر ز س ش ص ض ط ظ ل ن (الحروف الشمسية) فهي لام شمسية: لا تُنطق، ويُشدد الحرف بعدها. مثل: الشَّمْسُ، النَّاسُ. وإن جاء بعدها غيرها (القمرية) فهي قمرية: تُنطق واضحة. مثل: الْقَمَرُ، الْكِتَابُ.'],
 ['لام لفظ الجلالة','تُفخم بعد فتح أو ضم، مثل: قَالَ اللَّهُ، رَسُولُ اللَّهِ. وتُرقق بعد كسر، مثل: بِسْمِ اللَّهِ.']
]],
['الراء',[
 ['التفخيم والترقيق','تُفخم الراء إذا كانت مفتوحة أو مضمومة، أو ساكنة بعد فتح أو ضم، مثل: رَبِّ، رُسُل، يَرْجِعُونَ. وتُرقق إذا كانت مكسورة أو ساكنة بعد كسر، مثل: رِزْق، فِرْعَوْن. وللراء حالات أخرى مفصلة في كتب التجويد.']
]],
['همزة الوصل',[
 ['همزة الوصل','تُنطق إذا بدأت بها الكلام، وتسقط إذا وصلتها بما قبلها. تُكتب في المصحف ألفًا عليها علامة صغيرة (ٱ). مثل: ٱللَّهُ، ٱهْدِنَا.']
]],
['علامات الوقف',[
 ['م','وقف لازم: يجب الوقف عليه، لأن الوصل قد يوهم معنى غير مراد.'],
 ['لا','لا يوقف عليه. فإن وقفت اضطرارًا فابدأ بما قبله لا بما بعده.'],
 ['ج','وقف جائز: يجوز الوقف والوصل على السواء.'],
 ['صلى','الوصل أولى، ويجوز الوقف.'],
 ['قلى','الوقف أولى، ويجوز الوصل.'],
 ['… معانقة','وقف المعانقة: يوقف على أحد الموضعين ولا يوقف على الاثنين معًا.'],
 ['س','سكتة لطيفة بقدر حركتين دون تنفس.'],
 ['۝','علامة نهاية الآية، ويُستحب الوقف عندها.']
]]
];
const RCOL={
 'إظهار':'','إدغام بغنة':'ig','إدغام بلا غنة':'iw','إقلاب':'iq','إخفاء':'ik','إخفاء شفوي':'if','إدغام شفوي (مثلين صغير)':'is','إظهار شفوي':'',
 'الغنة':'gh','المد الطبيعي':'mn','المد المتصل':'mo','المد المنفصل':'mp','المد العارض للسكون':'mp','المد اللازم':'mc','القلقلة':'ql','لام التعريف':'ls','همزة الوصل':'hw'
};
function rulesHTML(){
  return RULES.map(([t,items],i)=>`<details class="rl"${i===0?' open':''}><summary>${t}</summary>${items.map(([h,b])=>{
    const c=RCOL[h];const sw=c?`<span class="tj sw"><i class="${c}">●</i></span>`:'';
    return `<div class="ri"><b>${sw}${h}</b><p>${b}</p></div>`}).join('')}</details>`).join('')
   +'<p class="hint" style="padding:10px 2px">ملاحظة: الشرح مختصر للتعلم السريع. للإتقان اقرأ على شيخ متقن، وراجع كتب التجويد.</p>';
}

const LEG=[['hw','ٱ','همزة الوصل','Hamzat wasl'],['sl','ـ','حرف لا يُنطق','Silent letter'],['ls','ل','لام شمسية','Sun-letter lam'],['mn','ـٰ','مد طبيعي (حركتان)','Natural madd, 2 counts'],['mp','ي','مد جائز (٢ أو ٤ أو ٦)','Permissible madd, 2/4/6'],['mo','آ','مد واجب متصل (٤ أو ٥)','Obligatory madd, 4-5'],['mc','آ','مد لازم (٦ حركات)','Necessary madd, 6'],['gh','نّ','غنة (حركتان)','Ghunnah, 2 counts'],['ql','ق','قلقلة','Qalqalah'],['ik','ن','إخفاء','Ikhfa'],['if','م','إخفاء شفوي','Ikhfa shafawi'],['iq','ن','إقلاب','Iqlab'],['ig','ن','إدغام بغنة','Idgham with ghunnah'],['iw','ن','إدغام بلا غنة','Idgham without ghunnah'],['is','م','إدغام شفوي','Idgham shafawi'],['ij','ت','إدغام متجانسين','Idgham mutajanisayn'],['iy','ق','إدغام متقاربين','Idgham mutaqaribayn']];
const DEF={v:5,tg:3,page:1,rec:'mins',tj:true,en:true,tf:true,rep:false,size:30,mode:'mushaf',theme:'auto',marks:[],last:null};
let S=Object.assign({},DEF,JSON.parse(localStorage.getItem('hfd-quran')||'{}'));
if((S.v||0)<4){S.v=4;S.tj=true;S.mode='mushaf';try{localStorage.setItem('hfd-quran',JSON.stringify(S))}catch(e){}}
const save=()=>{try{localStorage.setItem('hfd-quran',JSON.stringify(S))}catch(e){}};
if((S.v||0)<5){S.v=5;S.tj=true;save()}
let META,cache=new Map(),cur=[],page=1,sel=null,playing=false,bisPending=false,audio=new Audio();
audio.preload='auto';
const ad=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const pad=(n,l=3)=>String(n).padStart(l,'0');
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const norm=s=>s.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
function toast(t,ms=2200){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,ms)}
const AY=new Map();
async function getPage(p){
  if(cache.has(p))return cache.get(p);
  const r=await fetch(`p/${p}.json`);if(!r.ok)throw new Error('page');
  const j=await r.json();cache.set(p,j);j.forEach(a=>AY.set(a.s+':'+a.n,a));return j;
}
function applyPrefs(){
  const b=document.body;b.classList.toggle('tj',!!S.tj);b.classList.toggle('no-en',!S.en);b.classList.toggle('no-tf',!S.tf);
  document.documentElement.style.setProperty('--fs',S.size+'px');
  let t=S.theme;if(t==='auto')t=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
  document.documentElement.dataset.theme=t;
  document.querySelector('meta[name=theme-color]').content=t==='dark'?'#0b3a2d':'#0f5b46';
  $('reciterBtn').textContent=RECITERS[S.rec].n+' ▾';
}
const disp=a=>{if(S.tj)return a.t;let u=a.u;if(a.n===1&&a.s!==1&&a.s!==9)u=u.split(' ').slice(4).join(' ');return esc(u)};
function surahOf(s){return META.surahs[s-1]}
let MC=null;
function wmeasure(t){if(!MC){MC=document.createElement('canvas').getContext('2d')}MC.font='100px HafsQ';return MC.measureText(t).width}
/* Build the page lines. No line data is used: surah headers are placed by width.
   Words between the known anchors are placed by minimising the difference in line width. */
function layoutPage(ays,NL){
  const rows=new Array(NL+1).fill(null); // null=text, else header/bismillah
  const T=[],hd=[];
  for(const a of ays){
    let u=a.u;if(a.n===1&&a.s!==1&&a.s!==9)u=u.split(' ').slice(4).join(' ');
    if(a.n===1)hd.push({s:a.s,idx:T.length,two:a.s!==1&&a.s!==9});
    const ws=u.split(' ');
    const hs=a.y?a.y.replace(/<i class=/g,'<i\u0001class=').split(' ').map(q=>q.replace(/\u0001/g,' ')):null;
    ws.forEach((w,i)=>T.push({w,h:hs&&hs.length===ws.length?hs[i]:null,k:a,req:0,wd:wmeasure(w.replace(/<[^>]+>/g,''))}));
    T.push({m:1,k:a,req:0,wd:118,last:a.n===surahOf(a.s).c});
  }
  { // place surah headers by width: no line data is used
    const hr=hd.reduce((p,h)=>p+(h.two?2:1),0),TL=NL-hr;
    const sp0=wmeasure(' ')||25;let W=0;const cum=[0];for(const t of T){W+=t.wd+sp0;cum.push(W)}
    const per=W/TL;let before=0,rowsUsed=0;
    hd.forEach((h,qi)=>{
      let lb=h.idx===0?0:Math.round(cum[h.idx]/per);
      lb=Math.max(h.idx===0?0:before+1,Math.min(lb,TL-(hd.length-qi)+ (h.idx===0?1:0)));
      if(h.idx===0)lb=0;
      const row=lb+rowsUsed+1;rows[row]={h:h.s};if(h.two)rows[row+1]={b:h.s};
      T[h.idx].req=row+(h.two?2:1);T[h.idx].sol=true;
      before=lb;rowsUsed+=h.two?2:1;
    });
  }
  const lines=[];for(let l=1;l<=NL;l++)if(!rows[l])lines.push(l);
  const sp=wmeasure(' ')||25,m=T.length;
  const pre=[0];for(const t of T)pre.push(pre[pre.length-1]+t.wd);
  const width=(i,j)=>pre[j]-pre[i]+Math.max(0,j-i-1)*sp;
  const ok=(i,j,l)=>{for(let q=i;q<j;q++){if(T[q].req&&T[q].req!==l)return false;if(T[q].sol&&q>i)return false}return true};
  const shortLine=(i,j)=>{for(let q=i;q<j;q++)if(T[q].last)return true;return false};
  let Tw=width(0,m)/lines.length,best=null;
  for(let pass=0;pass<2;pass++){
    const INF=1e18,L=lines.length;
    const f=Array.from({length:L+1},()=>new Array(m+1).fill(INF)),bk=Array.from({length:L+1},()=>new Array(m+1).fill(-1));
    f[0][0]=0;
    for(let li=1;li<=L;li++){
      const l=lines[li-1];
      for(let j=0;j<=m;j++){
        for(let i=j;i>=0;i--){
          if(i<j&&!ok(i,j,l))break; // extending left further cannot fix a mismatch inside
          if(f[li-1][i]>=INF)continue;
          let c;
          if(i===j)c=1e9;else{const x=width(i,j);c=shortLine(i,j)?(x>Tw?(x-Tw)**2:0):(x-Tw)**2}
          if(f[li-1][i]+c<f[li][j]){f[li][j]=f[li-1][i]+c;bk[li][j]=i}
        }
      }
    }
    if(f[L][m]>=INF)return null;
    const cuts=[];let j=m;for(let li=L;li>=1;li--){const i=bk[li][j];cuts.unshift([i,j]);j=i}
    best=cuts;
    const full=cuts.filter(([i,j])=>!shortLine(i,j)&&j>i).map(([i,j])=>width(i,j));
    if(full.length)Tw=full.reduce((p,c)=>p+c,0)/full.length;
  }
  const out=[];
  for(let l=1;l<=NL;l++){
    if(rows[l]){out.push(rows[l]);continue}
    const [i,j]=best[lines.indexOf(l)];
    out.push({t:T.slice(i,j),short:shortLine(i,j),wd:width(i,j)});
  }
  return out;
}
function renderM(){
  const v=$('view');
  const NL=page<=2?8:15;
  const lay=layoutPage(cur,NL);
  if(!lay){S.mode='cards';render();toast('تعذر عرض المصحف لهذه الصفحة، تم التحويل إلى البطاقات');S.mode='mushaf';return}
  let h='';
  for(const r of lay){
    if(r.h)h+=`<div class="ml mh"><span class="hd">سورة ${surahOf(r.h).a}</span></div>`;
    else if(r.b)h+=`<div class="ml mb" data-bis="${r.b}"><span>${META.bis}</span></div>`;
    else{
      h+=`<div class="ml g${r.short?' ctr':''}">`;
      for(const t of r.t){
        const k=t.k.s+':'+t.k.n;
        h+=t.m?`<span class="mw me" data-k="${k}"><span class="mn2">${ad(t.k.n)}</span></span>`:`<span class="mw" data-k="${k}">${t.h||esc(t.w)}</span>`;
      }
      h+='</div>';
    }
  }
  v.innerHTML=tjBar()+`<div class="mp" id="mp" data-nl="${NL}" data-w="${Math.max(...lay.filter(r=>r.t&&!r.short).map(r=>r.wd),1)}"><div class="mfr">${h}</div></div><div class="nt"><button class="chip" data-pp="1">◀ الصفحة السابقة</button><span class="chip">${ad(page)} / ${ad(604)}</span><button class="chip on" data-pn="1">الصفحة التالية ▶</button></div>`;
  fitM();
  const f=cur[0],sr=surahOf(f.s);
  $('tSurah').textContent=sr.a;
  $('tMeta').textContent=`صفحة ${ad(page)} · الجزء ${ad(f.j)}`;
  if(sel)markSel();
  syncMark();
}
function fitM(){
  const mp=$('mp');if(!mp)return;
  const W=Math.min(innerWidth,640),NL=+mp.dataset.nl;
  const tb=document.querySelector(".tjbar");const H=innerHeight-$("top").offsetHeight-$("bar").offsetHeight-12-(tb?tb.offsetHeight:0);
  const rowH=Math.max(30,Math.min(H/NL,W/6.2));
  mp.style.width=W+'px';mp.style.setProperty('--rh',rowH+'px');
  const fsW=100*(W-14)/(+mp.dataset.w)*.955;
  const fs=Math.min(fsW,rowH*.82,50);
  mp.style.setProperty('--mf',fs+'px');
  let f2=fs;
  for(let it=0;it<4;it++){
    const r=Math.max(1,...[...mp.querySelectorAll('.ml.g')].map(e=>{const c=e.getBoundingClientRect();let l=c.right;for(const k of e.children)l=Math.min(l,k.getBoundingClientRect().left);return (c.right-7-l)/(c.width-14)}));
    if(r<=1.002)break;
    f2=f2/r*.995;mp.style.setProperty('--mf',f2+'px');
  }
}
addEventListener('resize',()=>{if(S.mode==='mushaf')fitM()});

function grp(a){
  const N=+S.tg;if(!(N>=0))return [a];
  if(N===1)return [a];
  if(N===0)return cur.slice();
  const k=Math.floor((a.n-1)/N);
  return cur.filter(x=>x.s===a.s&&Math.floor((x.n-1)/N)===k);
}
function rng(g){const f=g[0],l=g[g.length-1];return g.length===1?`آية ${ad(f.n)}`:`الآيات ${ad(f.n)}–${ad(l.n)}`}
function tfGroup(g){return g.map(x=>`<span class="gn">${ad(x.n)}</span>${esc(x.f)}`).join(' ')}
async function render(){
  document.body.classList.toggle('mushaf',S.mode==='mushaf');
  $('modeBtn').textContent=S.mode==='mushaf'?'بطاقات':'مصحف';
  $('tfBtn').hidden=S.mode!=='mushaf';
  if(S.mode==='mushaf'){try{await document.fonts.load('100px HafsQ')}catch(e){}return renderM()}
  const v=$('view');let h='';
  for(const a of cur){
    const sr=surahOf(a.s);
    if(a.n===1){
      h+=`<section class="surah"><h2>سورة ${sr.a}</h2><p>${sr.en} · ${sr.tr} · ${ad(sr.c)} آية · ${sr.m==='M'?'مكية':'مدنية'}</p></section>`;
      if(a.s!==1&&a.s!==9)h+=`<div class="bism" data-bis="${a.s}">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
    }
    const mk=S.marks.includes(a.s+':'+a.n);
    h+=`<article class="ay${mk?' mk':''}" id="a-${a.s}-${a.n}" data-s="${a.s}" data-n="${a.n}"><div class="ar" lang="ar" dir="rtl">${disp(a)}<span class="num">${ad(a.n)}</span></div><div class="en" lang="en"><small>Sahih International</small>${esc(a.e)}</div>${+S.tg===1?`<div class="tf"><small>التفسير الميسر</small>${esc(a.f)}</div>`:''}</article>`;
    {const i=cur.indexOf(a),g=grp(a);if(+S.tg!==1&&cur[i+1]!==undefined?!g.includes(cur[i+1]):+S.tg!==1)h+=`<div class="tf grp"><small>التفسير الميسر · ${rng(g)}</small>${tfGroup(g)}</div>`}
  }
  h+=`<div class="nt"><button class="chip" data-pp="1">◀ الصفحة السابقة</button><span class="chip">${ad(page)} / ${ad(604)}</span><button class="chip on" data-pn="1">الصفحة التالية ▶</button></div>`;
  v.innerHTML=h;
  const f=cur[0],sr=surahOf(f.s);
  $('tSurah').textContent=sr.a;
  $('tMeta').textContent=`صفحة ${ad(page)} · الجزء ${ad(f.j)}`;
  if(sel)markSel();
  syncMark();
}
function markSel(){
  document.querySelectorAll('.ay.sel,.mw.sel').forEach(e=>e.classList.remove('sel'));
  if(!sel)return;const e=$(`a-${sel.s}-${sel.n}`);if(e){e.classList.add('sel')}
  document.querySelectorAll(`.mw[data-k="${sel.s}:${sel.n}"]`).forEach(x=>x.classList.add('sel'));
}
function syncMark(){
  const a=sel||cur[0];$('btnMark').classList.toggle('on',a&&S.marks.includes(a.s+':'+a.n));
}
async function go(p,opt={}){
  p=Math.max(1,Math.min(604,p|0||1));
  try{cur=await getPage(p)}catch(e){toast('تعذر تحميل الصفحة. تأكد من الاتصال.');return false}
  page=p;S.page=p;save();
  history.replaceState(null,'','#/p/'+p);
  await render();
  if(opt.ayah){const e=$(`a-${opt.ayah.s}-${opt.ayah.n}`);if(e)e.scrollIntoView({block:'center'})}
  else if(!opt.keep)window.scrollTo(0,0);
  getPage(p+1).catch(()=>{});if(p>1){getPage(p-1).catch(()=>{});}
  return true;
}
function select(s,n,scroll){
  sel={s,n};markSel();syncMark();
  $('nowTxt').textContent=`${surahOf(s).a} · آية ${ad(n)}`;
  if(scroll&&S.mode==='cards'){const e=$(`a-${s}-${n}`);if(e)e.scrollIntoView({block:'center',behavior:'smooth'})}
}
function url(s,n){return `https://everyayah.com/data/${RECITERS[S.rec].d}/${pad(s)}${pad(n)}.mp3`}
function setPlaying(v){playing=v;$('icPlay').hidden=v;$('icPause').hidden=!v;
  if('mediaSession' in navigator)navigator.mediaSession.playbackState=v?'playing':'paused'}
function playAyah(s,n,withBis=true){
  select(s,n,true);
  S.last={s,n};save();
  bisPending=withBis&&n===1&&s!==1&&s!==9;
  audio.src=bisPending?url(1,1):url(s,n);
  audio.play().then(()=>setPlaying(true)).catch(()=>{setPlaying(false);toast('تعذر تشغيل الصوت. تأكد من الاتصال بالإنترنت.')});
  if('mediaSession' in navigator){
    navigator.mediaSession.metadata=new MediaMetadata({title:`${surahOf(s).a} · آية ${ad(n)}`,artist:RECITERS[S.rec].n,album:'حياتنا في ديننا · القرآن الكريم كاملا بالتفسير الميسر ومترجم للإنجليزية يعمل بدون نت (ما عدا التلاوة)'});
  }
}
audio.addEventListener('ended',()=>{
  if(bisPending){bisPending=false;audio.src=url(sel.s,sel.n);audio.play().catch(()=>setPlaying(false));return}
  if(S.rep){audio.currentTime=0;audio.play();return}
  step(1,true);
});
audio.addEventListener('error',()=>{if(playing){setPlaying(false);toast('انقطع الصوت. تحقق من الاتصال.')}});
async function step(d,auto){
  if(!sel){const a=cur[0];playAyah(a.s,a.n);return}
  let i=cur.findIndex(a=>a.s===sel.s&&a.n===sel.n);
  if(i<0){const a=cur[0];playAyah(a.s,a.n);return}
  i+=d;
  if(i>=0&&i<cur.length){const a=cur[i];playAyah(a.s,a.n,d>0||true);return}
  const np=page+(d>0?1:-1);
  if(np<1||np>604){setPlaying(false);if(auto)toast('تم الختم، تقبل الله');return}
  if(!await go(np))return;
  const a=d>0?cur[0]:cur[cur.length-1];
  playAyah(a.s,a.n);
}
function toggle(){
  if(!sel){const a=cur[0];playAyah(a.s,a.n);return}
  if(playing){audio.pause();setPlaying(false)}
  else if(audio.src){audio.play().then(()=>setPlaying(true)).catch(()=>playAyah(sel.s,sel.n))}
  else playAyah(sel.s,sel.n);
}
/* view events */
$('view').addEventListener('click',e=>{
  const b=e.target.closest('[data-pn],[data-pp],[data-bis]');
  if(b){
    if(b.dataset.pn)go(page+1);else if(b.dataset.pp)go(page-1);
    else{const s=+b.dataset.bis;sel={s,n:1};playAyah(s,1,true)}
    return;
  }
  if(getSelection().toString())return;
  const a=e.target.closest('.ay,.mw');if(!a)return;
  if(a.classList.contains('mw')){const [s,n]=a.dataset.k.split(':').map(Number);if(sel&&sel.s===s&&sel.n===n)toggle();else playAyah(s,n);return}
  const s=+a.dataset.s,n=+a.dataset.n;
  if(sel&&sel.s===s&&sel.n===n){toggle()}else playAyah(s,n);
});
let tx=0,ty=0;
document.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{
  if(document.querySelector('.sheet:not([hidden])'))return;
  const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
  if(Math.abs(dx)>90&&Math.abs(dy)<50){go(dx>0?page+1:page-1)}
},{passive:true});
$('play').onclick=toggle;
$('aNext').onclick=()=>step(1);$('aPrev').onclick=()=>step(-1);
$('pNext').onclick=()=>go(page+1);$('pPrev').onclick=()=>go(page-1);
$('reciterBtn').onclick=()=>{S.rec=S.rec==='mins'?'hus':'mins';save();applyPrefs();$('sReciter').value=S.rec;toast('القارئ: '+RECITERS[S.rec].n);if(playing&&sel)playAyah(sel.s,sel.n,false)};
$('btnMark').onclick=()=>{
  const a=sel||cur[0],k=a.s+':'+a.n,i=S.marks.indexOf(k);
  if(i>=0){S.marks.splice(i,1);toast('أُزيلت العلامة')}else{S.marks.push(k);toast('تمت إضافة علامة عند '+surahOf(a.s).a+' آية '+ad(a.n))}
  save();render();
};
/* sheets */
const sheets=['drawer','settings','legend','tafsir','credits','rules'];
function open(id){sheets.forEach(x=>$(x).hidden=x!==id);$('scrim').hidden=false}
function closeAll(){sheets.forEach(x=>$(x).hidden=true);$('scrim').hidden=true}
$('scrim').onclick=closeAll;document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeAll);
$('btnSet').onclick=()=>open('settings');$('creditsBtn').onclick=()=>open('credits');$('legendBtn').onclick=()=>open('legend');$('rulesBtn').onclick=()=>open('rules');$('rulesBtn2').onclick=()=>open('rules');
$('btnMenu').onclick=()=>{open('drawer');tab('s')};$('titleBtn').onclick=()=>{open('drawer');tab('s');$('pg').focus()};
let curTab='s';
function tab(t){
  curTab=t;document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  const q=norm($('q').value.trim().toLowerCase());let h='';
  if(t==='s'){
    for(const s of META.surahs){
      if(q&&!(String(s.n)===q||norm(s.a).includes(q)||s.en.toLowerCase().includes(q)||s.tr.toLowerCase().includes(q)))continue;
      h+=`<button class="it" data-p="${s.p}"><span class="n">${ad(s.n)}</span><span><span class="a">${s.a}</span><small>${s.en} · ${s.tr}</small></span><span class="pp">ص ${ad(s.p)}</span></button>`;
    }
  }else if(t==='j'){
    for(let j=1;j<=30;j++){const [p,s,n]=META.juz[j];h+=`<button class="it" data-p="${p}" data-s="${s}" data-n="${n}"><span class="n">${ad(j)}</span><span><span class="a">الجزء ${ad(j)}</span><small>يبدأ من ${surahOf(s).a} آية ${ad(n)}</small></span><span class="pp">ص ${ad(p)}</span></button>`}
  }else{
    h=S.marks.length?S.marks.map(k=>{const [s,n]=k.split(':').map(Number);return `<button class="it" data-s="${s}" data-n="${n}" data-find="1"><span class="n">${ad(n)}</span><span><span class="a">${surahOf(s).a}</span><small>آية ${ad(n)}</small></span></button>`}).join(''):'<p class="hint" style="padding:16px">لا توجد علامات بعد. اضغط على آية ثم على أيقونة العلامة في الأعلى.</p>';
  }
  $('list').innerHTML=h||'<p class="hint" style="padding:16px">لا نتائج.</p>';
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
$('q').oninput=()=>tab('s');
$('list').onclick=async e=>{
  const b=e.target.closest('.it');if(!b)return;
  closeAll();
  if(b.dataset.find){
    const s=+b.dataset.s,n=+b.dataset.n;
    const p=await pageOf(s,n);await go(p,{ayah:{s,n}});select(s,n);
  }else await go(+b.dataset.p);
};
$('goBtn').onclick=()=>{const v=+$('pg').value;if(v>=1&&v<=604){closeAll();go(v)}else toast('اكتب رقم صفحة من ١ إلى ٦٠٤')};
$('pg').onkeydown=e=>{if(e.key==='Enter')$('goBtn').click()};
async function pageOf(s,n){
  // binary search by surah start page then scan
  let p=META.surahs[s-1].p;
  for(;p<=604;p++){const d=await getPage(p);if(d.some(a=>a.s===s&&a.n===n))return p}
  return META.surahs[s-1].p;
}
$('modeBtn').onclick=async()=>{S.mode=S.mode==='mushaf'?'cards':'mushaf';save();await go(page,{keep:true});window.scrollTo(0,0);toast(S.mode==='mushaf'?'عرض المصحف':'عرض البطاقات (التفسير والترجمة)')};
function showTf(){
  const a=sel&&AY.get(sel.s+':'+sel.n)||cur[0];const g=grp(a);
  $('tfTitle').textContent=`${surahOf(a.s).a} · ${rng(g)}`;
  const chips=[[1,'آية واحدة'],[3,'٣ آيات'],[5,'٥ آيات'],[0,'الصفحة كلها']].map(([v,t])=>`<button class="chip${+S.tg===v?' on':''}" data-tg="${v}">${t}</button>`).join('');
  $('tfBody').innerHTML=`<div class="chips">${chips}</div><div class="ar tj" lang="ar" dir="rtl" style="font-size:26px;line-height:2">${g.map(x=>disp(x)+`<span class="num">${ad(x.n)}</span>`).join(' ')}</div><div class="en" lang="en"><small>Sahih International</small>${g.map(x=>`<b class="gn">${x.n}</b> `+esc(x.e)).join(' ')}</div><div class="tf grp" style="display:block"><small>التفسير الميسر · ${rng(g)}</small>${tfGroup(g)}</div>`;
  open('tafsir');
}
$('tfBtn').onclick=showTf;
$('tfBody').onclick=e=>{const b=e.target.closest('[data-tg]');if(!b)return;S.tg=+b.dataset.tg;save();$('sTg').value=S.tg;showTf();render()};
/* settings */
$('sReciter').innerHTML=Object.entries(RECITERS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('');
function bind(id,key,type){const e=$(id);
  if(type==='c')e.checked=!!S[key];else e.value=S[key];
  e.onchange=e.oninput=()=>{S[key]=type==='c'?e.checked:(type==='n'?+e.value:e.value);save();applyPrefs()};}
bind('sReciter','rec');bind('sTj','tj','c');bind('sEn','en','c');bind('sTf','tf','c');bind('sRep','rep','c');bind('sSize','size','n');bind('sTg','tg','n');$('sTg').addEventListener('change',()=>render());bind('sTheme','theme');
$('sReciter').addEventListener('change',()=>{if(playing&&sel)playAyah(sel.s,sel.n,false)});
$('legendBody').classList.add('tj');$('rulesBody').innerHTML=rulesHTML();
const LGN=Object.fromEntries(LEG.map(x=>[x[0],x[2]]));
const EXPL={hw:'تُنطق عند الابتداء بها، وتسقط عند الوصل بما قبلها.',sl:'حرف يُكتب ولا يُنطق.',ls:'اللام لا تُنطق، ويُشدَّد الحرف الذي بعدها.',mn:'مدّ طبيعي: يُمَدّ حركتين.',mp:'مدّ جائز (منفصل أو عارض): ٢ أو ٤ أو ٦ حركات.',mo:'مدّ واجب متصل: ٤ أو ٥ حركات.',mc:'مدّ لازم: ٦ حركات.',gh:'غنّة: صوت من الخيشوم مقداره حركتان (نون وميم مشدّدتان).',ql:'قلقلة: نبرة خفيفة عند سكون أحد حروف «قطب جد».',ik:'إخفاء: نطق النون الساكنة أو التنوين بين الإظهار والإدغام مع غنّة.',if:'إخفاء شفوي: الميم الساكنة قبل الباء تُخفى مع غنّة.',iq:'إقلاب: النون الساكنة أو التنوين قبل الباء تُقلب ميمًا مخفاة مع غنّة.',ig:'إدغام بغنّة: النون الساكنة أو التنوين قبل (ي ن م و) تدخل في الحرف التالي مع غنّة.',iw:'إدغام بلا غنّة: النون الساكنة أو التنوين قبل (ل ر) تدخل في الحرف التالي بلا غنّة.',is:'إدغام شفوي: الميم الساكنة قبل ميم تدخل فيها مع غنّة.',ij:'إدغام متجانسين: حرفان اتفقا مخرجًا واختلفا صفة، أولهما ساكن.',iy:'إدغام متقاربين: حرفان تقاربا مخرجًا أو صفة، أولهما ساكن.'};
const BARK=['hw','ls','sl','mn','mp','mo','mc','gh','ql','ik','iq','ig','iw','is','if'];
function tjBar(){
  const on=!!S.tj;
  let h=`<div class="tjbar"><button class="chip${on?' on':''}" id="tjTog" aria-pressed="${on}">التجويد: ${on?'مُفعّل':'متوقف'}</button>`;
  if(on)h+=`<div class="tjl tj" id="tjLeg">${BARK.map(c=>{const g=LEG.find(x=>x[0]===c);return `<button class="tjc" data-r="${c}"><i class="${c}">●</i> ${g[2].replace(/ \(.*\)/,'')}</button>`}).join('')}<button class="tjc" id="tjAll">كل الأحكام ◂</button></div>`;
  return h+'</div>';
}
function tjShow(c){toast((LGN[c]||'')+': '+(EXPL[c]||''),4500)}
document.addEventListener('click',e=>{
  const t=e.target;if(!t.closest)return;
  const i=t.closest('i[class]');
  if(i&&S.tj&&LGN[i.className]&&!i.closest('#rules,#legend')){tjShow(i.className);if(i.closest('.mw')){e.stopPropagation();e.preventDefault()}return}
  if(t.closest('#tjTog')){S.tj=!S.tj;save();applyPrefs();const c=$('sTj');if(c)c.checked=S.tj;const b=document.querySelector('.tjbar');if(b)b.outerHTML=tjBar();return}
  const k=t.closest('.tjc');if(k){if(k.id==='tjAll')open('rules');else tjShow(k.dataset.r)}
},true);
$('offBtn').onclick=async()=>{
  if(location.hostname==='appassets.local'){toast('كل صفحات المصحف والتفسير والترجمة داخل التطبيق بالفعل');return}
  const b=$('offBtn');b.disabled=true;$('prog').hidden=false;
  let ok=0;
  for(let p=1;p<=604;p+=6){
    await Promise.all(Array.from({length:6},(_,i)=>p+i<=604?fetch(`p/${p+i}.json`).then(r=>{if(r.ok)ok++}).catch(()=>{}):0));
    $('progBar').style.width=(Math.min(p+5,604)/604*100)+'%';
  }
  b.disabled=false;toast(ok>=604?'تم تحميل المصحف كاملًا للقراءة بدون إنترنت':'تعذر تحميل بعض الصفحات، حاول مرة أخرى',3500);
};
let dip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;$('installBtn').hidden=false});
$('installBtn').onclick=async()=>{if(dip){dip.prompt();await dip.userChoice;dip=null;$('installBtn').hidden=true}};
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone)$('iosHint').hidden=false;
if('mediaSession' in navigator){
  const m=navigator.mediaSession;
  m.setActionHandler('play',toggle);m.setActionHandler('pause',toggle);
  m.setActionHandler('nexttrack',()=>step(1));m.setActionHandler('previoustrack',()=>step(-1));
}
addEventListener('keydown',e=>{
  if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
  if(e.key==='ArrowLeft')go(page+1);else if(e.key==='ArrowRight')go(page-1);else if(e.key===' '){e.preventDefault();toggle()}
});
/* init */
(async()=>{
  META=await (await fetch('meta.json')).json();
  applyPrefs();
  $('legendBody').innerHTML=LEG.map(([c,ch,ar,en])=>`<div class="lg tj"><span class="s">${META.ex[c]||ch}</span><span><b>${ar}</b><small>${en}</small></span></div>`).join('');
  const m=location.hash.match(/#\/p\/(\d+)/);
  await go(m?+m[1]:S.page);
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
})();

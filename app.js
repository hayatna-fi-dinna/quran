(()=>{
'use strict';
const $=id=>document.getElementById(id);
const RECITERS={mins:{n:'محمد صديق المنشاوي',d:'Minshawy_Murattal_128kbps'},hus:{n:'محمود خليل الحصري',d:'Husary_128kbps'},
 afs:{n:'مشاري راشد العفاسي',d:'Alafasy_128kbps'},bas:{n:'عبد الباسط عبد الصمد',d:'Abdul_Basit_Murattal_192kbps'},
 sud:{n:'عبد الرحمن السديس',d:'Abdurrahmaan_As-Sudais_192kbps'},shu:{n:'سعود الشريم',d:'Saood_ash-Shuraym_128kbps'},
 shr:{n:'أبو بكر الشاطري',d:'Abu_Bakr_Ash-Shaatree_128kbps'},hud:{n:'علي الحذيفي',d:'Hudhaify_128kbps'},
 qat:{n:'ناصر القطامي',d:'Nasser_Alqatami_128kbps'},ayy:{n:'محمد أيوب',d:'Muhammad_Ayyoub_128kbps'},
 gam:{n:'سعد الغامدي',d:'Ghamadi_40kbps'},minm:{n:'المنشاوي (مجوَّد)',d:'Minshawy_Mujawwad_192kbps'}};
if(!RECITERS[JSON.parse(localStorage.getItem('hfd-quran')||'{}').rec||'mins'])try{const o=JSON.parse(localStorage.getItem('hfd-quran'));o.rec='mins';localStorage.setItem('hfd-quran',JSON.stringify(o))}catch(e){}
const gc=(p,t)=>{try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:p,title:t||p,event:true})}catch(e){}};
const APPURL='https://hayatna-fi-dinna.github.io/quran/';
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
const DEF={v:6,tg:3,page:1,rec:'mins',tj:true,en:true,tf:true,rep:false,size:30,mode:'mushaf',theme:'auto',marks:[],last:null,pos:null};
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
/* v11.8: الأجزاء والأحزاب والأرباع (بيانات تنزيل) */
let QD=[],QI=new Map(),QP=new Map();
const ORD=['الأول','الثاني','الثالث','الرابع'];
function qInfo(i){const x=QD[i-1]||[1,1,1];const jz=Math.floor((i-1)/8)+1,hz=Math.floor((i-1)/4)+1,qh=(i-1)%4+1;
  return {i,s:x[0],a:x[1],p:x[2],jz,hz,qh,ord:ORD[qh-1]}}
function qName(i){const q=qInfo(i);return `الربع ${q.ord} من الحزب ${ad(q.hz)}`}
function qAtPage(p){let r=1;for(let i=1;i<=QD.length;i++){const pg=QD[i-1][2];if(pg&&pg<=p)r=i;else if(pg&&pg>p)break}return qInfo(r)}
/* موضع القراءة: يُحفظ تلقائيًا مع كل صفحة وكل آية */
function posHTML(){
  const p=S.pos;if(!p||!META||!p.s||!p.n||!p.p)return '';
  const sr=surahOf(p.s);
  if(p.p===page)return `<div class="posbar here"><i></i><span>أنت هنا: <b>${sr.a}</b> · آية ${ad(p.n)}</span><button class="pbtn" id="posLocate">أرِني</button></div>`;
  return `<div class="posbar"><i></i><span>آخر موضع: ${sr.a} · آية ${ad(p.n)} · ص ${ad(p.p)}</span><button class="pbtn" id="posGo">متابعة القراءة</button></div>`;
}
function paintPos(){
  document.querySelectorAll('.ml.here,.ay.here,.mw.hpos').forEach(e=>e.classList.remove('here','hpos'));
  const p=S.pos;if(!p||!p.s||!p.n||!p.p)return;
  if(p.p===page)document.querySelectorAll(`.mw[data-k="${p.s}:${p.n}"]`).forEach(w=>{
    w.classList.add('hpos');const r=w.closest('.ml');if(r)r.classList.add('here')});
  const a=$(`a-${p.s}-${p.n}`);if(a)a.classList.add('here');
}
function locatePos(){
  const p=S.pos;if(!p)return;
  const w=document.querySelector(`.mw[data-k="${p.s}:${p.n}"]`)||$(`a-${p.s}-${p.n}`);
  if(w)w.scrollIntoView({block:'center',behavior:'smooth'});
}
/* Build the page lines. No line data is used: surah headers are placed by width.
   Words between the known anchors are placed by minimising the difference in line width. */
function layoutPage(ays,NL){
  const rows=new Array(NL+1).fill(null); // null=text, else header/bismillah
  const T=[],hd=[];
  for(const a of ays){
    let u=a.u;if(a.n===1&&a.s!==1&&a.s!==9)u=u.split(' ').slice(4).join(' ');
    if(a.n===1)hd.push({s:a.s,idx:T.length,two:a.s!==1&&a.s!==9});
    const qi=QI.get(a.s+':'+a.n);if(qi)T.push({q:qi,req:0,wd:wmeasure('۞')*1.06,k:a});
    const ws=u.split(' ');
    const hs=a.y?a.y.replace(/<i class=/g,'<i\u0001class=').split(' ').map(q=>q.replace(/\u0001/g,' ')):null;
    ws.forEach((w,i)=>T.push({w,h:hs&&hs.length===ws.length?hs[i]:null,k:a,req:0,wd:wmeasure(w.replace(/<[^>]+>/g,''))}));
    T.push({m:1,k:a,req:0,wd:118,last:a.n===surahOf(a.s).c});
    if(a.sj)T.push({sd:1,req:0,wd:wmeasure('۩')*1.06,k:a});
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
    if(r.h)h+=`<div class="ml mh">${bannerHTML(r.h)}</div>`;
    else if(r.b)h+=`<div class="ml mb" data-bis="${r.b}"><span>${META.bis}</span></div>`;
    else{
      h+=`<div class="ml g${r.short?' ctr':''}">`;
      for(const t of r.t){
        if(t.q){h+=`<span class="qm" data-q="${t.q}" role="button" aria-label="${qName(t.q)}">۞</span>`;continue}
        if(t.sd){h+=`<span class="sd" aria-label="موضع سجدة">۩</span>`;continue}
        const k=t.k.s+':'+t.k.n;
        h+=t.m?`<span class="mw me" data-k="${k}"><span class="mn2">${ad(t.k.n)}</span></span>`:`<span class="mw" data-k="${k}">${t.h||esc(t.w)}</span>`;
      }
      h+='</div>';
    }
  }
  const qi=qAtPage(page),qs=QP.get(page)||[],jz=cur[0].j;
  const hz=QD.length?qi.hz:(jz-1)*2+1;
  const cap=qs.length?`<div class="qcap"><i>۞</i> بداية ${qs.map(q=>qName(q)).join(' و')}</div>`
    :`<div class="qcap dim">${QD.length?qName(qi.i)+' · ':''}الجزء ${ad(jz)}</div>`;
  v.innerHTML=tjBar()+posHTML()
   +`<div class="mp" id="mp" data-nl="${NL}" data-w="${Math.max(...lay.filter(r=>r.t&&!r.short).map(r=>r.wd),1)}">`
   +`<div class="pgf"><div class="pgtop"><span>الجزء ${ad(jz)}</span><span class="pgn">${ad(page)}</span><span>الحزب ${ad(hz)}</span></div><div class="mfr">${h}</div></div>${cap}</div><div class="nt"><button class="chip" data-pp="1">◀ الصفحة السابقة</button><span class="chip">${ad(page)} / ${ad(604)}</span><button class="chip on" data-pn="1">الصفحة التالية ▶</button></div>`;
  fitM();
  const f=cur[0],sr=surahOf(f.s);
  $('tSurah').textContent=sr.a;
  $('tMeta').textContent=`صفحة ${ad(page)} · الجزء ${ad(f.j)}`;
  if(sel)markSel();
  syncMark();
  paintPos();
}
function fitM(){
  const mp=$('mp');if(!mp)return;
  const W=Math.min(innerWidth,640),NL=+mp.dataset.nl;
  const frame=document.querySelector('.pgf'),qc=document.querySelector('.qcap'),pt=document.querySelector('.pgtop'),bar=$('bar');
  mp.style.width=W+'px';
  let rowH=Math.max(24,Math.min((innerHeight-$('top').offsetHeight-$('bar').offsetHeight)/NL,W/6.2));
  mp.style.setProperty('--rh',rowH+'px');
  if(frame&&bar){
    const limit=bar.getBoundingClientRect().top-6;
    const fixed=(pt?pt.offsetHeight:0)+(qc?qc.offsetHeight+8:0)+7;
    const avail=limit-frame.getBoundingClientRect().top-fixed;
    if(avail>0)rowH=Math.max(24,Math.min(rowH,avail/NL));
    mp.style.setProperty('--rh',rowH+'px');
  }
  const fsW=100*(W-16)/(+mp.dataset.w)*.955;
  let f2=Math.min(fsW,rowH*.84,50);
  mp.style.setProperty('--mf',f2+'px');
  for(let it=0;it<4;it++){
    const r=Math.max(1,...[...mp.querySelectorAll('.ml.g')].map(e=>{const c=e.getBoundingClientRect();let l=c.right;for(const k of e.children)l=Math.min(l,k.getBoundingClientRect().left);return (c.right-6-l)/(c.width-12)}));
    if(r<=1.002)break;
    f2=f2/r*.995;mp.style.setProperty('--mf',f2+'px');
  }
  if(qc&&bar){
    const over=qc.getBoundingClientRect().bottom-(bar.getBoundingClientRect().top-6);
    if(over>2){
      const rh2=parseFloat(mp.style.getPropertyValue('--rh'))||rowH;
      mp.style.setProperty('--rh',Math.max(24,rh2-over/NL)+'px');
    }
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
function bannerHTML(s){const x=surahOf(s),pl=x.k?'مكية':'مدنية';
  return `<span class="hd bn"><span class="bd"><span>ترتيبها <b>${ad(x.n)}</b> · آياتها <b>${ad(x.c)}</b></span></span><span class="bs">سورة ${x.a}</span><span class="bd"><span><b>${pl}</b> · نزولها <b>${ad(x.o)}</b></span></span></span>`}
async function render(){
  document.body.classList.toggle('mushaf',S.mode==='mushaf');
  $('modeBtn').textContent=S.mode==='mushaf'?'بطاقات':'مصحف';
  $('tfBtn').hidden=S.mode!=='mushaf';$('shBtn').hidden=false;if($('cpBtn'))$('cpBtn').hidden=false;
  if(S.mode==='mushaf'){try{await document.fonts.load('100px HafsQ')}catch(e){}return renderM()}
  const v=$('view');let h='';
  for(const a of cur){
    const sr=surahOf(a.s);
    if(a.n===1){
      h+=`<section class="surah"><h2>سورة ${sr.a}</h2><p>${sr.en} · ${sr.tr} · ${ad(sr.c)} آية · ${sr.k?'مكية':'مدنية'}</p></section>`;
      if(a.s!==1&&a.s!==9)h+=`<div class="bism" data-bis="${a.s}">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
    }
    const mk=S.marks.includes(a.s+':'+a.n);
    h+=`<article class="ay${mk?' mk':''}" id="a-${a.s}-${a.n}" data-s="${a.s}" data-n="${a.n}"><div class="ar" lang="ar" dir="rtl">${disp(a)}<span class="num">${ad(a.n)}</span></div><div class="en" lang="en"><small>Sahih International</small>${esc(a.e)}</div>${+S.tg===1?`<div class="tf"><small>التفسير الميسر</small>${esc(a.f)}</div>`:''}</article>`;
    {const i=cur.indexOf(a),g=grp(a);if(+S.tg!==1&&cur[i+1]!==undefined?!g.includes(cur[i+1]):+S.tg!==1)h+=`<div class="tf grp"><small>التفسير الميسر · ${rng(g)}</small>${tfGroup(g)}</div>`}
  }
  h+=`<div class="nt"><button class="chip" data-pp="1">◀ الصفحة السابقة</button><span class="chip">${ad(page)} / ${ad(604)}</span><button class="chip on" data-pn="1">الصفحة التالية ▶</button></div>`;
  v.innerHTML=posHTML()+h;
  const f=cur[0],sr=surahOf(f.s);
  $('tSurah').textContent=sr.a;
  $('tMeta').textContent=`صفحة ${ad(page)} · الجزء ${ad(f.j)}`;
  if(sel)markSel();
  syncMark();
  paintPos();
}
function select2(s,n){sel={s,n};markSel();syncMark();$('nowTxt').textContent=`${surahOf(s).a} · آية ${ad(n)}`}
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
  page=p;S.page=p;
  if(!opt.jump&&(!S.pos||S.pos.p!==p))S.pos={s:cur[0].s,n:cur[0].n,p};
  save();
  history.replaceState(null,'','#/p/'+p);
  await render();
  try{const vv=$('view');vv.classList.remove('anim');void vv.offsetWidth;vv.classList.add('anim');clearTimeout(go.at);go.at=setTimeout(()=>vv.classList.remove('anim'),300)}catch(e){}
  if(opt.ayah){const e=$(`a-${opt.ayah.s}-${opt.ayah.n}`);if(e)e.scrollIntoView({block:'center'})}
  else if(!opt.keep)window.scrollTo(0,0);
  getPage(p+1).catch(()=>{});if(p>1){getPage(p-1).catch(()=>{});}
  return true;
}
function select(s,n,scroll){
  sel={s,n};S.pos={s,n,p:page};save();markSel();syncMark();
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
  const pb=e.target.closest('#posGo,#posLocate');
  if(pb){if(pb.id==='posGo'&&S.pos)go(S.pos.p,{ayah:{s:S.pos.s,n:S.pos.n}});else locatePos();return}
  const qm=e.target.closest('.qm');
  if(qm){const q=qInfo(+qm.dataset.q);toast(`${qName(q.i)} · يبدأ عند ${surahOf(q.s).a} آية ${ad(q.a)} · ص ${ad(q.p)}`,3400);return}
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
function setRec(k){gc('event/reciter-'+k,'Reciter '+k);S.rec=k;save();applyPrefs();$('sReciter').value=k;toast('القارئ: '+RECITERS[k].n);if(playing&&sel)playAyah(sel.s,sel.n,false)}
function recList(){$('recBody').innerHTML=Object.entries(RECITERS).map(([k,v])=>`<button class="rc${k===S.rec?' on':''}" data-k="${k}"><span>${v.n}</span><i>${k===S.rec?'✓':''}</i></button>`).join('')}
$('reciterBtn').onclick=()=>{recList();open('reciters')};
$('recBody').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;setRec(b.dataset.k);closeAll()};
$('btnMark').onclick=()=>{
  const a=sel||cur[0],k=a.s+':'+a.n,i=S.marks.indexOf(k);
  if(i>=0){S.marks.splice(i,1);toast('أُزيلت العلامة')}else{S.marks.push(k);toast('تمت إضافة علامة عند '+surahOf(a.s).a+' آية '+ad(a.n))}
  save();render();
};
/* sheets */
const sheets=['share','reciters','drawer','settings','legend','tafsir','credits','rules','wird','prayer'];
function open(id){sheets.forEach(x=>$(x).hidden=x!==id);$('scrim').hidden=false}
function closeAll(){sheets.forEach(x=>$(x).hidden=true);$('scrim').hidden=true}
$('scrim').onclick=closeAll;document.querySelectorAll('[data-close]').forEach(b=>b.onclick=closeAll);
$('btnSet').onclick=()=>open('settings');$('creditsBtn').onclick=()=>open('credits');$('wirdBtn').onclick=()=>openWird('w');$('legendBtn').onclick=()=>open('legend');$('rulesBtn').onclick=()=>open('rules');$('rulesBtn2').onclick=()=>open('rules');
$('btnMenu').onclick=()=>{open('drawer');tab('s')};$('titleBtn').onclick=()=>{open('drawer');tab('s');$('pg').focus()};
let curTab='s',qjuzCur=0;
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
  }else if(t==='r'){
    const jz=qjuzCur||(cur[0]?cur[0].j:1);
    h+=`<label class="row qjrow"><span>الجزء</span><select id="qjuz">${Array.from({length:30},(_,i)=>`<option value="${i+1}"${i+1===jz?' selected':''}>الجزء ${ad(i+1)}</option>`).join('')}</select></label>`;
    for(let i=(jz-1)*8+1;i<=jz*8&&i<=QD.length;i++){const q2=qInfo(i);
      h+=`<button class="it" data-p="${q2.p}" data-s="${q2.s}" data-n="${q2.a}" data-find="1"><span class="n">${ad(q2.qh)}</span><span><span class="a">${qName(i)}</span><small>يبدأ من ${surahOf(q2.s).a} آية ${ad(q2.a)}</small></span><span class="pp">ص ${ad(q2.p)}</span></button>`}
  }else{
    h=S.marks.length?S.marks.map(k=>{const [s,n]=k.split(':').map(Number);return `<button class="it" data-s="${s}" data-n="${n}" data-find="1"><span class="n">${ad(n)}</span><span><span class="a">${surahOf(s).a}</span><small>آية ${ad(n)}</small></span></button>`}).join(''):'<p class="hint" style="padding:16px">لا توجد علامات بعد. اضغط على آية ثم على أيقونة العلامة في الأعلى.</p>';
  }
  $('list').innerHTML=h||'<p class="hint" style="padding:16px">لا نتائج.</p>';
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
$('q').oninput=()=>tab('s');
/* v11.8: بحث في نص المصحف كله (فهرس يعمل بدون إنترنت بعد تحميله مرة واحدة) */
let SIDX=null;
async function loadIdx(){if(SIDX)return SIDX;SIDX=await (await fetch('search.json')).json();return SIDX}
function cleanU(a){
  let t=(a.u||'').replace(/<[^>]+>/g,'');
  if(a.n===1&&a.s!==1&&a.s!==9)t=t.split(' ').slice(4).join(' ');
  return t;
}
async function doSearch(){
  const raw=$('sq').value.trim(),q=norm(raw);
  if(q.length<2){toast('اكتب كلمتين على الأقل');return}
  $('list').innerHTML='<p class="hint" style="padding:16px">جارٍ البحث في المصحف…</p>';
  let d;try{d=await loadIdx()}catch(e){$('list').innerHTML='<p class="hint" style="padding:16px">تعذر تحميل فهرس البحث. تأكد من الاتصال بالإنترنت مرة واحدة.</p>';return}
  const res=[];for(const r of d){if(r[3].includes(q)){res.push(r);if(res.length>=60)break}}
  if(!res.length){$('list').innerHTML=`<p class="hint" style="padding:16px">لا نتائج لـ «${esc(raw)}».</p>`;return}
  const pages=[...new Set(res.slice(0,24).map(r=>r[2]))];
  await Promise.all(pages.map(pp=>getPage(pp).catch(()=>null)));
  $('list').innerHTML=`<p class="hint" style="padding:8px 10px">${ad(res.length)} نتيجة${res.length>=60?' (أول ٦٠)':''} · اضغط للانتقال</p>`+res.map(([s,n,pg])=>{
    const a=AY.get(s+':'+n);let txt=a?cleanU(a):'';
    if(txt.length>160)txt=txt.slice(0,160)+'…';
    return `<button class="it hit" data-p="${pg}" data-s="${s}" data-n="${n}" data-find="1"><span class="n">${ad(n)}</span><span><span class="a">${surahOf(s).a}</span><small class="qt">${esc(txt)}</small></span><span class="pp">ص ${ad(pg)}</span></button>`}).join('');
}
$('sBtn').onclick=doSearch;
$('sq').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();doSearch()}};
$('list').addEventListener('change',e=>{if(e.target.id==='qjuz'){qjuzCur=+e.target.value;tab('r')}});
$('list').onclick=async e=>{
  const b=e.target.closest('.it');if(!b)return;
  closeAll();
  if(b.dataset.find){
    const s=+b.dataset.s,n=+b.dataset.n;
    const p=await pageOf(s,n);await go(p,{ayah:{s,n},jump:true});select2(s,n);
  }else await go(+b.dataset.p,{jump:true});
};
$('goBtn').onclick=()=>{const v=+$('pg').value;if(v>=1&&v<=604){closeAll();go(v,{jump:true})}else toast('اكتب رقم صفحة من ١ إلى ٦٠٤')};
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

/* share ayah */
function ayahText(a){return a.u.replace(/^(\S+ ){4}/,(m)=>a.n===1&&a.s!==1&&a.s!==9?'':m)}
function shareMsg(a){return `﴿ ${ayahText(a)} ﴾\n[${surahOf(a.s).a}: ${ad(a.n)}]\n\n${APPURL}`}
async function shareImage(a){
  try{await document.fonts.load('40px "Amiri Quran"');await document.fonts.load('700 30px Tajawal')}catch(e){}
  const W=1080,pad=110,maxw=W-2*pad,fs=60,lh=120;
  const c=document.createElement('canvas'),x=c.getContext('2d');
  const txt=ayahText(a)+' \uFD3F'+ad(a.n)+'\uFD3E';
  x.font=fs+'px "Amiri Quran"';x.direction='rtl';
  const words=txt.split(' '),lines=[];let ln='';
  for(const w of words){const t=ln?ln+' '+w:w;if(x.measureText(t).width>maxw&&ln){lines.push(ln);ln=w}else ln=t}
  if(ln)lines.push(ln);
  const H=Math.max(1080,330+lines.length*lh+230);c.width=W;c.height=H;
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0b4535');g.addColorStop(1,'#0f5b46');
  x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='#d9b24c';x.lineWidth=4;x.strokeRect(40,40,W-80,H-80);x.lineWidth=1.5;x.strokeRect(54,54,W-108,H-108);
  x.direction='rtl';x.textAlign='center';x.fillStyle='#d9b24c';x.font='56px "Amiri Quran"';x.fillText('سورة '+surahOf(a.s).a,W/2,170);x.fillStyle='#ffffffc0';x.font='30px Tajawal';{const sx=surahOf(a.s);x.fillText((sx.k?'مكية':'مدنية')+' · ترتيبها '+ad(sx.n)+' · آياتها '+ad(sx.c)+' · نزولها '+ad(sx.o),W/2,225)}x.fillStyle='#d9b24c';
  x.fillStyle='#fffdf7';x.font=fs+'px "Amiri Quran"';
  const top=330+(H-330-230-lines.length*lh)/2;
  lines.forEach((l,i)=>x.fillText(l,W/2,top+i*lh));
  x.fillStyle='#d9b24c';x.font='700 32px Tajawal';x.fillText('حياتنا في ديننا',W/2,H-130);
  x.fillStyle='#ffffffb0';x.font='26px Tajawal';x.fillText('المصحف مجانًا بدون إعلانات · hayatna-fi-dinna.github.io/quran',W/2,H-85);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));
  const f=new File([blob],`quran-${a.s}-${a.n}.png`,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:`${surahOf(a.s).a}: ${ad(a.n)}`});return}catch(e){if(e.name==='AbortError')return}}
  const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=f.name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
  toast('تم حفظ الصورة');
}
async function shareTextAyah(a){
  const t=shareMsg(a);
  if(navigator.share){try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(t);toast('تم نسخ الآية')}catch(e){toast('تعذر المشاركة على هذا الجهاز')}
}
const curAyah=()=>sel&&AY.get(sel.s+':'+sel.n)||cur[0];
$('shBtn').onclick=()=>{const x=curAyah();$('shTitle').textContent=`${surahOf(x.s).a} · آية ${ad(x.n)}`;open('share')};
$('shTxt').onclick=()=>{gc('event/share-text','Share text');shareTextAyah(curAyah())};
const cpb=$('cpBtn');if(cpb)cpb.onclick=async()=>{const x=curAyah(),t=shareMsg(x);
  try{await navigator.clipboard.writeText(t);toast('تم نسخ الآية')}
  catch(e){const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('تم نسخ الآية')}catch(_){toast('تعذر النسخ على هذا الجهاز')}ta.remove()}};
$('shImg').onclick=()=>{gc('event/share-image','Share image');shareImage(curAyah())};
/* settings */
$('sReciter').innerHTML=Object.entries(RECITERS).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join('');
function bind(id,key,type){const e=$(id);
  if(type==='c')e.checked=!!S[key];else e.value=S[key];
  e.onchange=e.oninput=()=>{S[key]=type==='c'?e.checked:(type==='n'?+e.value:e.value);save();applyPrefs()};}
bind('sReciter','rec');bind('sTj','tj','c');bind('sEn','en','c');bind('sTf','tf','c');bind('sRep','rep','c');bind('sSize','size','n');bind('sTg','tg','n');$('sTg').addEventListener('change',()=>render());bind('sTheme','theme');
$('sReciter').addEventListener('change',()=>{if(playing&&sel)playAyah(sel.s,sel.n,false)});
$('posBtn').onclick=()=>{if(!S.pos){toast('لم تحدد موضع قراءة بعد');return}closeAll();go(S.pos.p,{ayah:{s:S.pos.s,n:S.pos.n},jump:true})};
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
  try{await fetch('qdata.json');await fetch('search.json')}catch(e){}
  b.disabled=false;toast(ok>=604?'تم تحميل المصحف كاملًا للقراءة بدون إنترنت':'تعذر تحميل بعض الصفحات، حاول مرة أخرى',3500);
};
addEventListener('appinstalled',()=>gc('event/pwa-installed','PWA installed'));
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
/* ===== v10.2: الورد اليومي والأذكار ودعاء الختم ===== */
const WK='hfd-wird';
const IS_APK=location.hostname==='appassets.local';
const todayStr=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
const addDays=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return todayStr(d)};
let W=null;try{W=JSON.parse(localStorage.getItem(WK)||'null')}catch(e){}
const wsave=()=>{try{localStorage.setItem(WK,JSON.stringify(W))}catch(e){}if(W)syncSW()};
/* خطة الأيام: كل يوم له مدى صفحات */
function planRanges(p){
  const r=[];
  if(p.mode==='juz'){for(let j=1;j<=30;j++){const s=META.juz[j][0],e=j<30?META.juz[j+1][0]-1:604;r.push([s,e])}return r}
  if(p.mode==='ppd'){for(let s=1;s<=604;s+=p.ppd)r.push([s,Math.min(604,s+p.ppd-1)]);return r}
  for(let k=1;k<=p.days;k++)r.push([Math.floor((k-1)*604/p.days)+1,Math.floor(k*604/p.days)]);
  return r;
}
function wState(){
  if(!W)return null;
  const R=planRanges(W),t=todayStr(),idx=Math.max(0,dayDiff(W.start,t));
  const last=R.length-1,di=Math.min(idx,last);
  const through=W.through||0,doneToday=!!(W.done&&W.done[t]);
  const finished=through>=604;
  const target=R[di][1];
  const from=Math.min(604,through+1);
  const prevEnd=idx>0?R[Math.min(idx,last)-1][1]:0;
  const lateBy=doneToday?0:Math.max(0,prevEnd-through);
  const upTo=doneToday?R[Math.min(idx+1,last)][1]:(idx>last?604:target);
  return {R,t,idx,di,days:R.length,through,doneToday,finished,from,to:Math.max(from,upTo),lateBy,over:idx>last&&!finished};
}
function streak(){
  if(!W||!W.done)return 0;let n=0,d=todayStr();
  if(!W.done[d])d=addDays(d,-1);
  while(W.done[d]){n++;d=addDays(d,-1)}return n;
}
function juzOf(p){let j=1;for(let i=1;i<=30;i++)if(META.juz[i][0]<=p)j=i;return j}
async function pgLabel(p){
  const d=await getPage(p),a=d[0];return {sur:surahOf(a.s).a,n:a.n,juz:juzOf(p)}
}
async function portionText(from,to){
  const [a,b]=await Promise.all([pgLabel(from),pgLabel(to)]);
  const cnt=to-from+1;
  return {cnt,a,b,line:`من صفحة ${ad(from)} (${a.sur}، آية ${ad(a.n)}) إلى صفحة ${ad(to)} (${b.sur}، آية ${ad(b.n)})`,
    short:`ورد اليوم: ${ad(cnt)} ${cnt<=10?'صفحات':'صفحة'}، من صفحة ${ad(from)} إلى ${ad(to)}`}
}
/* واجهة */
let wTab='w',AD=null;
async function loadAD(){if(!AD)AD=await (await fetch('adhkar.json')).json();return AD}
const wsh=$('wird');
function openWird(t){wTab=t||wTab;open('wird');renderWird()}
document.querySelectorAll('#wtabs button').forEach(b=>b.onclick=()=>{wTab=b.dataset.t;renderWird()});
$('btnWird').onclick=()=>openWird('w');
async function renderWird(){
  document.querySelectorAll('#wtabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===wTab));
  const v=$('wbody');
  if(wTab==='w')v.innerHTML=await wirdHTML();
  else if(wTab==='m'||wTab==='e')v.innerHTML=await adhkarHTML(wTab);
  else v.innerHTML=await duaHTML();
  v.scrollTop=0;
}
const GOALS=[['30','ختمة في ٣٠ يومًا (جزء كل يوم)'],['15','ختمة في ١٥ يومًا'],['10','ختمة في ١٠ أيام'],['7','ختمة في أسبوع'],['60','ختمة في ٦٠ يومًا'],['c','عدد صفحات يومي أختاره']];
async function wirdHTML(){
  if(!W){
    return `<p class="hint">اختر هدف ختمتك، ويحسب التطبيق وردك كل يوم، ويتابع تقدمك وأيام الاستمرار على جهازك فقط (بدون حساب وبدون إنترنت).</p>
    <div class="wgoals">${GOALS.map(([k,t])=>`<button class="chip wg" data-g="${k}">${t}</button>`).join('')}</div>
    <label class="row" id="wcust" hidden><span>عدد الصفحات يوميًا</span><input type="number" id="wppd" min="1" max="100" value="5" inputmode="numeric" style="width:80px;font:inherit;padding:6px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)"></label>
    <button class="btn" id="wstart" disabled>ابدأ الورد من اليوم</button>`;
  }
  const st=wState(),pt=await portionText(st.from,st.to),sk=streak();
  const pct=Math.round(Math.min(604,st.through)/604*100);
  let h='';
  if(st.finished){
    h+=`<div class="wcard ok"><b>🎉 ما شاء الله، أتممت الختمة</b><p>تقبل الله منك. اقرأ دعاء ختم القرآن، ثم ابدأ ختمة جديدة متى شئت.</p><button class="btn" data-w="dua">دعاء ختم القرآن</button><button class="btn alt" data-w="again">ابدأ ختمة جديدة</button></div>`;
  }else{
    h+=`<div class="wcard${st.doneToday?' ok':''}"><small>وردك اليوم · اليوم ${ad(Math.min(st.idx+1,st.days))} من ${ad(st.days)}</small>
    ${st.doneToday?`<b>✓ أتممت ورد اليوم</b><p>أحسنت. وردك القادم ${pt.line}.</p>`:`<b>${ad(pt.cnt)} ${pt.cnt<=10?'صفحات':'صفحة'}</b><p>${pt.line}.</p>${st.lateBy>0?`<p class="late">منها ${ad(st.lateBy)} ${st.lateBy<=10?'صفحات':'صفحة'} متأخرة من الأيام السابقة.</p>`:''}`}
    ${st.doneToday?'':`<button class="btn" data-w="read">ابدأ القراءة من صفحة ${ad(st.from)}</button><button class="btn alt" data-w="done">تمّ ورد اليوم ✓</button>`}
    ${st.doneToday&&W.done[st.t]&&st.through<604?`<button class="btn alt" data-w="read">اقرأ زيادة</button>`:''}</div>`;
  }
  h+=`<div class="wstats"><div><b>${ad(sk)}</b><small>أيام متتالية</small></div><div><b>${ad(pct)}٪</b><small>من الختمة</small></div><div><b>${ad(W.khatmas||0)}</b><small>ختمات مكتملة</small></div></div>
  <div class="prog" style="display:block"><i style="width:${pct}%"></i></div>
  <p class="hint">تقدمك: ${ad(Math.min(604,st.through))} من ٦٠٤ صفحة.</p>
  <h4 class="wh">تذكير بالورد</h4>${reminderHTML()}
  <button class="btn alt" data-w="reset">تغيير الخطة أو البدء من جديد</button>`;
  return h;
}
function reminderHTML(){
  const r=W.rem||{on:false,time:'06:00'};
  const sup=!IS_APK&&('Notification' in window);
  let note='';
  if(IS_APK)note='في تطبيق الأندرويد لا تعمل إشعارات الويب. افتح التطبيق وسيظهر لك ورد اليوم في أعلى الشاشة. للتذكير الدائم افتح نسخة الويب من متصفح كروم (hayatna-fi-dinna.github.io/quran) وثبّتها، أو أضف تذكير ورد التقويم من هناك.';
  else if(!sup)note='متصفحك لا يدعم الإشعارات. استخدم «تذكير في التقويم» بالأسفل، وسيظهر لك ورد اليوم أيضًا في أعلى الشاشة عند فتح التطبيق.';
  else if(Notification.permission==='denied')note='الإشعارات محظورة لهذا الموقع في المتصفح. فعّلها من إعدادات الموقع، أو استخدم «تذكير في التقويم».';
  else note='الإشعار يصل في الوقت المحدد بشرط أن يكون التطبيق مفتوحًا (ولو في الخلفية) أو مثبّتًا على الشاشة الرئيسية في أندرويد/كروم. المتصفح لا يسمح بإشعار مضمون والتطبيق مغلق تمامًا، وعلى الآيفون لا تتوفر هذه الميزة بدون خادم. لتذكير مضمون على أي جهاز استخدم «تذكير في التقويم».';
  return `<label class="row"><span>وقت التذكير</span><input type="time" id="wtime" value="${r.time}" style="font:inherit;padding:6px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)"></label>
  ${sup?`<label class="row"><span>إشعار على هذا الجهاز</span><input type="checkbox" id="won" ${r.on&&Notification.permission==='granted'?'checked':''}></label>`:''}
  ${IS_APK?'':'<button class="btn alt" data-w="ics">تذكير في التقويم (ملف .ics)</button>'}
  <p class="hint">${note}</p>`;
}
async function adhkarHTML(w){
  const d=await loadAD(),t=todayStr();
  let C={};try{C=JSON.parse(localStorage.getItem('hfd-adhkar')||'{}')}catch(e){}
  if(C.d!==t)C={d:t};
  const list=d.adhkar.filter(a=>a.w===w);
  const done=list.filter(a=>(C[a.id]||0)>=a.c).length;
  return `<p class="hint">${w==='m'?'وقتها من الفجر إلى ما بعد شروق الشمس، ويمتد إلى الضحى.':'وقتها من العصر إلى المغرب، ويمتد إلى ما بعد العشاء. وآخر القائمة أذكار النوم.'} اضغط على العداد عند كل مرة. صحيح فقط، مع مصدر كل ذكر.</p>
  <div class="wstats"><div><b>${ad(done)} / ${ad(list.length)}</b><small>أذكار مكتملة اليوم</small></div></div>`+
  list.map(a=>{const n=C[a.id]||0,fin=n>=a.c;
    return `<div class="dk${fin?' fin':''}" data-id="${a.id}"><div class="dkh">${esc(a.h)}</div><div class="dkt" lang="ar">${esc(a.t).replace(/\n/g,'<br>')}</div>
    <div class="dkf"><button class="cnt" data-add="${a.id}" aria-label="عد">${fin?'✓':ad(n)+' / '+ad(a.c)}</button><button class="chip" data-rst="${a.id}">إعادة</button></div>
    <small class="dks">${esc(a.s)}${a.n?' · '+esc(a.n):''}</small></div>`}).join('')+
  `<p class="hint">التفاصيل والمصادر في «المصادر والتراخيص».</p>`;
}
async function duaHTML(){
  const d=await loadAD();
  return `<div class="wcard"><b>دعاء ختم القرآن</b><p>لا نعرف دعاءً بلفظ مخصوص ثبت عن النبي ﷺ لختم القرآن، ولا نذكر نصًّا غير صحيح. الدعاء عند الختم مستحب، وهذه أدعية ثابتة من القرآن والسنة الصحيحة يدعو بها القارئ بما يشاء.</p></div>`+
  d.duas.map(a=>`<div class="dk"><div class="dkh">${esc(a.h)}</div><div class="dkt" lang="ar">${esc(a.t)}</div><div class="dkf"><button class="chip" data-cp="${a.id}">نسخ</button></div><small class="dks">${esc(a.s)}${a.n?' · '+esc(a.n):''}</small></div>`).join('')+
  `<p class="hint">يمكنك أيضًا الدعاء بما تحب بعد هذه الأدعية.</p>`;
}
$('wbody').onclick=async e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.classList.contains('wg')){
    document.querySelectorAll('.wg').forEach(x=>x.classList.toggle('on',x===t));
    $('wcust').hidden=t.dataset.g!=='c';$('wstart').disabled=false;$('wstart').dataset.g=t.dataset.g;return}
  if(t.id==='wstart'){
    const g=t.dataset.g;const p={start:todayStr(),through:0,done:{},khatmas:0,rem:{on:false,time:'06:00'}};
    if(g==='30')p.mode='juz';else if(g==='c'){p.mode='ppd';p.ppd=Math.max(1,Math.min(100,+$('wppd').value||5))}else{p.mode='days';p.days=+g}
    let kp={};try{kp=JSON.parse(localStorage.getItem('hfd-wird-keep')||'{}')}catch(e){}
    p.khatmas=kp.k||0;if(kp.rem)p.rem=kp.rem;
    W=p;wsave();toast('بدأت خطتك، بالتوفيق');renderWird();renderBar();return}
  const w=t.dataset.w;
  if(w==='read'){const st=wState();closeAll();await go(st.from);return}
  if(w==='done'){const st=wState();W.through=Math.max(W.through||0,st.to);W.done[st.t]=true;
    if(W.through>=604){W.khatmas=(W.khatmas||0)+1}
    wsave();toast('تقبل الله منك');renderWird();renderBar();return}
  if(w==='dua'){wTab='d';renderWird();return}
  if(w==='again'||w==='reset'){
    if(w==='reset'&&t.dataset.arm!=='1'){t.dataset.arm='1';t.textContent='اضغط مرة أخرى لحذف الخطة والتقدم';return}
    try{localStorage.setItem('hfd-wird-keep',JSON.stringify({k:w==='again'?(W.khatmas||0):0,rem:W.rem}))}catch(e){}
    W=null;try{localStorage.removeItem(WK)}catch(e){}clearTimeout(wT);renderWird();renderBar();syncSW();return}
  if(w==='ics'){dlICS();return}
  if(t.dataset.add){
    const d=await loadAD();let C={};try{C=JSON.parse(localStorage.getItem('hfd-adhkar')||'{}')}catch(e){}
    const tt=todayStr();if(C.d!==tt)C={d:tt};
    const a=d.adhkar.find(x=>x.id===t.dataset.add);C[a.id]=Math.min(a.c,(C[a.id]||0)+1);
    try{localStorage.setItem('hfd-adhkar',JSON.stringify(C))}catch(e){}
    const card=t.closest('.dk');if(C[a.id]>=a.c){card.classList.add('fin');t.textContent='✓';if(navigator.vibrate)navigator.vibrate(30)}else t.textContent=ad(C[a.id])+' / '+ad(a.c);
    const done=d.adhkar.filter(x=>x.w===a.w&&(C[x.id]||0)>=x.c).length;
    const sb=document.querySelector('#wbody .wstats b');if(sb)sb.textContent=ad(done)+' / '+ad(d.adhkar.filter(x=>x.w===a.w).length);return}
  if(t.dataset.rst){
    let C={};try{C=JSON.parse(localStorage.getItem('hfd-adhkar')||'{}')}catch(e){}
    delete C[t.dataset.rst];try{localStorage.setItem('hfd-adhkar',JSON.stringify(C))}catch(e){}renderWird();return}
  if(t.dataset.cp){
    const d=await loadAD();const a=d.duas.find(x=>x.id===t.dataset.cp);
    try{await navigator.clipboard.writeText(a.t+'\n'+a.s);toast('تم النسخ')}catch(err){toast('تعذر النسخ')}}
};
$('wbody').onchange=async e=>{
  if(e.target.id==='wtime'){W.rem=W.rem||{on:false,time:'06:00'};W.rem.time=e.target.value||'06:00';wsave();armTimer()}
  if(e.target.id==='won'){
    W.rem=W.rem||{on:false,time:$('wtime').value||'06:00'};
    if(e.target.checked){
      let p=Notification.permission;if(p==='default')try{p=await Notification.requestPermission()}catch(err){}
      if(p==='granted'){W.rem.on=true;W.lastNotified=todayStr();toast('تم تفعيل الإشعار');wsave();armTimer();regPeriodic()}
      else{W.rem.on=false;e.target.checked=false;toast('لم يتم السماح بالإشعارات');renderWird()}
    }else{W.rem.on=false;wsave();armTimer()}
  }
};
/* شريط الورد أعلى الشاشة */
function renderBar(){
  const b=$('wbar');if(!b)return;
  if(!W){b.hidden=true;return}
  const st=wState();
  if(st.finished||st.doneToday){b.hidden=true;return}
  portionText(st.from,st.to).then(p=>{b.hidden=false;b.textContent='وردك اليوم: '+p.short.replace('ورد اليوم: ','')+' · اضغط للبدء'});
}
$('wbar').onclick=()=>openWird('w');
/* الإشعارات */
let wT=null;
async function notifyNow(){
  const st=wState();if(!st||st.finished||st.doneToday)return false;
  if(!('Notification' in window)||Notification.permission!=='granted')return false;
  const p=await portionText(st.from,st.to);
  try{
    const reg=await navigator.serviceWorker.getRegistration();
    const o={body:p.line,icon:'icons/icon-192.png',tag:'wird-'+st.t,lang:'ar',dir:'rtl',data:{u:location.pathname}};
    if(reg)await reg.showNotification('وردك اليوم من القرآن',o);else new Notification('وردك اليوم من القرآن',o);
    W.lastNotified=st.t;wsave();return true;
  }catch(e){return false}
}
function armTimer(){
  clearTimeout(wT);
  if(!W||!W.rem||!W.rem.on||IS_APK)return;
  const [h,m]=W.rem.time.split(':').map(Number);const n=new Date();const at=new Date();at.setHours(h,m,0,0);
  if(at<=n){ // فات الوقت: أرسل مرة واحدة اليوم إن لم يُرسل ولم يتم الورد
    if(W.lastNotified!==todayStr())notifyNow();
    at.setDate(at.getDate()+1)}
  wT=setTimeout(()=>{notifyNow().then(armTimer)},Math.min(at-n,2147000000));
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){armTimer();renderBar()}});
/* خدمة الخلفية (إن توفرت) */
function syncSW(){
  try{
    if(!('caches' in window)||!W)return;
    const days={};const st=wState();if(!st)return;
    const R=st.R;let thr=W.through||0;
    for(let i=0;i<14;i++){const d=addDays(todayStr(),i),ix=dayDiff(W.start,d);if(ix<0||ix>=R.length)continue;
      const f=Math.min(604,(i===0?thr:R[Math.max(0,ix-1)][1])+1),t=R[ix][1];if(f<=t)days[d]=`${ad(t-f+1)} صفحة، من صفحة ${ad(f)} إلى ${ad(t)}`}
    caches.open('hfd-wird-state').then(c=>c.put('wird.json',new Response(JSON.stringify({time:W.rem&&W.rem.on?W.rem.time:null,days,done:W.done||{}}))))
  }catch(e){}
}
async function regPeriodic(){
  try{const reg=await navigator.serviceWorker.ready;if('periodicSync' in reg)await reg.periodicSync.register('hfd-wird',{minInterval:6*3600*1000})}catch(e){}
}
/* تذكير التقويم */
function dlICS(){
  if(!W)return;const st=wState();const R=st.R;const time=(W.rem&&W.rem.time||'06:00').replace(':','')+'00';
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Hayatna Fi Dinna//Wird//AR','CALSCALE:GREGORIAN'];
  const esc2=s=>s.replace(/[\\,;]/g,x=>'\\'+x);
  const t0=todayStr();
  for(let k=Math.max(0,st.idx);k<R.length;k++){
    const d=addDays(W.start,k).replace(/-/g,'');
    const [a,b]=R[k];
    L.push('BEGIN:VEVENT','UID:wird-'+d+'-'+k+'@hayatna-fi-dinna','DTSTAMP:'+t0.replace(/-/g,'')+'T000000Z','DTSTART:'+d+'T'+time,'DURATION:PT15M',
      'SUMMARY:'+esc2('وردك اليوم من القرآن: صفحات '+a+' إلى '+b),'DESCRIPTION:'+esc2('وردك اليوم: من صفحة '+a+' إلى صفحة '+b+' (حياتنا في ديننا)'),
      'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc2('وردك اليوم من القرآن: صفحات '+a+' إلى '+b),'TRIGGER:PT0M','END:VALARM','END:VEVENT');
  }
  L.push('END:VCALENDAR');
  const blob=new Blob([L.join('\r\n')],{type:'text/calendar;charset=utf-8'});
  const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download='wird.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
  toast(IS_APK?'إن لم يبدأ التنزيل في التطبيق، افتح الموقع من المتصفح لتنزيل التذكير':'تم تجهيز ملف التذكير، افتحه ليضاف إلى تقويمك',4000);
}

/* ===== v11.8d: الصلاة — المواقيت والقبلة والتنبيه ===== */
const CITIES=[["قطور","الغربية",30.9779,30.9551],["سملّا","الغربية",30.9168,30.9944],["طنطا","الغربية",30.7834,30.9983],["المحلة الكبرى","الغربية",30.9724,31.1683],["كفر الزيات","الغربية",30.8206,30.8158],["زفتى","الغربية",30.7153,31.2471],["بسيون","الغربية",30.9417,30.8177],["السنطة","الغربية",30.729,31.1191],["القاهرة","القاهرة",30.0444,31.2357],["الجيزة","الجيزة",29.9871,31.2118],["الإسكندرية","الإسكندرية",31.1992,29.8952],["بنها","القليوبية",30.4625,31.1841],["الزقازيق","الشرقية",30.5853,31.5035],["المنصورة","الدقهلية",31.0376,31.3865],["كفر الشيخ","كفر الشيخ",31.3815,30.8514],["شبين الكوم","المنوفية",30.5545,31.0098],["دمنهور","البحيرة",31.0375,30.4711],["الإسماعيلية","الإسماعيلية",30.6044,32.2771],["بورسعيد","بورسعيد",31.2632,32.3055],["السويس","السويس",29.9745,32.5371],["دمياط","دمياط",31.4167,31.8214],["الفيوم","الفيوم",29.3074,30.84],["بني سويف","بني سويف",29.073,31.0983],["المنيا","المنيا",28.2125,30.9124],["أسيوط","أسيوط",27.1833,31.1854],["سوهاج","سوهاج",26.7625,32.091],["قنا","قنا",26.2408,32.9084],["الأقصر","الأقصر",25.7021,32.6472],["أسوان","أسوان",24.0911,32.8973],["الغردقة","البحر الأحمر",27.2226,33.8307],["مرسى مطروح","مطروح",31.3529,27.2395],["العريش","شمال سيناء",31.1515,33.8311],["طور سيناء","جنوب سيناء",28.2417,33.6236],["الخارجة","الوادي الجديد",25.4419,30.5581],["حلوان","القاهرة",29.85,31.3333],["السادس من أكتوبر","الجيزة",29.9723,30.9409],["الشيخ زايد","الجيزة",30.0453,30.9798]];
const PN={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
const PORDER=['fajr','sunrise','dhuhr','asr','maghrib','isha'],PRAY=['fajr','dhuhr','asr','maghrib','isha'];
const PDEF={i:0,lat:30.9779,lon:30.9551,nm:'قطور',auto:false,n:{on:false,p:'fajr',lead:0}};
if(!S.pr||typeof S.pr!=='object')S.pr=JSON.parse(JSON.stringify(PDEF));
if(!S.pr.n)S.pr.n=JSON.parse(JSON.stringify(PDEF.n));
const D2R=Math.PI/180,R2D=180/Math.PI;
function pJD(y,m,d){if(m<=2){y-=1;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function pSun(J){const Dd=J-2451545.0;
  const g=(357.529+0.98560028*Dd)*D2R,q=280.459+0.98564736*Dd;
  const L=(q+1.915*Math.sin(g)+0.020*Math.sin(2*g))*D2R,e=(23.439-0.00000036*Dd)*D2R;
  const decl=Math.asin(Math.sin(e)*Math.sin(L))*R2D;
  const RA=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))*R2D;
  return {decl,eqt:((((q-RA+180)%360)+360)%360-180)/15}}
function pTimes(lat,lon,date){
  const Y=date.getFullYear(),M=date.getMonth()+1,D=date.getDate();
  const J0=pJD(Y,M,D),FA=19.5,IA=17.5;
  const noon=J=>{const s=pSun(J);return 12-lon/15-s.eqt};
  let n=noon(J0);for(let i=0;i<3;i++)n=noon(J0+n/24);
  const dec=h=>pSun(J0+h/24).decl;
  const ha=(h,alt)=>{const d=dec(h);const c=(Math.sin(alt*D2R)-Math.sin(lat*D2R)*Math.sin(d*D2R))/(Math.cos(lat*D2R)*Math.cos(d*D2R));return Math.acos(Math.max(-1,Math.min(1,c)))*R2D/15};
  let f=n-ha(n,-FA),sr=n-ha(n,-0.833),mg=n+ha(n,-0.833),ish=n+ha(n,-IA);
  for(let i=0;i<2;i++){f=n-ha(f,-FA);sr=n-ha(sr,-0.833);mg=n+ha(mg,-0.833);ish=n+ha(ish,-IA)}
  let a=n+ha(n,Math.atan(1/(1+Math.tan(Math.abs(lat-dec(n))*D2R)))*R2D);
  for(let i=0;i<2;i++){const dd=dec(a);a=n+ha(a,Math.atan(1/(1+Math.tan(Math.abs(lat-dd)*D2R)))*R2D)}
  const base=Date.UTC(Y,M-1,D),mk=h=>new Date(base+h*3600000);
  return {fajr:mk(f),sunrise:mk(sr),dhuhr:mk(n),asr:mk(a),maghrib:mk(mg),isha:mk(ish)};
}
function pToday(){return pTimes(S.pr.lat,S.pr.lon,new Date())}
function pNext(){
  const t=pToday(),now=Date.now();
  for(const k of PRAY)if(t[k].getTime()>now)return {k,at:t[k],tomorrow:false};
  const d=new Date();d.setDate(d.getDate()+1);
  return {k:'fajr',at:pTimes(S.pr.lat,S.pr.lon,d).fajr,tomorrow:true};
}
const p2=n=>String(n).padStart(2,'0');
function pT(d){let h=d.getHours(),m=d.getMinutes(),ap=h<12?'ص':'م',hh=h%12;if(hh===0)hh=12;return ad(hh)+':'+ad(p2(m))+' '+ap}
function pLeft(ms){if(ms<0)ms=0;const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;
  if(h)return ad(h)+' س '+ad(m)+' د';if(m)return ad(m)+' د '+ad(ss)+' ث';return ad(ss)+' ث'}
function pQibla(lat,lon){const p1=lat*D2R,p2v=21.4225*D2R,dl=(39.8262-lon)*D2R;
  const y=Math.sin(dl),x=Math.cos(p1)*Math.tan(p2v)-Math.sin(p1)*Math.cos(dl);
  return (Math.atan2(y,x)*R2D+360)%360}
function pDist(lat,lon){const R=6371,p1=lat*D2R,p2v=21.4225*D2R,dl=(39.8262-lon)*D2R,dp=p2v-p1;
  const a=Math.sin(dp/2)**2+Math.cos(p1)*Math.cos(p2v)*Math.sin(dl/2)**2;
  return Math.round(2*R*Math.asin(Math.sqrt(a)))}
let prTab='t',prHead=null;
const pDeg=n=>'<bdi dir="ltr">'+ad(n)+'°</bdi>';
function prTimesHTML(){
  const t=pToday(),nx=pNext();
  const opts=CITIES.map((c,i)=>`<option value="${i}"${i===S.pr.i&&!S.pr.auto?' selected':''}>${esc(c[0])} — ${esc(c[1])}</option>`).join('');
  const rows=PORDER.map(k=>`<div class="pi${(k===nx.k&&!nx.tomorrow)?' on':''}"><span>${PN[k]}</span><b>${pT(t[k])}</b></div>`).join('');
  return `<div class="prow"><select id="pcity">${opts}</select><button class="chip on" id="pgeo">موقعي</button></div>
  <div class="pnext"><small>الصلاة الجاية${nx.tomorrow?' (بكرة)':''}</small><b>${PN[nx.k]}</b><i>${pT(nx.at)}</i><span id="pcnt">بعد ${pLeft(nx.at-Date.now())}</span></div>
  <div class="plist">${rows}</div>
  <p class="hint">المواقيت بتتحسب على جهازك بدون إنترنت، بطريقة الهيئة المصرية العامة للمساحة (الفجر ${pDeg('١٩٫٥')} والعشاء ${pDeg('١٧٫٥')}، والعصر على مذهب الشافعي). ممكن تفرق دقيقة عن تقويم دار الإفتاء.</p>`;
}
function prQiblaHTML(){
  const q=pQibla(S.pr.lat,S.pr.lon),dist=pDist(S.pr.lat,S.pr.lon);
  return `<div class="qwrap"><div class="qdial"><div class="qrose" id="qrose">
      <span class="qc n">ش</span><span class="qc e">ق</span><span class="qc s">ج</span><span class="qc w">غ</span>
      <i class="qneed" id="qneed" style="transform:rotate(${q.toFixed(1)}deg)"></i></div></div>
    <div class="qinfo"><b id="qdeg">${pDeg(Math.round(q))}</b><small>القبلة من الشمال · ${ad(dist)} كم للكعبة</small></div></div>
  <div class="qstat" id="qstat">اضغط «تشغيل البوصلة» ووجّه أعلى الموبايل ناحية العلامة.</div>
  <button class="btn" id="qstart">تشغيل البوصلة</button>
  <p class="hint">لو البوصلة مش متاحة أو مش ثابتة، استخدم الزاوية: <b>${pDeg(Math.round(q))}</b> من الشمال (يعني في اتجاه الجنوب الشرقي). البوصلة المغناطيسية في الموبايل بتحتاج معايرة: حرّك الجهاز على شكل رقم ٨ كذا مرة وابعد عن المعادن.</p>`;
}
function prNotifHTML(){
  const n=S.pr.n,perm=('Notification' in window)?Notification.permission:'none';
  const po=PRAY.map(k=>`<option value="${k}"${n.p===k?' selected':''}>${PN[k]}</option>`).join('');
  const lo=[[0,'عند الأذان'],[10,'قبل ١٠ دقايق'],[15,'قبل ١٥ دقيقة'],[30,'قبل ٣٠ دقيقة']].map(x=>`<option value="${x[0]}"${n.lead===x[0]?' selected':''}>${x[1]}</option>`).join('');
  let stat='',btn='';
  if(perm==='none'){stat='المتصفح ده مش بيدعم إشعارات الويب.';}
  else if(perm==='denied'){stat='الإشعارات متقفلة من إعدادات المتصفح. اضغط علامة القفل جنب العنوان، اسمح بالإشعارات، وبعدين ارجع هنا.';}
  else if(n.on&&perm==='granted'){stat='التنبيه مفعّل: '+PN[n.p]+(n.lead?' قبل الأذان بـ'+ad(n.lead)+' دقيقة':' عند الأذان')+'.';btn='<button class="btn alt" id="nOff">إيقاف التنبيه</button>';}
  else{stat='التنبيه متوقف.';btn='<button class="btn" id="nOn">تفعيل التنبيه</button>';}
  return `<label class="row"><span>الصلاة</span><select id="nP">${po}</select></label>
   <label class="row"><span>وقت التنبيه</span><select id="nL">${lo}</select></label>
   <p class="pstat">${stat}</p>${btn}
   <p class="hint">التنبيه بيشتغل والتطبيق مفتوح أو في الخلفية. لو قفلت التطبيق أو المتصفح خالص، التنبيه مش هيوصل — ده محتاج سيرفر إشعارات أو تطبيق الأندرويد. وعلى الآيفون إشعارات الويب بتشتغل بس لو التطبيق مضاف للشاشة الرئيسية (iOS 16.4+).</p>`;
}
function renderPrayer(){
  document.querySelectorAll('#ptabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===prTab));
  const b=$('pbody');if(!b)return;
  b.innerHTML=prTab==='t'?prTimesHTML():prTab==='q'?prQiblaHTML():prNotifHTML();
  wirePrayer();
}
function geoPrayer(){
  if(!navigator.geolocation)return toast('جهازك مش بيدعم تحديد الموقع');
  toast('جارٍ تحديد موقعك…',1600);
  navigator.geolocation.getCurrentPosition(p=>{
    const lat=+p.coords.latitude.toFixed(4),lon=+p.coords.longitude.toFixed(4);
    let best=0,bd=1e9;CITIES.forEach((c,i)=>{const d=(c[2]-lat)**2+((c[3]-lon)*0.85)**2;if(d<bd){bd=d;best=i}});
    S.pr={...S.pr,i:best,lat,lon,nm:'موقعي ('+CITIES[best][0]+')',auto:true};
    save();renderPrayer();updatePrayerMini();toast('تم تحديد موقعك');
  },e=>toast('تعذر تحديد موقعك — اختار مدينتك من اللستة',3000),{timeout:12000,maximumAge:600000});
}
async function startCompass(){
  const st=$('qstat');
  const h=e=>{
    let hd=null;
    if(typeof e.webkitCompassHeading==='number'&&!isNaN(e.webkitCompassHeading))hd=e.webkitCompassHeading;
    else if(typeof e.alpha==='number')hd=360-e.alpha;
    if(hd==null)return;
    prHead=(hd+360)%360;
    const rose=$('qrose');if(rose)rose.style.transform='rotate('+(-prHead).toFixed(1)+'deg)';
    if(st)st.textContent='البوصلة شغالة — وجّه أعلى الموبايل ناحية العلامة الذهبية.';
  };
  window.addEventListener('deviceorientationabsolute',h,true);
  window.addEventListener('deviceorientation',h,true);
  if(st)st.textContent='جارٍ تشغيل البوصلة…';
  try{
    if(typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission){
      const r=await DeviceOrientationEvent.requestPermission();
      if(r!=='granted'&&st)st.textContent='لم يتم السماح بالوصول للبوصلة — استخدم الزاوية الرقمية.';
    }
  }catch(e){}
  setTimeout(()=>{if(prHead===null&&st)st.textContent='مفيش بوصلة على الجهاز ده — استخدم الزاوية الرقمية تحت.'},2200);
}
function fireNotif(title,body){
  const opt={body,icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'hfd-prayer',renotify:true,dir:'rtl',lang:'ar'};
  if(navigator.serviceWorker&&navigator.serviceWorker.ready){
    navigator.serviceWorker.ready.then(r=>r.showNotification(title,opt)).catch(()=>{try{new Notification(title,opt)}catch(e){}});
  }else{try{new Notification(title,opt)}catch(e){}}
}
function checkNotify(){
  const n=S.pr.n;if(!n||!n.on)return;
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  const at=pToday()[n.p];if(!at)return;
  const when=at.getTime()-n.lead*60000,now=Date.now();
  const key=new Date().toDateString()+'|'+n.p+'|'+n.lead;
  let last='';try{last=localStorage.getItem('hfd-notif-last')||''}catch(e){}
  if(now>=when&&now-when<6*60000&&last!==key){
    try{localStorage.setItem('hfd-notif-last',key)}catch(e){}
    fireNotif('حان وقت '+PN[n.p],(n.lead?'بعد '+ad(n.lead)+' دقيقة · ':'')+PN[n.p]+' '+pT(at));
  }
}
function updatePrayerMini(){
  const el=$('prayerMini');if(!el)return;
  const nx=pNext();
  el.textContent=PN[nx.k]+' '+pT(nx.at)+' · بعد '+pLeft(nx.at-Date.now());
}
function updateCountdown(){
  const el=$('pcnt');if(!el)return;
  const nx=pNext();
  el.textContent='بعد '+pLeft(nx.at-Date.now());
}
function wirePrayer(){
  const sel=$('pcity');
  if(sel)sel.onchange=()=>{const i=+sel.value;S.pr={...S.pr,i,lat:CITIES[i][2],lon:CITIES[i][3],nm:CITIES[i][0],auto:false};save();renderPrayer();updatePrayerMini()};
  const g=$('pgeo');if(g)g.onclick=geoPrayer;
  const qs=$('qstart');if(qs)qs.onclick=startCompass;
  const nP=$('nP');if(nP)nP.onchange=()=>{S.pr.n.p=nP.value;save();renderPrayer()};
  const nL=$('nL');if(nL)nL.onchange=()=>{S.pr.n.lead=+nL.value;save();renderPrayer()};
  const nOn=$('nOn');
  if(nOn)nOn.onclick=async()=>{
    if(!('Notification' in window))return toast('المتصفح مش بيدعم الإشعارات');
    let p=Notification.permission;
    if(p!=='granted'){try{p=await Notification.requestPermission()}catch(e){}}
    if(p==='granted'){S.pr.n.on=true;save();toast('تم تفعيل التنبيه');checkNotify();}
    else toast('لم يتم السماح بالإشعارات',3000);
    renderPrayer();
  };
  const nOff=$('nOff');if(nOff)nOff.onclick=()=>{S.pr.n.on=false;save();renderPrayer();toast('تم إيقاف التنبيه')};
}
if($('prayerBtn'))$('prayerBtn').onclick=()=>{open('prayer');renderPrayer()};
document.querySelectorAll('#ptabs button').forEach(b=>b.onclick=()=>{prTab=b.dataset.t;renderPrayer()});
setTimeout(updatePrayerMini,0);
setInterval(updatePrayerMini,20000);
setInterval(()=>{if(!$('prayer').hidden&&prTab==='t')updateCountdown()},1000);
setInterval(checkNotify,20000);

/* init */

(async()=>{
  META=await (await fetch('meta.json')).json();
  try{const qd=await (await fetch('qdata.json')).json();QD=qd.q||[]}catch(e){QD=[]}
  QD.forEach((x,i)=>{QI.set(x[0]+':'+x[1],i+1);const pg=x[2];if(pg){const a=QP.get(pg);if(a)a.push(i+1);else QP.set(pg,[i+1])}});
  applyPrefs();
  $('legendBody').innerHTML=LEG.map(([c,ch,ar,en])=>`<div class="lg tj"><span class="s">${META.ex[c]||ch}</span><span><b>${ar}</b><small>${en}</small></span></div>`).join('');
  const m=location.hash.match(/#\/p\/(\d+)/);
  await go(m?+m[1]:(S.pos&&S.pos.p?S.pos.p:S.page),{jump:!!S.pos});
  if(!m&&S.last&&cur.some(x=>x.s===S.last.s&&x.n===S.last.n)){select(S.last.s,S.last.n,false);toast('تابع من حيث توقفت: '+surahOf(S.last.s).a+' آية '+ad(S.last.n),2600)}
  renderBar();armTimer();syncSW();
  if(IS_APK)gc('event/apk-open','APK open');
  if(/[?&]wird=1/.test(location.search))openWird('w');
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(S.mode==='mushaf')fitM()}).catch(()=>{});
  window.addEventListener('hashchange',()=>{const h=location.hash.match(/#\/p\/(\d+)/);if(h&&+h[1]!==page)go(+h[1],{jump:true})});
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
})();


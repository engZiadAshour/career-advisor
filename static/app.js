// app.js -- UI only. All recommendation logic lives in Prolog (POST /api/recommend).
const S={
 eyebrow:['YOUR PROGRAMMING CAREER COMPASS','بوصلتك للمسار البرمجي'],
 h1:['Find the dev career<br>you were <span class="gradient">built for.</span>','اعرف مسارك في البرمجة<br>اللي <span class="gradient">يناسبك فعلاً.</span>'],
 copy:['Tell us what you enjoy and what you already know. A Prolog expert system ranks your 3 best programming careers and links you to live jobs.','قولنا بتحب إيه وعارف إيه. نظام خبير مكتوب بـ Prolog بيرشحلك أنسب 3 مسارات برمجية ويوصلك بوظائف حقيقية.'],
 start:['Start assessment ↗','ابدأ التقييم ↗'],kicker:['YOUR PROGRAMMING PROFILE','ملفك البرمجي'],
 back:['Back','رجوع'],cont:['Continue →','التالي ←'],see:['See my results →','اعرض النتائج ←'],
 analyzing:['Asking the Prolog engine','بنسأل محرك Prolog'],resT:['Your top 3 matches','أفضل 3 ترشيحات ليك'],
 retake:['↻ Retake','↻ أعد التقييم'],home:['Back to home','الصفحة الرئيسية'],
 err:['Could not reach the Prolog server. Is it running?','مقدرناش نوصل لسيرفر Prolog. تأكد إنه شغّال.'],
 note:['Job buttons open live searches on WUZZUF and We Work Remotely for that role.','أزرار الوظائف بتفتح بحث مباشر في WUZZUF و We Work Remotely عن الوظيفة دي.'],
 light:['Light mode','الوضع الفاتح'],dark:['Dark mode','الوضع الداكن'],
 ranks:[['BEST MATCH','STRONG MATCH','WORTH EXPLORING'],['الأنسب ليك','ترشيح قوي','يستحق التجربة']],
 why:['Why this role','ليه الوظيفة دي'],have:['You have','عندك'],miss:['Skills to build','مهارات تبنيها'],
 wuz:['Find jobs on WUZZUF ↗','وظائف على WUZZUF ↗'],wwr:['Remote jobs on We Work Remotely ↗','وظائف ريموت على We Work Remotely ↗'],
 match:['match','توافق'],
 rules:{strong_interest:['Matches 2+ of your interests','بيطابق اتنين أو أكتر من اهتماماتك'],skill_ready:['You already have most required skills','عندك أغلب المهارات المطلوبة'],level_ok:['Fits your current level','مناسب لمستواك الحالي'],env_fit:['Fits your preferred work style','مناسب لأسلوب شغلك'],priority_fit:['Supports your career priorities','بيحقق أولوياتك']}
};
const Q=[
 {k:'interests',max:3,t:['What kind of programming draws you in?','أي مجال في البرمجة بيشدّك؟'],h:['Pick up to 3.','اختار لحد 3.'],o:[['ui','🎨','Building interfaces','بناء الواجهات'],['backend','⚙️','Servers & APIs','السيرفرات والـ APIs'],['data','📊','Data & patterns','البيانات والأنماط'],['ai','🤖','AI & ML','الذكاء الاصطناعي'],['mobile','📱','Mobile apps','تطبيقات الموبايل'],['security','🛡️','Security','الأمن السيبراني'],['infra','☁️','Cloud & automation','السحابة والأتمتة'],['games','🎮','Game development','تطوير الألعاب']]},
 {k:'skills',max:10,t:['Which skills do you already have?','إيه المهارات اللي عندك؟'],h:['Select all that apply.','اختار كل اللي ينطبق.'],o:[['html_css','🌐','HTML/CSS','HTML/CSS'],['javascript','🟨','JavaScript','JavaScript'],['python','🐍','Python','Python'],['java','☕','Java/Kotlin','Java/Kotlin'],['sql','🗄️','SQL','SQL'],['linux','🐧','Linux','Linux'],['git','🔀','Git','Git'],['cpp','⚡','C/C++','C/C++'],['math','➗','Math & stats','رياضيات وإحصاء'],['networking','🔌','Networking','الشبكات']]},
 {k:'level',range:1,t:['How confident are you technically?','ثقتك في مهاراتك التقنية؟'],h:['Be honest, it sets a realistic starting point.','كن صريح، ده بيحدد نقطة بداية واقعية.'],l:[['Beginner','Basic','Intermediate','Advanced','Expert'],['مبتدئ','أساسي','متوسط','متقدم','خبير']]},
 {k:'env',max:1,t:['Which work style suits you?','أي أسلوب شغل مناسب ليك؟'],h:['Choose one.','اختار واحد.'],o:[['independent','🧘','Independent focus','تركيز فردي'],['team','👥','Collaborative team','فريق متعاون'],['fast','⚡','Fast-paced','إيقاع سريع'],['remote','🏠','Remote-first','شغل ريموت']]},
 {k:'priorities',max:2,t:['What matters most in your career?','إيه الأهم في شغلك؟'],h:['Pick 2.','اختار اتنين.'],o:[['growth','📈','Career growth','تطور وظيفي'],['balance','⚖️','Work-life balance','توازن الحياة'],['earning','💰','Earning potential','دخل أعلى'],['impact','🌍','Meaningful impact','تأثير حقيقي'],['creative','🎯','Creative freedom','حرية إبداعية'],['stability','🛡️','Stability','استقرار']]}
];
const ICON={frontend:'🎨',backend:'⚙️',fullstack:'🧩',mobile:'📱',datasci:'🤖',devops:'☁️',security:'🛡️',games:'🎮'};
const $=id=>document.getElementById(id);
let lang=localStorage.getItem('lang')||'en',step=0,A={},results=null;
const i=()=>lang==='en'?0:1, tr=k=>S[k][i()];
const label=(qi,id)=>{const o=Q[qi].o.find(x=>x[0]===id);return o?o[1]+' '+o[2+i()]:id};

function show(id){document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));$(id).classList.add('active');window.scrollTo({top:0,behavior:'smooth'})}
function applyLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=tr(e.dataset.i));
 $('langBtn').textContent=lang==='en'?'العربية':'English';applyTheme();
 if($('interview').classList.contains('active'))render();
 if(results)draw();
}
function applyTheme(){const l=document.body.classList.contains('light');$('themeBtn').textContent=(l?'☾ ':'☼ ')+tr(l?'dark':'light')}
$('langBtn').onclick=()=>{lang=lang==='en'?'ar':'en';localStorage.setItem('lang',lang);applyLang()};
$('themeBtn').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('theme',document.body.classList.contains('light')?'light':'dark');applyTheme()};

function start(){step=0;A={};results=null;render();show('interview')}
function render(){
 const q=Q[step];$('stepCount').textContent=String(step+1).padStart(2,'0')+' / 0'+Q.length;
 $('fill').style.width=((step+1)/Q.length*100)+'%';$('qTitle').textContent=q.t[i()];$('qHint').textContent=q.h[i()];
 $('backBtn').disabled=step===0;$('nextBtn').textContent=tr(step===Q.length-1?'see':'cont');
 const a=$('area');a.innerHTML='';
 if(q.range){
  a.className='range-wrap';A.level=A.level||2;
  a.innerHTML=`<div class="range-value" id="rv">${q.l[i()][A.level-1]}</div><input type="range" min="1" max="5" value="${A.level}"><div class="range-labels"><span>${q.l[i()][0]}</span><span>${q.l[i()][4]}</span></div>`;
  a.querySelector('input').oninput=e=>{A.level=+e.target.value;$('rv').textContent=q.l[i()][A.level-1]};
 }else{
  a.className='options';
  q.o.forEach(o=>{const b=document.createElement('button');b.className='option'+((A[q.k]||[]).includes(o[0])?' selected':'');
   b.innerHTML=`<span class="emoji">${o[1]}</span><span><b>${o[2+i()]}</b></span>`;b.onclick=()=>pick(q,o[0]);a.appendChild(b)});
 }
 $('nextBtn').disabled=!q.range&&!(A[q.k]&&A[q.k].length);
}
function pick(q,id){let a=A[q.k]||[];
 if(q.max===1)a=[id];else if(a.includes(id))a=a.filter(x=>x!==id);else if(a.length<q.max)a=[...a,id];
 A[q.k]=a;render()}
function prev(){if(step>0){step--;render()}}
function next(){if(step<Q.length-1){step++;render()}else submit()}

async function submit(){
 show('analyzing');
 try{
  const r=await fetch('/api/recommend',{method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({interests:A.interests,skills:A.skills,level:A.level,env:A.env[0],priorities:A.priorities})});
  if(!r.ok)throw new Error(r.status);
  results=(await r.json()).careers;
  setTimeout(()=>{draw();show('results')},900);
 }catch(e){show('error')}
}
function draw(){
 $('grid').innerHTML=results.map((c,n)=>`<article class="glass career ${n?'':'best'}">
  <div class="rank">${n?'':'✦ '}#${n+1} · ${S.ranks[i()][n]}</div><div class="career-icon">${ICON[c.id]||"💻"}</div>
  <h3>${c['title_'+lang]}</h3><p>${c['desc_'+lang]}</p>
  <div class="match-row"><div class="ring" style="--pct:${c.score}%"><b>${c.score}%</b></div><div class="match-copy"><strong>${tr('match')}</strong></div></div>
  ${c.matched_skills.length?`<div class="sub-h">${tr('have')}</div><div class="tags">${c.matched_skills.map(s=>`<span class="tag cyan">${label(1,s)}</span>`).join('')}</div>`:''}
  ${c.missing_skills.length?`<div class="sub-h">${tr('miss')}</div><div class="tags">${c.missing_skills.map(s=>`<span class="tag coral">${label(1,s)}</span>`).join('')}</div>`:''}
  <div class="sub-h">${tr('why')}</div><ul class="rules">${c.rules.map(r=>`<li>${S.rules[r][i()]}</li>`).join('')}</ul>
  <div class="links"><a href="${c.links.wuzzuf}" target="_blank" rel="noopener">${tr('wuz')}</a><a href="${c.links.wwr}" target="_blank" rel="noopener">${tr('wwr')}</a></div>
 </article>`).join('');
}
if(localStorage.getItem('theme')==='light')document.body.classList.add('light');
applyLang();

const $=q=>document.querySelector(q), main=$('#main'), dialog=$('dialog');
const pad=n=>String(n).padStart(2,'0');
const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('oop:'+key))??fallback}catch{return fallback}};
const save=(key,v)=>{try{localStorage.setItem('oop:'+key,JSON.stringify(v))}catch{}};
let index=0,step=0,q=-1,part=0,entries=get('practice',{}),resume=get('slide',0);
const state=()=>entries[q]??={answers:[],done:false};
const act=(name,label,cls='',extra='')=>`<button class="${cls}" data-act="${name}" ${extra}>${label}</button>`;
const sectionName=i=>i<10?'Multiple choice':i<15?'Matching':'Short answer';
const refName=n=>n==='8'?'Mock exam':n==='9'?'Test instructions':`Week ${pad(n)}`;
function reference(ref){return ref.split(';').map(s=>{const [id,p]=s.split(':');return `${refName(id)} · ${id==='9'?'lines':'p'+(/[–,]/.test(p)?'p':'')+'.'} ${p}`}).join('  /  ')}
function citation(ref){return act('sources',reference(ref),'cite','title="See citations and source notes"')}
function showPanel(title,html){$('#panelTitle').textContent=title;$('#panel').innerHTML=html;if(!dialog.open)dialog.showModal();$('#panel').scrollTop=0}
function sourcesPanel(){
  const ref=(q>=0?questions[q]:slides[index])?.ref;
  const ids=ref?.split(';').map(s=>Number(s.split(':')[0]))||[];
  showPanel('Course sources',`${ref?`<div class="current">${reference(ref)}</div>`:''}<p>Page numbers count from the PDF cover, not the printed slide numbers. The lectures are by Dr. Hani Qusa, CAT, NUST, Fall 2026/2027.</p>
  ${Object.entries(sources).sort(([a],[b])=>Number(ids.includes(+b))-Number(ids.includes(+a))).map(([id,[title,file]])=>`<div class="source ${ids.includes(+id)?'used':''}"><strong>${refName(id)}: ${title}</strong><small>${file}</small></div>`).join('')}
  <h3>How to read the examples</h3><p>Lesson code is abridged. Declarations and calls may be shown together without a main method. Diagrams trace the displayed examples. Practice answers are worked solutions, not an official key.</p>
  <p>Mock Q3: the transcript and the choices differ on spacing. This version includes a space explicitly. Week 06, p. 13: the explanation specifies the interface name for a static call. The lesson follows that rule.</p>
  <p>The endterm instructions set the marks and require four or five changes per short answer. The mock groups changes into three parts. This practice separates them into individual tasks.</p>`);
}
function chapterPanel(){
  const list=chapters.map((name,w)=>`<details ${w===slides[index].week?'open':''}><summary>${w>1&&w<8?'Week '+pad(w)+' · ':''}${name}</summary>${slides.map((s,i)=>s.week===w?`<button class="entry ${i===index?'current':''}" data-go="${i}"><span>${pad(i+1)}</span>${s.title}</button>`:'').join('')}</details>`).join('');
  showPanel('Chapters',`<p>Right arrow or Space reveals the next step. Left goes back. Page Up and Page Down skip between slides. F toggles fullscreen.</p>${list}`);
}
function practicePanel(){
  const answered=Object.values(entries).filter(a=>a.done).length;
  const correct=questions.slice(0,15).reduce((s,t,i)=>s+(entries[i]?.done?t.items.filter((v,j)=>entries[i].answers[j]===v.output).length:0),0);
  showPanel('Practice set',`<p>${answered} of ${questions.length} reviewed. ${correct} of 25 output predictions correct. Short answers are self-reviewed, not automatically graded.</p>
    ${[[0,10,10],[10,15,15],[15,20,75]].map(([a,b,m])=>`<h3>${sectionName(a)} · ${m} marks</h3><div class="bank">${questions.slice(a,b).map((t,j)=>`<button class="${entries[a+j]?.done?'complete':''}" data-q="${a+j}" title="${t.title||reference(t.ref)}">${pad(a+j+1)}${t.title?' · '+t.title:''}</button>`).join('')}</div>`).join('')}
    <div class="tools">${act('return','Return to slides','primary')}${answered||Object.keys(entries).length?act('resetAsk','Clear attempts'):''}</div>`);
}
function go(i,n=0){
  if(i<0||i>=slides.length)return;
  q=-1; index=i;step=n;dialog.close();
  if(i){resume=i;save('slide',i)}
  draw();
}
function quiz(i,p=0){
  if(i===questions.length)return practicePanel();
  if(i<0)return go(index,step);
  q=i;part=p;dialog.close();draw();
}
function footer(){
  const inQuiz=q>=0,items=inQuiz?questions:slides,here=inQuiz?q:index;
  $('#position').innerHTML=`<strong>${pad(here+1)}</strong> / ${items.length} <span>${inQuiz?sectionName(q):index?chapters[slides[index].week]:'Java · Weeks 02 to 07'}</span>`;
  $('#position').dataset.act=inQuiz?'bank':'chapters';
  $('#position').ariaLabel=inQuiz?'Question index':'Slide index';
  $('#rail').innerHTML=items.map((s,i)=>`<button tabindex="-1" data-${inQuiz?'q':'go'}="${i}" class="${i===here?'here':inQuiz?entries[i]?.done?'past':'':i<index?'past':''}" aria-label="${i+1}: ${s.title||sectionName(i)}" title="${i+1}: ${s.title||sectionName(i)}"></button>`).join('');
  $('#arrows').innerHTML=act('prev',chevron,'icon back',`aria-label="Previous ${inQuiz?'question':'slide'}" ${!inQuiz&&!index?'disabled':''}`)+act('next',chevron,'icon',`aria-label="${inQuiz?q===19?'Practice summary':'Next question':index===slides.length-1?'Open practice':'Next slide'}"`);
  $('#practiceBtn').textContent=inQuiz?'Questions':'Practice';
}
function draw(){
  document.body.className=q>=0?'testing':index?'teaching':'landing';
  if(q>=0)renderQuestion();
  else if(!index){
    main.innerHTML=`<section class="cover"><div><h1>Object-Oriented<br><em>Programming</em></h1><p>What changes when a line of Java runs?</p><div class="tools">${act('start','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z" fill="currentColor" stroke="none"/></svg>Start presentation','primary')}${resume&&slides[resume]?`<button data-go="${resume}">Resume ${pad(resume+1)} ${chevron}</button>`:act('chapters','View chapters '+chevron)}</div></div>${sculpture()}</section>`;
  }else{
    const s=slides[index];
    main.innerHTML=`<section class="lesson"><h1>${s.title}</h1><div class="lab ${['exception','exam','strip'].includes(s.visual)?s.visual:''}">${s.code?java(s.code):'<div class="summary">'+metric('Total marks','100')+'</div>'}<div class="figure"></div></div><p id="reason" aria-live="polite"></p><div class="controls">${citation(s.ref)}<div class="stepper">${act('restart','Replay','quiet')}${act('advance','','primary')}</div></div></section>`;
    reveal();
  }
  footer(); main.focus({preventScroll:true});window.scrollTo(0,0);
  document.title=(q>=0?'Practice '+(q+1):slides[index].title)+' | Java Endterm Revision';
}
function reveal(){
  const s=slides[index],[line,d,why]=s.steps[step];
  const fig=$('.figure');
  const prev=Array.from(fig.querySelectorAll('.box img,.node,.cell,.instance, .metric strong')).map(x=>x.getBoundingClientRect());
  fig.innerHTML=figure(s.visual,d);
  const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(motion)fig.querySelectorAll('.box img,.node,.cell,.instance,.metric strong').forEach((x,i)=>{
    const a=prev[i],b=x.getBoundingClientRect();
    if(!a||!b.width)return;
    const dx=a.left-b.left+(a.width-b.width)/2,dy=a.top-b.top+(a.height-b.height)/2;
    if(Math.abs(dx)+Math.abs(dy)>1||a.width!==b.width)x.animate([{transform:`translate(${dx}px,${dy}px) scale(${Math.min(a.width/b.width,1.4)})`},{transform:'none'}],{duration:480,easing:'cubic-bezier(.17,.8,.25,1)'});
  });
  main.querySelectorAll('.line').forEach((n,i)=>n.classList.toggle('active',i===line-1));
  const reason=$('#reason');reason.textContent=why;
  if(motion) reason.animate([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:260});
  $('[data-act="advance"]').innerHTML=(step===s.steps.length-1?(index===slides.length-1?'Open practice':'Next slide'):`Next step · ${step+1}/${s.steps.length}`)+chevron;
  $('[data-act="restart"]').disabled=!step;
}
function renderQuestion(){
  const t=questions[q],a=state(),v=t.items?.[part];
  const top=`<div class="qhead"><h1>${t.title||(q>=10?'Match each program to its output':'What does this print?')}</h1>${act('return','Back to slides','quiet')}</div>`;
  let body='';
  if(v){
    const tabs=t.items.length>1?`<div class="tabs">${t.items.map((_,i)=>`<button data-part="${i}" aria-pressed="${i===part}">${'ABC'[i]}${a.answers[i]!=null?' : '+safe(a.answers[i].replaceAll('\n',' / ')):''}</button>`).join('')}</div>`:'';
    const snippet=(v.types?v.types+'\n\n':'')+v.body;
    const opts=t.options.map((value,i)=>`<button data-option="${i}" aria-pressed="${a.answers[part]===value}" class="answer ${a.done&&value===v.output?'right':''} ${a.done&&a.answers[part]===value&&value!==v.output?'wrong':''}" ${a.done?'disabled':''}><span>${'ABCD'[i]}</span><code>${safe(value)}</code></button>`).join('');
    const ready=t.items.every((_,i)=>a.answers[i]!=null);
    body=`<div class="work"><div>${tabs}${java(snippet)}${act('fullcode','Full program','quiet')}</div><div class="choices">${opts}
      ${a.done?`<p role="status"><b>${a.answers[part]===v.output?'Correct.':'Expected: '+safe(v.output.replaceAll('\n',' / '))+'.'}</b> ${safe(v.why)}</p>${act('retry','Try again','quiet')}${act('next',q===questions.length-1?'Summary':'Next question','primary')}`:act(ready?'check':'partNext',ready?'Check answer':t.items.length>1?'Next program':'Check answer','primary',!ready&&t.items.length===1?'disabled':'')}
      </div></div>`;
  }else{
    body=`<div class="work edit"><div><ol>${t.tasks.map(x=>`<li>${safe(x)}</li>`).join('')}</ol><h3>Expected output</h3><pre class="expected">${safe(t.output)}</pre></div>
    <div><div class="tools"><b>Demo.java</b>${act('starter','Starter code','quiet')}${act('solution','View solution','quiet')}</div><textarea aria-label="Edit the complete Java program" spellcheck="false" autocapitalize="off">${safe(a.draft??t.starter)}</textarea><div class="tools"><span>Self-review only. Code is not run.</span>${act('review',a.done?'Reviewed':'Mark reviewed','primary',a.done?'disabled':'')}</div></div></div>`;
  }
  main.innerHTML=`<section class="quiz">${top}${body}${citation(t.ref)}</section>`;
}
function updateQuestion(){save('practice',entries);renderQuestion();footer()}
function advance(delta){
  if(q>=0)return quiz(q+delta);
  if(!index)return delta>0&&go(1);
  if(step+delta>=0&&step+delta<slides[index].steps.length){step+=delta;reveal();return}
  if(delta>0&&index===slides.length-1)return practicePanel();
  go(index+delta,delta<0&&index>1?slides[index-1].steps.length-1:0);
}
async function fullscreen(){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{showPanel('Fullscreen','<p>Fullscreen is unavailable in this window. Open the site in a browser and use its fullscreen control.</p>')}
}
const actions={close:()=>dialog.close(),full:fullscreen,sources:sourcesPanel,chapters:chapterPanel,practice:practicePanel,bank:practicePanel,start:()=>go(1),return:()=>go(index,step),advance:()=>advance(1),restart:()=>{step=0;reveal()},prev:()=>q>=0?quiz(q-1):go(index-1),next:()=>q>=0?quiz(q+1):index===slides.length-1?practicePanel():go(index+1),
  expand:b=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'),
  partNext:()=>{const items=questions[q].items;let p=(part+1)%items.length;for(let i=0;i<items.length-1&&state().answers[p]!=null;i++)p=(p+1)%items.length;quiz(q,p)},
  check:()=>{state().done=true;updateQuestion()},retry:()=>{delete entries[q];part=0;updateQuestion()},review:()=>{state().done=true;updateQuestion()},
  starter:()=>showPanel('Starter program',java(questions[q].starter)),solution:()=>showPanel('Worked solution',java(questions[q].solution)),
  fullcode:()=>{const v=questions[q].items[part];showPanel('Demo.java',java(wrap(v.types,v.body)))},
  resetAsk:()=>showPanel('Clear practice?',`<p>This removes your answers and code drafts on this device.</p><div class="tools">${act('bank','Cancel')}${act('clear','Clear practice','primary')}</div>`),
  clear:()=>{entries={};save('practice',entries);go(index,step);practicePanel()}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  const d=b.dataset;
  if('go' in d)go(+d.go);
  else if('q' in d)quiz(+d.q);
  else if('part' in d)quiz(q,+d.part);
  else if('option' in d){state().answers[part]=questions[q].options[+d.option];updateQuestion();$(`[data-option="${d.option}"]`).focus({preventScroll:true})}
  else actions[d.act]?.(b);
});
main.addEventListener('input',e=>{if(e.target.matches('textarea')){const a=state();a.draft=e.target.value;a.done=false;const btn=$('[data-act="review"]');btn.disabled=false;btn.textContent='Mark reviewed';save('practice',entries)}});
document.addEventListener('keydown',e=>{
  if(dialog.open||e.ctrlKey||e.altKey||e.metaKey||e.target.matches('textarea,input,select'))return;
  const key=e.key.toLowerCase();if(key===' '&&e.target.closest('button'))return;
  const fn=({arrowright:()=>advance(1),' ':()=>advance(1),arrowleft:()=>advance(-1),pagedown:actions.next,pageup:actions.prev,home:()=>go(0),end:()=>go(slides.length-1),f:fullscreen,c:chapterPanel,p:practicePanel,s:sourcesPanel,escape:()=>q>=0&&go(index,step)})[key];
  if(fn){e.preventDefault();fn()}
});
let touch;
main.addEventListener('touchstart',e=>touch=e.touches.length===1&&!e.target.closest('button,textarea,pre')?e.touches[0]:null,{passive:true});
main.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>Math.max(65,Math.abs(dy)*2))advance(dx<0?1:-1);touch=null},{passive:true});
draw();

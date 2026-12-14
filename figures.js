const safe = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const chevron = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
const arrow = '<svg class="arrow" viewBox="0 0 64 24" aria-hidden="true"><path d="M1 12h60m-10-9 10 9-10 9"/></svg>';
const coord=[[-.053,.069],[.381,.218],[-.053,-.415],[.381,-.266],[-.381,.266],[.053,.415],[-.381,-.218],[.053,-.069]];
function sculpture(){
  return `<button class="sculpture" data-act="expand" aria-label="Separate or reassemble the eight cubes" aria-pressed="false" title="Click to separate the objects">${[0,1,2,4,3,6,5,7].map(i=>`<img alt="" draggable="false" src="art/${i}.webp" style="--x:${coord[i][0]};--y:${coord[i][1]};--delay:${i*34}ms">`).join('')}</button>`;
}
const node = (x,active=false)=>`<b class="node ${active?'on':''}">${safe(x)}</b>`;
const row = (html,cls='')=>`<div class="row ${cls}">${html}</div>`;
const flow = list=>row(list.map((x,i)=>node(x,i===list.length-1)).join(arrow),'flow');
const metric = (label,x)=>`<div class="metric"><span>${safe(label)}</span><strong>${safe(x)}</strong></div>`;
const graph = (top,bottom)=>`<div class="tree">${top}<svg viewBox="0 0 400 54" preserveAspectRatio="none"><path d="M200 0V12Q200 27 185 27H70Q50 27 50 45V54M200 0V12Q200 27 215 27H330Q350 27 350 45V54"/></svg>${bottom}</div>`;
const arrayCells = (a,i)=>row(a.map((v,n)=>`<div class="cell ${n===i?'on':''}"><small>[${n}]</small>${v}</div>`).join(''));
function figure(type,d){
  switch(type){
    case 'boxes': return row(d.map((v,i)=>`<div class="box ${v===null?'empty':''}"><img src="art/${i?6:7}.webp" alt="" style="width:${v===7?100:70}%"><b>${i?'b':'a'}.size = ${v??'?'}</b></div>`).join(''));
    case 'output':return `<pre class="console">${safe(d)}<i></i></pre>`;
    case 'values':return metric(...d);
    case 'pair':return row(metric(d[0],d[1])+metric(d[2],d[3]),'pair');
    case 'groups':return `<div class="units ${d?'split':''}">${Array.from({length:17},(_,i)=>`<i class="${i>=15&&d===2?'leftover':''}" style="--i:${i}"></i>`).join('')}</div><b>${['17 units','3 full groups','2 left over'][d]}</b>`;
    case 'bits':return `<div class="bits">${[['a',6],...(['&','|','^'].includes(d[0])?[[d[0]+' b',3]]:[]),[d[0].length>1?d[0]+' 1':'=',d[1]]].map(([op,n])=>row(`<span>${safe(op)}</span>`+[...n.toString(2).padStart(4,'0')].map(b=>node(b,b==='1')).join('')+`<b>${n}</b>`)).join('')}</div>`;
    case 'flow':case 'path':return flow(d);
    case 'strip':return row(d.map((v,i)=>`<b class="node ${v<0?'skip':v?'on':''}">${i+1}</b>`).join(''));
    case 'array':return arrayCells(d[0],d[1])+`<b>${d[2]}</b>`;
    case 'matrix':return `<div class="matrix">${Array.from({length:6},(_,i)=>node(i+1,d===i)).join('')}</div><b>m[${Math.floor(d/3)}][${d%3}] = ${d+1}</b>`;
    case 'marks':return arrayCells([45,70,85,30],d[0])+row(metric('Count',d[1])+metric('Sum',d[2]),'pair compact');
    case 'profile':return `<div class="profile"><b>StudentProfile${d[0]==='StudentProfile'?'':' '+safe(d[0])}</b>${['name','gpa','active'].map((k,i)=>row(`<span>${k}</span><strong>${d[0]==='StudentProfile'?['String','int','boolean'][i]:d[i+1]}</strong>`)).join('')}</div>`;
    case 'access':return `<div class="access">${['Same class','Same package','Outside subclass','Unrelated outside'].map((a,i)=>row(`<span>${a}</span><b>${i<=3-d?(i===2&&d===1?'Limited':'Yes'):'No'}</b>`,i<=3-d?'allowed':'')).join('')}</div>`;
    case 'static':return graph(node('Item.count = '+d,true),row([0,1].map(i=>`<div class="instance ${i>=d?'empty':''}"><img src="art/6.webp" alt="">${i?'b':'a'}</div>`).join(''),'ends'));
    case 'link':return row(node(d?'s':'s = null',true)+`<div class="${d?'':'cut'}">${arrow}</div><div class="instance"><img src="art/6.webp" alt="">Student</div>`);
    case 'tree':return d===2?graph(node('Person',true),row(node('Student')+node('Lecturer'),'ends')):`<div class="stack">${node('Person')}${arrow}${node('Student',!d)}${d?arrow+node('PostgraduateStudent',true):''}</div>`;
    case 'dispatch':return `<div class="stack">${node('s.fee()',d===0)}${arrow}${node(d===3?'Delivery: 10 + 5 = 15':'Delivery.fee()',d===1||d===3)}${d>=2?arrow+node('Service.fee() = 10',d===2):''}</div>`;
    case 'contract':return `<div class="merge">${graph(node('ReportService',d===1),row(node('Printable',!d)+node('Downloadable',!d),'ends'))}</div>${d===2?row(node('print()',true)+node('download()',true)):''}`;
    case 'exception':return `<div class="stack">${node('try: '+d[0])}${arrow}${node(d[1],true)}${arrow}${node('finally: Checked')}</div>`;
    case 'thread':return d===0?flow(['Runnable','run()']):`<div class="stack">${['NEW','RUNNABLE','TERMINATED'].map((x,i)=>node(x,d===i+1)).join(arrow)}</div>`;
    case 'lanes':{
      let order=d===1?'ABABAB':'BBAABA';
      return `<div class="lanes">${['A','B'].map(w=>{let n=0;return row(`<b>${w}</b>`+Array.from(order).map((v,i)=>`<span style="--i:${i}" class="${v===w&&d?'on':''}">${v===w&&d?++n:''}</span>`).join(''))}).join('')}</div><b>${!d?'Two workers':d===3?'Both finished':'Possible order'}</b>`;
    }
    case 'exam':return `<div class="chart">${['Multiple choice','Matching','Short answer'].map((label,i)=>`<div class="${d===i?'selected':''}">${row(`<span>${label}</span><b>${[10,15,75][i]} marks</b>`,'ends')}<div><i style="width:${[10,15,75][i]}%"></i></div></div>`).join('')}</div>`;
  }
}
function java(src,active=0){
  const tokens=/(\/\/.*|\/\*.*?\*\/|"[^"]*"|'[^']*'|\b(?:class|int|private|public|static|double|default|return|throw|throws|try|catch|finally|extends|implements|interface|new|void|this|super|final|boolean|true|false|null|char|if|else|switch|case|break|continue|while|do|for|package|import)\b|\b\d+\b)/g;
  return `<pre class="code"><code>${src.split('\n').map((l,i)=>`<span class="line ${active===i+1?'active':''}">${l.split(tokens).map((t,j)=>j%2?`<span class="${t.startsWith('/')?'comment':/^['"0-9]/.test(t)?'literal':'keyword'}">${safe(t)}</span>`:safe(t)).join('')||' '}</span>`).join('')}</code></pre>`;
}

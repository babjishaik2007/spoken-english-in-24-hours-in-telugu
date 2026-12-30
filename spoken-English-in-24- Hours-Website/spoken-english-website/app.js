{
const $=s=>document.querySelector(s), app=$('#app'), N=LESSONS.length;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const te=(s,c='')=>`<span class="te ${c}" lang="te">${esc(s)}</span>`;
const STEPS=[['Warm up',5],['Learn',8],['Repeat',12],['Build',8],['Role play',10],['Fix',5],['Quiz',6],['Speak',6]];
const KEY='gk-english24', FRESH={done:{},step:{},seen:{},reps:{},built:{},quiz:{},feel:{},last:1,plan:1,slow:false,hide:false,pron:true,week:{},voice:{}};
const TOPICS=['My best friend','A festival I love','My first day at work or college','A teacher I remember','My favourite food','Mobile phones: good or bad?','A place I want to visit','If I win one crore rupees'];
const WEEKS=[['Week 1','Repeat Hours 1 to 12, only the Role play and Speak parts.','1 నుంచి 12 గంటల్లోని సంభాషణ, Speak భాగాలు మాత్రమే మళ్ళీ చేయండి.'],['Week 2','Repeat Hours 13 to 24 in the same way.','13 నుంచి 24 గంటలను అదే విధంగా చేయండి.'],['Week 3','Speak English for 10 minutes a day with one person.','ఒకరితో రోజూ 10 నిమిషాలు ఇంగ్లీష్‌లోనే మాట్లాడండి.'],['Week 4','Record a two-minute talk every day on a new topic.','రోజూ ఒక కొత్త అంశంపై రెండు నిమిషాలు మాట్లాడి రికార్డ్ చేయండి.']];
let S=structuredClone(FRESH), T=null, run=0, flash={}, pick=[], role={me:null,i:0,open:false}, clock={left:0,id:0}, topic=null, find='', shown={};

const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
let tid; const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tid);tid=setTimeout(()=>t.classList.remove('on'),3800)};

/* ---------- audio: male and female voices ---------- */
const synth=window.speechSynthesis;
const FEM=/female|woman|heera|neerja|zira|aria|jenny|sonia|hazel|susan|libby|maisie|michelle|\bana\b|emma|\bava\b|catherine|natasha|clara|linda|samantha|karen|moira|tessa|kate|serena|martha|nicky|veena|isha|sangeeta|fiona|victoria|allison|susan|google us english|en-in-x-(ena|enc|ahp|cxx)|en-us-x-(sfg|tpf|tpc|iob|iog)|en-gb-x-(gba|gbc|gbg|fis)/i;
const MALE=/\bmale\b|ravi|prabhat|david|mark\b|guy\b|ryan|george|thomas|christopher|eric|roger|steffan|andrew|brian|william|liam|james|rishi|daniel|alex\b|aaron|arthur|gordon|\btom\b|oliver|fred\b|evan|nathan|en-in-x-(end|ene)|en-us-x-(iol|iom|tpd)|en-gb-x-(rjs|gbb|gbd)/i;
const sex=v=>{const n=v.name+' '+v.voiceURI;return FEM.test(n)?'female':MALE.test(n)?'male':''};
const english=()=>synth?synth.getVoices().filter(v=>/^en/i.test(v.lang)):[];
const near=v=>/en.IN/i.test(v.lang)?0:/en.GB/i.test(v.lang)?1:/en.US/i.test(v.lang)?2:3;
const auto=g=>{const L=english().sort((a,b)=>near(a)-near(b));return L.find(v=>sex(v)===g)||L.find(v=>!sex(v))||L[0]};
/* who is speaking? the character in a conversation, or a sentence where Ravi speaks about himself */
const who=t=>/\b(I am|I'm|My name is|this is) Ravi\b|\bI am from Guntur\b/i.test(t)?'male':'female';
const CLAUDE={male:'rounded',female:'airy'};
const NOAUDIO='Audio is not available in this browser. Try Chrome or Safari.';
function browserSay(text,g,second){return new Promise(ok=>{
  if(!synth||!window.SpeechSynthesisUtterance){toast(NOAUDIO);return ok(false)}
  const u=new SpeechSynthesisUtterance(text),mine=english().find(v=>v.voiceURI===S.voice['b'+g]),v=mine||auto(g);
  if(v)u.voice=v;u.lang=v?v.lang:'en-IN';u.rate=S.slow?.65:.92;
  /* no voice of the right kind on this device: change the pitch instead */
  u.pitch=(mine||(v&&sex(v)===g)?1:g==='male'?.55:1.3)-(second?.15:0);
  let began=false,end=r=>{clearTimeout(w);ok(r)};const w=setTimeout(()=>{if(!began){synth.cancel();toast(NOAUDIO);end(false)}},4000);
  u.onstart=()=>began=true;u.onend=()=>end(true);u.onerror=e=>{if(!/cancel|interrupt/.test(e.error))toast(NOAUDIO);end(false)};
  browserSay.keep=u;synth.speak(u)})}
async function say(text,btn,g,second=false){
  hush();const me=run;g=g||who(text);btn?.classList.add('on');
  try{
    let ok=null;
    if(T)try{await T.speak(text,{language:'en',rate:(S.slow?.7:1)*(second&&!S.slow?.9:1),voice:S.voice['c'+g]||CLAUDE[g]});ok=true}
      catch(e){if(me!==run)return false;const c=e?.code;
        if(c==='rate_limited'){toast('The voice needs a short rest. Please try again in a minute.');return false}
        if(c==='not_granted'){toast('Reading aloud is turned off for this page.');return false}
        if(/stopped|busy|no_gesture/.test(c))return false}
    if(ok===null)ok=await browserSay(text,g,second);
    return ok&&me===run
  }finally{btn?.classList.remove('on')}
}
/* two speakers of the same kind in one conversation: the second one sounds slightly different */
const part=(h,name)=>{const V=h.dlg.voices||{},g=V[name],n=[...new Set(h.dlg.turns.map(t=>t[0]))];return[g,n.indexOf(name)>0&&V[n[0]]===g]};
function hush(){run++;try{T?.stop()}catch{}try{synth?.cancel()}catch{}document.querySelectorAll('.play.on').forEach(b=>b.classList.remove('on'))}
const ICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5a9 9 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const play=(t,label='',g='',second='')=>`<button class="play" data-a="say" data-g="${g}" data-s="${second||''}" data-t="${esc(t)}" aria-label="Listen: ${esc(t)}">${ICON}${label}</button>`;
const slow=()=>`<button data-a="tog" data-k="slow" aria-pressed="${S.slow}">Slow voice</button> <a class="vl" href="#voices">Change voices</a>`;

/* ---------- answers ---------- */
const FULL={"won't":'will not',"can't":'cannot',"i'm":'i am',"let's":'let us'};
const norm=s=>s.toLowerCase().replace(/[‘’`´]/g,"'").replace(/\b(won't|can't|i'm|let's)\b/g,m=>FULL[m]).replace(/n't\b/g,' not').replace(/'ll\b/g,' will').replace(/'d\b/g,' would').replace(/'ve\b/g,' have').replace(/'re\b/g,' are').replace(/\b(it|that|what|who|he|she|there|where)'s\b/g,'$1 is').replace(/\bcan not\b/g,'cannot').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const right=(q,v)=>q[1]?v===q[2]:q[2].split(' / ').some(a=>{const x=norm(a),y=norm(v);return x===y||x===y.replace(/^yes |^no | please$/g,'')||(/___/.test(q[0])&&norm(q[0].replace(/^.*?: /,'').replace('___',a).replace(/\(.*?\)/,''))===y)});

/* ---------- old sentences to recall: same choice as the printed book ---------- */
function recall(n){if(n===1)return[];const out=[],seen=new Set();for(let[s,j]of[[n-1,n*2%6],[n-1,(n*2+3)%6],[n>3?n-3:n-1,(n+1)%6]]){while(seen.has(s+'.'+j))j=(j+1)%6;seen.add(s+'.'+j);out.push([s,...LESSONS[s-1].rows[j]])}return out}

const hours=()=>Object.keys(S.done).length;
function home(){
  const d=hours(),next=S.done[S.last]?(LESSONS.findIndex((_,i)=>!S.done[i+1])+1||N):S.last,left=Math.ceil((N-d)/S.plan);
  const lv=(name,c,from,to,txt)=>`<section class="lvl ${c}"><div class="wrap"><h2>${name}</h2><p>${txt}</p><div class="grid">${LESSONS.slice(from,to).map((h,k)=>{const n=from+k+1,q=score(n);return`<a href="#hour-${n}" class="${S.done[n]?'ok':''}"><b>${n}</b><span>${esc(h.title)}<small>${S.done[n]?'Finished'+(q.n?`, quiz ${q.r} of 5`:''):n===next&&S.step[n]?'Step '+(S.step[n]+1)+' of 8':''}</small></span></a>`}).join('')}</div></div></section>`;
  return`<section class="hero"><div class="wrap"><div><h1>${esc(SITE.heading)}</h1><p class="te" lang="te">${esc(SITE.teluguLine)}</p><p>${esc(SITE.intro)}</p><div class="row"><a class="go" href="#hour-${next}">${d||S.step[next]?'Continue':'Start'} Hour ${next}</a><span>${d} of ${N} hours finished</span></div><div class="bar" role="img" aria-label="${d} of ${N} hours finished"><i style="width:${d/N*100}%"></i></div></div><img src="${esc(SITE.photo)}" alt="${esc(SITE.photoDescription)}"></div></section>
  <section class="plan"><div class="wrap"><div class="row"><b>Hours a day</b><div class="seg">${[1,2,4].map(p=>`<button data-a="plan" data-v="${p}" aria-pressed="${S.plan===p}">${p}</button>`).join('')}</div></div><p>${d===N?'You have finished all 24 hours.':`${left} ${left===1?'day':'days'} to go${S.plan===4?', with breaks each day':S.plan===1?'. Best for memory':''}.`}</p></div></section>
  ${lv('Beginner','b',0,12,'Build simple, correct sentences.')}${lv('Intermediate','i',12,20,'Handle real situations.')}${lv('Advanced','a',20,24,'Speak for longer.')}
  <section class="note wrap"><h2>What 24 hours can do</h2><p>These lessons give you the main patterns and phrases to start speaking. Full fluency comes when you keep speaking after Hour 24.</p><p class="te" lang="te">ఈ 24 గంటల్లో మాట్లాడటం మొదలుపెట్టడానికి కావలసిన ముఖ్యమైన వాక్య నిర్మాణాలు, రోజువారీ వాక్యాలు నేర్చుకుంటారు. పూర్తి ఫ్లూయెన్సీ 24 గంటల్లో రాదు. ఆ తర్వాత కూడా రోజూ మాట్లాడితేనే వస్తుంది.</p><p style="margin-top:14px">Your progress stays in this browser on this device. ${d||Object.keys(S.step).length?`<button data-a="reset">${shown.reset?'Tap again to erase everything':'Erase my progress'}</button>`:''}</p></section>`}
const score=n=>{const a=Object.values(S.quiz[n]||{}).filter(x=>x.c);return{n:a.length,r:a.filter(x=>x.ok).length}};

const figure=k=>k==='bridge'?`<div class="card"><p><b>Word order</b> ${te('తెలుగులో క్రియ చివర, ఇంగ్లీష్‌లో మధ్యలో వస్తుంది.')}</p><div class="br" style="margin-top:10px"><span class="s">నేను<small>subject</small></span><span class="o">కాఫీ<small>object</small></span><span class="v">తాగుతాను<small>verb</small></span><span class="s">I<small>subject</small></span><span class="v">drink<small>verb</small></span><span class="o">coffee<small>object</small></span></div></div>`:
 `<div class="fig">${({timeline:[['Yesterday','I worked.','నేను పని చేశాను.'],['Every day','I work.','నేను పని చేస్తాను.'],['Now','I am working.','నేను పని చేస్తున్నాను.'],['Tomorrow','I will work.','నేను రేపు పని చేస్తాను.']],ladder:[['To friends','Help me.','సాయం చెయ్యి.'],['Friendly','Can you help me?','సాయం చేస్తావా?'],['Polite','Could you help me, please?','దయచేసి సాయం చేస్తారా?']],sounds:[['short i, then long ee','live, leave','‘ఇ’ పొట్టిగా, ‘ఈ’ పొడవుగా'],['no buzz, then buzz','sip, zip','z పలికేటప్పుడు గొంతు కంపిస్తుంది'],['s, then sh','sell, shell','‘స’, తర్వాత ‘ష’'],['v: teeth on lip. w: round lips','vest, west','v: పళ్ళు పెదవిపై. w: పెదవులు గుండ్రంగా']]})[k].map(([a,b,c])=>`<div><small>${a}</small><b>${b}</b>${te(c)}${play(b)}</div>`).join('')}</div>`;

const phrase=(r,key)=>`<div class="ph ${S.hide?'hid':''}">${play(r[0])}<div><b>${esc(r[0])}</b>${S.pron?`<span class="pr" lang="te">${esc(r[1])}</span>`:''}</div><div class="m">${te(r[2])}</div>${key?`<button class="rep ${(S.reps[key]||0)>2?'f':''}" data-a="rep" data-k="${key}" aria-label="Said aloud ${S.reps[key]||0} of 3 times">${(S.reps[key]||0)>2?'Done':(S.reps[key]||0)+' of 3'}</button>`:'<span></span>'}</div>`;

const VIEW=[
 (h,n)=>n===1?`<div class="card"><p>Record yourself on your phone. Say anything you can in English for 30 seconds. Keep the recording: you will need it in Hour 24.</p><p>${te('మీ ఫోన్‌లో 30 సెకన్లు ఇంగ్లీష్‌లో మాట్లాడి రికార్డ్ చేయండి. తప్పులు వచ్చినా పర్వాలేదు. ఈ రికార్డింగ్ 24వ గంటలో కావాలి, దాచుకోండి.')}</p></div>${timer(30)}`:
  `<p>Say each sentence in English. Then check.</p><div class="flash">${recall(n).map((r,i)=>`<div class="card"><span class="q" lang="te">${esc(r[3])}</span>${flash[i]?`<span class="a">${esc(r[1])}</span>`:''}<div class="row">${flash[i]?play(r[1]):`<button data-a="flash" data-v="${i}">Show English</button>`}<a href="#hour-${r[0]}">Hour ${r[0]}</a></div></div>`).join('')}</div>`,
 h=>`<div class="card"><p>${esc(h.learn[0])}</p><p>${te(h.learn[1])}</p></div><div>${h.formula.map(f=>`<div class="fm"><b>${esc(f[0])}</b><div>${f[1].map(p=>`<span class="pill">${esc(p)}</span>`).join('')}</div><div class="row">${play(f[2],esc(f[2]))}</div></div>`).join('')}</div>${h.extra?figure(h.extra):''}`,
 (h,n)=>`<p>Listen, then say each line aloud three times. Tap the counter each time.</p><div class="row"><button class="play" data-a="all">${ICON}Play all</button>${slow()}<button data-a="tog" data-k="pron" aria-pressed="${S.pron}">Telugu pronunciation</button><button data-a="tog" data-k="hide" aria-pressed="${S.hide}">Hide English</button></div><div>${h.rows.map((r,i)=>phrase(r,n+'.'+i)).join('')}</div><p class="te">The Telugu letters show English sounds only roughly. Trust the voice.</p>`,
 (h,n)=>{const max=h.build.reduce((a,c)=>a*c.length,1),goal=Math.min(8,max),got=(S.built[n]||[]).length;const s=h.build.map((c,i)=>c[pick[i]]).filter(Boolean).join(' '),full=h.build.every((c,i)=>pick[i]!==undefined);return`<p>Choose one part from each group. Say your sentence aloud, then listen.</p><div class="card"><p class="out" aria-live="polite">${esc(s)||'Your sentence appears here'}</p><div class="row" style="margin-top:10px">${full?play(s,'Listen'):''}<span>${got} of ${goal} sentences made${got>=goal?'. Well done!':''}</span></div></div><div class="cols">${h.build.map((c,i)=>`<div>${c.map((x,j)=>`<button data-a="pick" data-i="${i}" data-j="${j}" aria-pressed="${pick[i]===j}">${esc(x)}</button>`).join('')}</div>`).join('')}</div>`},
 h=>{const t=h.dlg.turns,names=[...new Set(t.map(x=>x[0]))];const top=`<p>${esc(h.dlg.scene[0])} ${te(h.dlg.scene[1])}</p>`;
  if(!role.me)return top+`<div class="row"><b>Who will you be?</b>${names.map(x=>`<button data-a="role" data-v="${esc(x)}">${esc(x)}</button>`).join('')}<button class="play" data-a="hear">${ICON}Hear it first</button></div><div class="chat">${t.map(x=>`<div class="${x[0]===names[1]?'me':''}"><small>${esc(x[0])}</small><b>${esc(x[1])}</b>${te(x[2])}</div>`).join('')}</div>`;
  const over=role.i>=t.length,cur=t[role.i],mine=cur&&cur[0]===role.me;
  return top+`<div class="chat" aria-live="polite">${t.slice(0,role.i+1).map((x,i)=>{const me=x[0]===role.me,hid=me&&i===role.i&&!role.open;return`<div class="${me?'me':''}"><small>${me?'You are '+esc(x[0]):esc(x[0])}</small>${hid?'<b>Your turn. Say this in English:</b>':`<b>${esc(x[1])}</b>`}${te(x[2])}</div>`}).join('')}</div><div class="row">${over?`<b>Conversation finished.</b><button data-a="role" data-v="${esc(names.find(x=>x!==role.me))}">Swap roles</button><button data-a="role" data-v="${esc(role.me)}">Again</button>`:mine&&!role.open?'<button class="go" data-a="open">I said it. Check</button>':`<button class="go" data-a="next">${role.i===t.length-1?'Finish':'Continue'}</button>${play(cur[1],'',...part(h,cur[0]))}`}<button data-a="role" data-v="">See the full text</button></div>`},
 h=>`<p>Say the correct sentence first. Then check.</p><div class="fix">${h.mist.map((m,i)=>`<div class="card"><p class="bad">✗ ${esc(m[0])}</p>${flash['m'+i]?`<p class="good">✓ ${esc(m[1])}</p><div class="row">${/[\u0C00-\u0C7F]/.test(m[1])?play(m[1].replace(/\(.*?\)/g,'')):play(m[1].split(' / ')[0])}</div><p style="margin-top:8px">${esc(m[2])}<br>${te(m[3])}</p>`:`<button style="margin-top:10px" data-a="flash" data-v="m${i}">Show the correct sentence</button>`}</div>`).join('')}</div>`,
 (h,n)=>{const Q=S.quiz[n]||{},sc=score(n);return`<div>${h.quiz.map((q,j)=>{const a=Q[j]||{};const lang=q[0].startsWith('Say in English: ');return`<div class="q"><p class="t">${j+1}. ${lang?'Say in English: '+`<span lang="te">${esc(q[0].slice(16))}</span>`:esc(q[0])}</p>${q[1]?`<div class="row">${q[1].map(o=>`<button data-a="ans" data-j="${j}" data-v="${esc(o)}" ${a.c?'disabled':''} class="${a.c?(o===q[2]?'r':o===a.v?'w':''):''}">${esc(o)}</button>`).join('')}</div>`:`<form class="row" data-j="${j}"><input id="q-${n}-${j}" data-q="${j}" aria-label="Your answer to question ${j+1}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(a.v||'')}" ${a.c?'readonly':''}>${a.c?'':'<button>Check</button>'}</form>`}${a.c?`<div class="msg row"><b style="color:var(--${a.ok?'good':'bad'})">${a.ok?'Correct':'Not quite'}</b>${a.ok&&q[1]?'':`<span>${a.ok?'':'Answer: '}${esc(q[2])}</span>`}${/^(as|To sum)$/.test(q[2])?'':play(q[2].split(' / ')[0])}${!a.ok&&lang?`<button data-a="also" data-j="${j}">My answer means the same</button>`:''}</div>`:''}</div>`}).join('')}</div><div class="row"><b style="font-size:22px" aria-live="polite">${sc.n<5?`${sc.n} of 5 answered`:`Your score: ${sc.r} of 5`}</b>${sc.n?'<button data-a="requiz">Try the quiz again</button>':''}</div>`},
 (h,n)=>`<div><h3 style="font-size:24px;line-height:1.25">${esc(h.speak[0])}</h3><p>${te(h.speak[1])}</p></div><div class="ideas">${h.speak[2].map(x=>`<span>${esc(x)}${x.endsWith('...')?'':' ...'}</span>`).join('')}</div>${timer(n===1?30:n===24?120:60)}<div class="row"><b>How did it feel?</b>${['Easy','OK','I will repeat this hour'].map((x,i)=>`<button data-a="feel" data-v="${i}" aria-pressed="${S.feel[n]===i}">${x}</button>`).join('')}</div>`
];
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const timer=s=>`<div class="card"><p class="clock" id="clock">${mmss(clock.id?clock.left:s)}</p><div class="row" style="margin-top:10px"><button class="go" data-a="time" data-v="${s}">${clock.id?'Stop':'Start speaking'}</button></div></div>`;
const stopClock=()=>{clearInterval(clock.id);clock.id=0};
const COL={B:'var(--navy)',I:'var(--maroon)',A:'var(--green)'};
const TEH=['గుర్తు చేసుకోండి','వాక్య నిర్మాణం','వినండి, మూడుసార్లు పలకండి','సొంత వాక్యాలు తయారు చేయండి','సంభాషణ','తప్పులు సరిచేసుకోండి','క్విజ్','ఇప్పుడు మాట్లాడండి'];

function lesson(n){const h=LESSONS[n-1],s=S.step[n]||0,c=COL[h.lvl[0]];
 return`<div style="--c:${c}"><section class="lh"><div class="wrap"><div class="n">${n}</div><div><h1>${esc(h.title)}</h1>${te(h.te)}</div></div></section><nav class="steps" aria-label="Lesson steps">${STEPS.map((x,i)=>`<button data-a="step" data-v="${i}" ${i===s?'aria-current="step"':''} class="${S.seen[n+'.'+i]?'d':''}">${x[0]}</button>`).join('')}</nav><section class="wrap stage"><div class="st"><h2>${STEPS[s][0]} ${te(n===1&&!s?'వార్మప్':TEH[s])}</h2><span>${STEPS[s][1]} min</span></div>${s===0?`<p><b>Goal:</b> ${esc(h.can[0])} ${te(h.can[1])}</p>`:''}${VIEW[s](h,n)}<div class="foot">${s?`<button data-a="step" data-v="${s-1}">Back</button>`:'<a class="row" href="#home">All hours</a>'}${s<7?`<button class="go" data-a="fwd">Next: ${STEPS[s+1][0]}</button>`:`<button class="go" data-a="finish">${n<N?'Finish and open Hour '+(n+1):'Finish the course'}</button>`}</div></section></div>`}

const listing=()=>{const f=find.trim().toLowerCase();const o=LESSONS.map((h,i)=>[i,h.rows.filter(r=>!f||(r[0]+' '+r[2]).toLowerCase().includes(f))]).filter(x=>x[1].length);return o.length?o.map(([i,r])=>`<h3 style="margin-top:22px"><a href="#hour-${i+1}">Hour ${i+1}: ${esc(LESSONS[i].title)}</a></h3>${r.map(x=>phrase(x)).join('')}`).join(''):'<p>No sentence matches. Try a shorter word.</p>'};
const phrases=()=>`<section class="wrap stage"><h1>All the sentences</h1><p>Search in English or Telugu. Tap the speaker to listen.</p><input id="find" type="search" aria-label="Search sentences" placeholder="Try: help, tomorrow, బస్సు" value="${esc(find)}"><div class="row">${slow()}<button data-a="tog" data-k="pron" aria-pressed="${S.pron}">Telugu pronunciation</button><button data-a="tog" data-k="hide" aria-pressed="${S.hide}">Hide English</button></div><div id="list">${listing()}</div></section>`;
const after=()=>`<section class="wrap stage"><h1>After Hour 24</h1><p>Keep speaking for four more weeks. This is where fluency grows.</p><div class="two"><div><h2>Your next four weeks</h2>${WEEKS.map((w,i)=>`<div class="q"><p><b>${w[0]}</b> ${w[1]}<br>${te(w[2])}</p><button style="margin-top:8px" data-a="week" data-v="${i}" aria-pressed="${!!S.week[i]}">${S.week[i]?'Done':'Mark as done'}</button></div>`).join('')}</div><div><h2>Two-minute talk</h2><p>Pick a topic and speak until the clock reaches zero.</p><div class="row" style="margin:12px 0">${TOPICS.map((t,i)=>`<button data-a="topic" data-v="${i}" aria-pressed="${topic===i}">${t}</button>`).join('')}</div>${timer(120)}</div></div></section>`;

const voices=()=>{const L=english().sort((a,b)=>near(a)-near(b));
 const row=(g,line)=>{const k=(T?'c':'b')+g,cur=S.voice[k]||'';const opts=T?['buttery','airy','glassy','rounded'].map(v=>[v,v[0].toUpperCase()+v.slice(1)]):L.map(v=>[v.voiceURI,v.name+' ('+v.lang+')']);
  return`<div class="card"><h2>${g==='male'?'Male':'Female'} voice ${te(g==='male'?'మగ గొంతు':'ఆడ గొంతు')}</h2><div class="row" style="margin-top:12px"><select data-voice="${k}" aria-label="${g==='male'?'Male':'Female'} voice"><option value="">Automatic</option>${opts.map(([v,n])=>`<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(n)}</option>`).join('')}</select>${play(line,'Listen',g)}</div></div>`};
 const lack=!T&&L.length&&['male','female'].filter(g=>!S.voice['b'+g]&&sex(auto(g))!==g);
 return`<section class="wrap stage"><h1>Voices</h1><p>Men in the conversations use the male voice, and women use the female voice. Listen to both. If one sounds wrong, choose another.</p><p>${te('సంభాషణల్లో మగవారికి మగ గొంతు, ఆడవారికి ఆడ గొంతు వినిపిస్తుంది. రెండూ విని చూడండి. సరిగా లేకపోతే వేరేది ఎంచుకోండి.')}</p>${row('male','Hello, I am Ravi. I am from Guntur.')}${row('female','Hello, I am Sana. I am from Kurnool.')}${lack&&lack.length?`<p><b>This device may not have a separate ${lack.join(' or ')} English voice.</b> The page changes the pitch instead. You can add voices in your device settings, under text to speech.</p>`:''}<p>Your choice is saved in this browser.</p></section>`};
const route=()=>{const h=location.hash.slice(1),m=h.match(/^hour-(\d+)$/);return m&&m[1]>=1&&m[1]<=N?+m[1]:h==='phrases'||h==='after'||h==='voices'?h:'home'};
function draw(){const r=route();app.innerHTML=typeof r==='number'?lesson(r):r==='phrases'?phrases():r==='after'?after():r==='voices'?voices():home();const c=$('.steps [aria-current]');if(c){const p=c.parentElement;p.scrollLeft=c.offsetLeft-p.offsetLeft-(p.clientWidth-c.offsetWidth)/2}save()}
function enter(){hush();stopClock();flash={};pick=[];role={me:null,i:0,open:false};shown={};const r=route();if(typeof r==='number'){S.last=r;S.step[r]??=0}draw();scrollTo(0,0)}
/* redraw but keep keyboard focus on the same control */
function redraw(){const a=document.activeElement,k=a?.dataset?.a&&JSON.stringify(a.dataset);draw();if(k)[...app.querySelectorAll('[data-a]')].find(b=>JSON.stringify(b.dataset)===k)?.focus({preventScroll:true})}
const mark=(n,j,v,ok)=>{(S.quiz[n]??={})[j]={v,ok,c:true};redraw()};
const partner=()=>{const x=LESSONS[route()-1].dlg.turns[role.i];if(x&&x[0]!==role.me)say(x[1],null,...part(LESSONS[route()-1],x[0]))};

document.addEventListener('click',async ev=>{
 const b=ev.target.closest('[data-a]');if(!b||b.disabled)return;const n=route(),h=LESSONS[n-1],d=b.dataset,v=d.v;
 switch(d.a){
 case'say':b.classList.contains('on')?hush():say(d.t,b,d.g,!!d.s);break;
 case'all':case'hear':{if(b.classList.contains('on')){hush();break}
  const L=d.a==='all'?h.rows.map(r=>[r[0]]):h.dlg.turns.map(t=>[t[1],...part(h,t[0])]);
  for(const[t,g,second]of L){const p=say(t,b,g,second);if(!await p||!b.isConnected)break}break}
 case'tog':S[d.k]=!S[d.k];redraw();break;
 case'plan':S.plan=+v;redraw();break;
 case'flash':flash[v]=1;redraw();break;
 case'rep':S.reps[d.k]=(S.reps[d.k]||0)>2?0:(S.reps[d.k]||0)+1;redraw();break;
 case'pick':{pick[d.i]=+d.j;if(h.build.every((c,i)=>pick[i]!==undefined)){const k=h.build.map((c,i)=>pick[i]).join('-'),a=S.built[n]??=[];if(!a.includes(k))a.push(k)}redraw();break}
 case'role':hush();role={me:v||null,i:0,open:false};redraw();if(v)partner();break;
 case'open':role.open=true;redraw();{const t=h.dlg.turns[role.i];say(t[1],null,...part(h,t[0]))}break;
 case'next':hush();role.i++;role.open=false;redraw();partner();break;
 case'ans':mark(n,d.j,v,right(h.quiz[d.j],v));break;
 case'also':mark(n,d.j,S.quiz[n][d.j].v,true);break;
 case'requiz':delete S.quiz[n];redraw();break;
 case'feel':S.feel[n]=+v;redraw();break;
 case'week':S.week[v]=!S.week[v];redraw();break;
 case'topic':topic=+v;redraw();break;
 case'time':if(clock.id)stopClock();else{hush();clock.left=+v;clock.id=setInterval(()=>{clock.left--;const c=$('#clock');if(c)c.textContent=mmss(clock.left);if(clock.left<=0){stopClock();toast('Time is up. Well done!');redraw()}},1000)}redraw();break;
 case'step':case'fwd':{const s=S.step[n]||0;if(d.a==='fwd')S.seen[n+'.'+s]=1;const to=d.a==='fwd'?s+1:+v;enterStep(n,to);break}
 case'finish':S.seen[n+'.7']=1;S.done[n]=1;save();location.hash=n<N?'hour-'+(n+1):'after';toast(`Hour ${n} finished.`);break;
 case'reset':if(!shown.reset){shown.reset=1;redraw()}else{S=structuredClone(FRESH);shown={};draw();toast('Progress erased.')}break;
 }});
function enterStep(n,s){hush();stopClock();flash={};pick=[];role={me:null,i:0,open:false};S.step[n]=s;draw();const y=$('.steps').getBoundingClientRect().top+scrollY;if(scrollY>y)scrollTo(0,y);$('.steps [aria-current]').focus({preventScroll:true})}
document.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target,j=f.dataset.j,n=route(),v=f.querySelector('input').value.trim();if(!v)return toast('Type your answer first.');mark(n,j,v,right(LESSONS[n-1].quiz[j],v))});
document.addEventListener('change',ev=>{const t=ev.target;if(t.dataset.voice){hush();S.voice[t.dataset.voice]=t.value;draw();$(`[data-voice="${t.dataset.voice}"]`)?.focus()}});
synth?.getVoices();synth?.addEventListener?.('voiceschanged',()=>{if(route()==='voices'&&!T&&document.activeElement?.tagName!=='SELECT')draw()});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='find'){find=t.value;$('#list').innerHTML=listing()}else if(t.dataset.q){(S.quiz[route()]??={})[t.dataset.q]={v:t.value};save()}});
addEventListener('hashchange',enter);
function start(d){let o=d?.S;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch{}if(o&&typeof o==='object')S={...structuredClone(FRESH),...o};enter()}

const r=document.documentElement.style,k=SITE.colours;
for(const[v,x]of[['--navy',k.main],['--bar',k.topBar],['--maroon',k.intermediate],['--green',k.advanced],['--gold',k.button]])if(x)r.setProperty(v,x);
document.title=SITE.tabTitle;$('#logo').src=SITE.logo;$('#brand').textContent=SITE.brandName;$('#tname').textContent=SITE.trainerName;$('#ttitle').textContent=SITE.trainerTitle;
$('#links').innerHTML=SITE.links.map(l=>`<a href="${esc(l.url)}">${esc(l.text)}</a>`).join(' ');
start();
}

const sb=supabase.createClient(CFG.url,CFG.key);const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const U={about:'About',skills:'Services',exp:'Experience',projects:'Projects',hire:'Contact',hireBtn:'Hire me',see:'View services',cv:'Download CV',aboutT:'About me',skT:'My services',expT:'Work experience',langT:'Languages',pjT:'Projects',edT:'Education',hireT:'Have a project? Write to me',name:'Your name',email:'Email',msg:'What do you need done?',send:'Send message',search:'Search... (Ctrl K)',ctaT:'Do you want to hire me?',ctaP:'Tell me about your project and let us make it happen.',yes:'Yes, hire me',link:'Open link',ok:'Thank you! Your message was sent.',copied:'Email copied',err:'Could not send'};
let D={},tyT,Q='',F=0;
const tr=(o,k)=>o[k+'_en']||o[k]||'';
const dev=()=>matchMedia('(max-width:760px)').matches?'mobile':'desktop';
function track(t,l){try{sb.rpc('track_event',{p_type:t,p_label:l||null,p_device:dev(),p_ref:document.referrer?new URL(document.referrer).hostname:'direct'})}catch(e){}}
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2400)};
const get=async t=>(await sb.from(t).select('*').order(t==='settings'?'id':'sort')).data||[];
const match=o=>!Q||Object.values(o).join(' ').toLowerCase().includes(Q);
function typeIt(words){clearTimeout(tyT);const el=$('#ty');if(!words.length){el.textContent='';return}let w=0,c=0,del=0;
 (function step(){const s=words[w];c+=del?-1:1;el.textContent=s.slice(0,c);let d=del?40:90;
  if(!del&&c===s.length){del=1;d=1400}else if(del&&c===0){del=0;w=(w+1)%words.length;d=400}tyT=setTimeout(step,d)})()}
function count(b){const n=+b.dataset.n,x=b.dataset.s||'',t0=performance.now();(function f(t){const p=Math.min((t-t0)/1400,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)))+x;p<1&&requestAnimationFrame(f)})(t0)}
function clock(){const tz=D.s.timezone;if(!tz||!$('#ck'))return;const f=()=>{try{$('#ck').textContent='🕒 Local time: '+new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',timeZone:tz}).format(new Date())+' ('+tz+')'}catch(e){$('#ck').remove()}};f();setInterval(f,30000)}
function extras(){const s=D.s;$('#avail').hidden=!s.available_text;$('#av').textContent=s.available_text||'';
 if(s.booking_url){$('#book').href=s.booking_url;$('#book').hidden=false}
 const d=tr(s,'tagline')||tr(s,'bio'),t=(s.name||'Portfolio')+(tr(s,'title')?' - '+tr(s,'title'):'');
 [['#mdesc',d],['#ogd',d],['#ogt',t],['#ogi',s.hero_image_url||s.profile_url||s.logo_url||'']].forEach(([q,v])=>v&&$(q).setAttribute('content',v));document.title=t;
 $('#statsec').hidden=!D.stats.length;$('#stats').innerHTML=D.stats.map(o=>`<div class="stat rv"><b data-n="${+o.value||0}" data-s="${esc(o.suffix)}">0</b><span>${esc(o.label)}</span></div>`).join('');
 $('#tmsec').hidden=!D.tms.length;$('#tms').innerHTML=D.tms.map(o=>`<div class="tm rv"><div class="st">${'★'.repeat(Math.max(0,Math.min(5,+o.rating||5)))}</div><p>${esc(o.text)}</p><div class="who">${o.photo_url?`<img src="${esc(o.photo_url)}" alt="">`:''}<div><b>${esc(o.name)}</b><small>${esc(o.role)}</small></div></div></div>`).join('');
 $('#faqsec').hidden=!D.faq.length;$('#faqs').innerHTML=D.faq.map(o=>`<details class="rv"><summary>${esc(o.question)}</summary><p>${esc(o.answer)}</p></details>`).join('');more();more2();reveal()}
function more(){
 $('#toolsec').hidden=!D.tl.length;const it=D.tl.map(o=>`<span><img src="https://cdn.simpleicons.org/${esc((o.slug||'').toLowerCase())}/ffffff" alt="" onerror="this.remove()">${esc(o.name)}</span>`).join('');$('#tools').innerHTML=`<div class="track">${it}${it}</div>`;
 $('#stepsec').hidden=!D.stp.length;$('#steps').innerHTML=D.stp.map((o,i)=>`<div class="step rv"><b>${String(i+1).padStart(2,'0')}</b><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p></div>`).join('');
 $('#pricesec').hidden=!D.pk.length;$('#plans').innerHTML=D.pk.map((o,i)=>`<div class="plan rv ${o.badge?'hot':''}">${o.badge?`<span class="lvl">${esc(o.badge)}</span>`:''}<h3>${esc(o.name)}</h3><div class="price">${esc(o.price)}</div><ul>${(o.features||'').split('\n').filter(x=>x.trim()).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="btn" href="#hire" onclick="plan(${i})">Choose this plan</a></div>`).join('')}
function more2(){$('#certsec').hidden=!D.certs.length;$('#certs').innerHTML=D.certs.map(o=>`<div class="cert rv">${o.image_url?`<img src="${esc(o.image_url)}" alt="" loading="lazy">`:'<span class="tro">🏆</span>'}<div><b>${esc(o.title)}</b><small>${esc(o.issuer)}${o.year?' · '+esc(o.year):''}</small>${o.link?`<a href="${esc(o.link)}" target="_blank" rel="noopener">View credential ↗</a>`:''}</div></div>`).join('');
 $('#postsec').hidden=!D.posts.length;$('#posts').innerHTML=D.posts.map((o,i)=>`<div class="card rv" onclick="openPost(${i})">${ph(o)}<div><span class="tag">${esc(o.published||'')}</span><h3>${esc(o.title)}</h3><p>${esc(o.excerpt)}</p></div></div>`).join('')}
function openPost(i){const o=D.posts[i];track('post_open',o.title);$('#mb').innerHTML=(o.cover_url?`<img src="${esc(o.cover_url)}" alt="">`:'')+`<div class="in"><small>${esc(o.published||'')}</small><h3>${esc(o.title)}</h3>${esc(o.content||o.excerpt)}</div>`;$('#md').classList.add('on')}
function vcard(){const s=D.s,t=`BEGIN:VCARD\nVERSION:3.0\nFN:${s.name||''}\nTITLE:${tr(s,'title')}\n${s.email?'EMAIL:'+s.email+'\n':''}${s.phone?'TEL:'+s.phone+'\n':''}URL:${location.origin}\nEND:VCARD`,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/vcard'}));a.download=(s.name||'contact')+'.vcf';a.click();track('save_contact')}
function share(){track('share');navigator.share?navigator.share({title:document.title,url:location.href}).catch(()=>{}):navigator.clipboard.writeText(location.href).then(()=>toast('Link copied'))}
function wizardSkill(i){close();wizard(tr(D.skills[i],'title'))}
const W={},WS=['What do you need?','What is your budget?','When do you need it?','Tell me about your project','How can I reach you?'];
function wizard(pre){Object.assign(W,{step:0,svc:pre||'',budget:'',time:'',det:'',name:'',email:'',phone:''});track('quote_open',pre||'');$('#wzm').classList.add('on');wzr()}
function wzr(){const i=W.step;let body='';const op=(k,a)=>`<div class="opts">${a.map(x=>`<button type="button" class="chip ${W[k]===x?'on':''}" data-k="${k}" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
 if(i===0)body=op('svc',[...D.skills.map(k=>tr(k,'title')),'Free audit','Something else']);
 if(i===1)body=op('budget',['Under $200','$200 - $500','$500 - $1,000','$1,000+','Not sure yet']);
 if(i===2)body=op('time',['As soon as possible','Within 2 weeks','Within a month','Flexible']);
 if(i===3)body=`<textarea id="wd" rows="5" placeholder="Goals, links, anything useful...">${esc(W.det)}</textarea>`;
 if(i===4)body=`<input id="wn" placeholder="Your name" value="${esc(W.name)}"><input id="we" type="email" placeholder="Email" value="${esc(W.email)}" style="margin-top:12px"><input id="wp" placeholder="WhatsApp / phone (optional)" value="${esc(W.phone)}" style="margin-top:12px">`;
 $('#wzb').innerHTML=`<div class="wzp"><u style="width:${(i+1)*20}%"></u></div><small>Step ${i+1} of 5</small><h3>${WS[i]}</h3>${body}<div class="acts">${i?'<button type="button" class="btn ghost" id="wback">Back</button>':''}<button type="button" class="btn" id="wnext">${i===4?'Send brief':'Next'}</button></div>`}
$('#wzb').onclick=async e=>{const c=e.target.closest('.chip');if(c){W[c.dataset.k]=c.dataset.v;wzr();return}
 if(e.target.id==='wback'){W.step--;wzr();return}if(e.target.id!=='wnext')return;const i=W.step;
 if(i===0&&!W.svc)return toast('Please choose one option');if(i===3)W.det=$('#wd').value.trim();
 if(i<4){W.step++;return wzr()}
 W.name=$('#wn').value.trim();W.email=$('#we').value.trim();W.phone=$('#wp').value.trim();if(!W.name||!/\S+@\S+\.\S+/.test(W.email))return toast('Please enter your name and a valid email');
 e.target.disabled=true;const msg=`[PROJECT BRIEF]\nService: ${W.svc}\nBudget: ${W.budget||'-'}\nTimeline: ${W.time||'-'}\nPhone/WhatsApp: ${W.phone||'-'}\nDetails: ${W.det||'-'}`;
 const{error}=await sb.from('messages').insert({name:W.name,email:W.email,message:msg});e.target.disabled=false;if(error)return toast(U.err+': '+error.message);
 track('quote_submit',W.svc);$('#wzb').innerHTML='<h3>Thank you!</h3><p>Your project brief was sent. I will review it and get back to you by email.</p><div class="acts"><button class="btn" onclick="wzm.classList.remove(\'on\')">Close</button></div>'};
function plan(i){const p=D.pk[i];document.querySelector('[name=message]').value=`Hi! I am interested in the ${p.name} package. `}
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const nb=e.target.querySelector('b[data-n]');nb&&count(nb);io.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.rv:not(.in)').forEach(e=>io.observe(e))}
const close=()=>$('#md').classList.remove('on');
function hireFor(i){close();const k=D.skills[i];document.querySelector('[name=message]').value=`Hi! I would like to hire you for ${tr(k,'title')}. `}
function viewProj(id){close();F=id;lists()}
function open2(t,i){track(t==='skills'?'skill_open':'project_open',tr(D[t][i],'title'));const o=D[t][i],img=o.cover_url,sk=D.skills.find(x=>x.id===o.skill_id);let extra='';
 if(t==='skills'){const cv=o.cv_url||D.s.cv_url;extra=`<p class="acts"><a class="btn" href="#hire" onclick="hireFor(${i})">Hire me for this</a>${cv?`<a class="btn ghost" href="${esc(cv)}" target="_blank" rel="noopener">Download CV</a>`:''}<a class="btn ghost" href="#" onclick="wizardSkill(${i});return false">Get a quote</a><a class="btn ghost" href="#projects" onclick="viewProj(${o.id})">See projects</a></p>`}
 else extra=o.link?`<p class="acts"><a class="btn" href="${esc(o.link)}" target="_blank" rel="noopener">${U.link}</a></p>`:'';
 $('#mb').innerHTML=(img?`<img src="${esc(img)}" alt="">`:'')+`<div class="in">${o.level?`<span class="lvl">⭐ ${esc(o.level)}</span>`:''}${t==='projects'&&sk?`<br><span class="tag">${esc(tr(sk,'title'))}</span>`:''}<h3>${esc(tr(o,'title'))}</h3>${esc(tr(o,'details')||tr(o,'description')||tr(o,'summary'))}${[['Challenge',o.problem],['My solution',o.solution],['Result',o.result]].filter(x=>x[1]).map(x=>`<h4 class="cs">${x[0]}</h4>${esc(x[1])}`).join('')}${extra}</div>`;$('#md').classList.add('on')}
const ph=o=>o.cover_url?`<img src="${esc(o.cover_url)}" alt="" loading="lazy">`:'<div class="ph"></div>';
function lists(){const s=D.s;
 const sk=D.skills.map((o,i)=>[o,i]).filter(([o])=>match(o));
 $('#sk').innerHTML=sk.map(([o,i])=>`<div class="card rv" onclick="open2('skills',${i})">${ph(o)}<div>${o.level?`<span class="lvl">⭐ ${esc(o.level)}</span>`:''}<h3>${esc(tr(o,'title'))}</h3><p>${esc(tr(o,'summary'))}</p></div></div>`).join('')||'<p>No results found.</p>';
 $('#pfil').innerHTML=[{id:0,t:'All'},...D.skills.map(k=>({id:k.id,t:tr(k,'title')}))].map(c=>`<button class="chip ${F===c.id?'on':''}" data-f="${c.id}">${esc(c.t)}</button>`).join('');
 $('#pj').innerHTML=D.projects.map((o,i)=>[o,i]).filter(([o])=>(!F||o.skill_id===F)&&match(o)).map(([o,i])=>{const k=D.skills.find(x=>x.id===o.skill_id);return `<div class="card rv" onclick="open2('projects',${i})">${ph(o)}<div>${k?`<span class="tag">${esc(tr(k,'title'))}</span>`:''}<h3>${esc(tr(o,'title'))}</h3><p>${esc(tr(o,'description'))}</p></div></div>`}).join('')||'<p>No projects found.</p>';
 $('#ex').innerHTML=D.exp.filter(match).map(o=>`<article class="rv"><small>${esc(o.period)}</small><h3>${esc(o.role)}</h3><p>${esc(o.company)}</p><p>${esc(o.details)}</p></article>`).join('');
 $('#ed').innerHTML=D.ed.filter(match).map(o=>`<article class="rv"><small>${esc(o.period)}</small><h3>${esc(tr(o,'institute'))}</h3><p>${esc(tr(o,'degree'))}</p><p>${esc(tr(o,'details'))}</p></article>`).join('');
 $('#lg').innerHTML=D.lang.filter(match).map(o=>`<div class="lang rv"><div><b>${esc(o.name)}</b><span>${esc(o.level)}</span></div><i class="bar"><u style="--w:${+o.percent||0}%"></u></i></div>`).join('');
 reveal()}
function render(){const s=D.s;
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=U[e.dataset.i]);document.querySelectorAll('[data-p]').forEach(e=>e.placeholder=U[e.dataset.p]);
 $('#bn').textContent=$('#fn').textContent=s.name||'';$('#fy').textContent=new Date().getFullYear();document.title=s.name||'Portfolio';
 $('#hn').textContent=tr(s,'title');$('#ht').textContent=tr(s,'tagline');$('#bio').textContent=tr(s,'bio');
 typeIt((tr(s,'roles')||'').split('|').map(x=>x.trim()).filter(Boolean));
 $('#intro').innerHTML=[['💼','Works at',s.works_at],['🎓','Studied at',s.studied_at],['📍','Lives in',s.lives_in],['🏠','From',s.from_place]].filter(x=>x[2]).map(([i,l,v])=>`<li><span>${i}</span>${l} <b>${esc(v)}</b></li>`).join('');
 $('#social').innerHTML=D.soc.map(o=>`<a href="${esc(o.url)}" target="_blank" rel="noopener"><img src="https://cdn.simpleicons.org/${esc((o.platform||'').toLowerCase())}/ffffff" alt="">${esc(o.platform)}</a>`).join('');
 lists();extras()}
(async()=>{document.documentElement.dataset.theme=localStorage.theme||'dark';
 const [[s={}],soc,skills,projects,ed,exp,lang,stats,tms,faq,pk,stp,tl,certs,posts]=await Promise.all(['settings','social_links','skills','projects','education','experience','languages','stats','testimonials','faq','packages','steps','tools','certificates','posts'].map(get));D={s,soc,skills,projects,ed,exp,lang,stats,tms,faq,pk,stp,tl,certs,posts};
 if(s.accent)document.documentElement.style.setProperty('--accent',s.accent);
 if(s.logo_url){$('#logo').src=s.logo_url;$('#fav').href=s.logo_url}else $('#logo').remove();
 if(s.profile_url)$('#pf').src=s.profile_url;else $('#pf').remove();
 if(s.hero_video_url){$('#media').innerHTML=`<video id="v" src="${esc(s.hero_video_url)}" autoplay muted loop playsinline></video>`;}
 else if(s.hero_image_url)$('#media').innerHTML=`<img class="bgimg" src="${esc(s.hero_image_url)}" alt="">`;
 if(s.cv_url){$('#cv').href=s.cv_url;$('#cv').hidden=false}
 let ch='';if(s.email){ch+=`<button id="ce">✉ ${esc(s.email)}</button>`;$('#fm').href='mailto:'+s.email;$('#fm').hidden=false}
 if(s.whatsapp){const w='https://wa.me/'+s.whatsapp.replace(/\D/g,'');ch+=`<a href="${w}" target="_blank" rel="noopener"><img src="https://cdn.simpleicons.org/whatsapp/25d366" width="18" alt="">WhatsApp</a>`;$('#fw').href=w;$('#fw').hidden=false;$('#stw').href=w;$('#stw').hidden=false}
 if(s.phone){ch+=`<a href="tel:${esc(s.phone)}">📞 ${esc(s.phone)}</a>`;$('#fp').href='tel:'+s.phone;$('#fp').hidden=false}
 if(s.booking_url)ch+=`<a href="${esc(s.booking_url)}" target="_blank" rel="noopener">📅 Book a call</a>`;if(s.timezone)ch+='<div class="ck" id="ck"></div>';ch+='<button id="sv">👤 Save contact</button><button id="sh">🔗 Share</button>';$('#chips').innerHTML=ch;$('#sv').onclick=vcard;$('#sh').onclick=share;if($('#ce'))$('#ce').onclick=()=>{navigator.clipboard?.writeText(s.email);toast(U.copied)};
 if(!sessionStorage.v){sessionStorage.v=1;track('view')}render();clock();$('#pre').classList.add('off')})();setTimeout(()=>$('#pre').classList.add('off'),5000);
$('#pfil').onclick=e=>{const b=e.target.closest('.chip');if(b){F=+b.dataset.f;lists()}};
$('#q').oninput=e=>{Q=e.target.value.trim().toLowerCase();lists()};
$('#q').onkeydown=e=>{if(e.key==='Enter')$('#skills').scrollIntoView({behavior:'smooth'})};
$('#th').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;localStorage.theme=t};
$('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';$('#up').classList.toggle('on',h.scrollTop>600)});
addEventListener('keydown',e=>e.key==='Escape'&&close());
$('#md').onclick=e=>e.target.id==='md'&&close();
document.addEventListener('click',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect(),s=document.createElement('span');s.className='rip';s.style.left=e.clientX-r.left-10+'px';s.style.top=e.clientY-r.top-10+'px';b.appendChild(s);setTimeout(()=>s.remove(),600)});
if(matchMedia('(hover:hover)').matches)document.addEventListener('mousemove',e=>{$('#glow').style.left=e.clientX+'px';$('#glow').style.top=e.clientY+'px';const c=e.target.closest?.('.card');document.querySelectorAll('.card').forEach(x=>x!==c&&(x.style.transform=''));if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-4px)`});
$('#hf').onsubmit=async e=>{e.preventDefault();const b=$('#hb');b.disabled=true;
 const{error}=await sb.from('messages').insert(Object.fromEntries(new FormData(e.target)));b.disabled=false;
 if(error)return toast(U.err+': '+error.message);e.target.reset();toast(U.ok)};

$('#mn').onclick=()=>document.querySelector('.links').classList.toggle('open');
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.links').classList.remove('open')));
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#q').focus()}});

(function(){
const root=document.createElement('div');
root.innerHTML=`<button id="cb" aria-label="Chat">💬<i id="cbadge" hidden></i></button><div id="cp" hidden><div class="ch"><div><b>FORHAD AI</b><small>Ask anything or chat live</small></div><button id="cx" aria-label="Close">×</button></div><div class="ctabs"><button data-m="ai" class="on">AI Assistant</button><button data-m="live">Talk to Forhad</button></div><div id="cmsgs"></div><div class="sugg" id="sugg"><button>What services do you offer?</button><button>Show me your best projects</button><button>How can I hire you?</button></div><form id="cform"><input id="cin" placeholder="Type your message..." autocomplete="off" maxlength="1000"><button aria-label="Send">➤</button></form></div>`;
document.body.appendChild(root);const $$=q=>root.querySelector(q);
let mode='ai',ai=[{r:'bot',t:"Hi! I'm FORHAD AI. Ask me about Forhad's services, projects, experience or how to hire him."}],live=[],busy=false,sid=localStorage.sid;
if(!sid||sid.length<16){sid=(crypto.randomUUID?crypto.randomUUID():Date.now()+Math.random().toString(36).slice(2))+'-x';localStorage.sid=sid}
const open=()=>!$$('#cp').hidden;
function draw(){const a=mode==='ai'?ai:live;$$('#cmsgs').innerHTML=(mode==='live'?'<div class="m bot">Send a message and Forhad will reply right here as soon as he is online. Please include your name and what you need. Keep this chat open.</div>':'')+a.map(m=>`<div class="m ${m.r}">${esc(m.t).replace(/\n/g,'<br>')}</div>`).join('')+(busy?'<div class="m bot dots"><i></i><i></i><i></i></div>':'');$$('#cmsgs').scrollTop=1e9;$$('#sugg').hidden=!(mode==='ai'&&ai.length<=1)}
async function pull(){const{data}=await sb.rpc('get_chat',{p_session:sid});if(!data)return;const n=live.length;live=data.map(x=>({r:x.sender==='visitor'?'me':'bot owner',t:x.body,id:x.id}));
 const last=Math.max(0,...data.filter(x=>x.sender!=='visitor').map(x=>x.id));
 if(open()&&mode==='live'){localStorage.seen=last;$$('#cbadge').hidden=true}else $$('#cbadge').hidden=!(last>(+localStorage.seen||0));
 if(live.length!==n&&mode==='live')draw()}
async function send(t){if(!t||busy)return;
 if(mode==='live'){live.push({r:'me',t});draw();localStorage.hasLive='1';await sb.rpc('send_chat',{p_session:sid,p_body:t,p_name:null});pull();return}
 ai.push({r:'me',t});busy=true;draw();
 try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:ai.slice(1).slice(-10).map(m=>({role:m.r==='me'?'user':'model',text:m.t}))})});const j=await r.json();if(j.error)console.error('FORHAD AI:',j.error);ai.push({r:'bot',t:j.reply||('Sorry, the AI is not available right now. Please use the "Talk to Forhad" tab.'+(j.error?' (Reason: '+String(j.error).slice(0,140)+')':''))})}
 catch(e){console.error('FORHAD AI:',e);ai.push({r:'bot',t:'Sorry, the AI is not available right now. Please use the "Talk to Forhad" tab. (Reason: the /api/chat server function was not reached)'})}
 busy=false;draw()}
$$('#cb').onclick=()=>{$$('#cp').hidden=!$$('#cp').hidden;if(open()){track('chat_open');document.getElementById('nudge')?.remove();draw();if(mode==='live')pull();$$('#cin').focus()}};
$$('#cx').onclick=()=>$$('#cp').hidden=true;
$$('.ctabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;root.querySelectorAll('.ctabs button').forEach(x=>x.classList.toggle('on',x===b));draw();if(mode==='live')pull()};
$$('#sugg').onclick=e=>{if(e.target.tagName==='BUTTON')send(e.target.textContent)};
$$('#cform').onsubmit=e=>{e.preventDefault();const v=$$('#cin').value.trim();$$('#cin').value='';send(v)};
setInterval(()=>{if((open()&&mode==='live')||localStorage.hasLive)pull()},3000);
setTimeout(()=>{if(sessionStorage.nudged||open())return;sessionStorage.nudged=1;const n=document.createElement('div');n.id='nudge';n.textContent='👋 Need help? Ask FORHAD AI';n.onclick=()=>{n.remove();$$('#cb').click()};root.appendChild(n);setTimeout(()=>n.remove(),12000)},25000);
})();

document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;const h=a.getAttribute('href')||'';if(h==='#hire')track('hire_click',a.textContent.trim().slice(0,40));else if(h.includes('wa.me'))track('whatsapp_click');else if(a.id==='cv'||/Download CV/.test(a.textContent))track('cv_download');else if(h.startsWith('mailto:'))track('email_click')},true);
const sp=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('.links a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});['about','skills','exp','projects','hire'].forEach(i=>sp.observe($('#'+i)));
addEventListener('scroll',()=>{const h=$('#hire').getBoundingClientRect(),on=scrollY>500&&!(h.top<innerHeight&&h.bottom>0);$('#sticky').classList.toggle('on',on);document.body.classList.toggle('stk',on)});

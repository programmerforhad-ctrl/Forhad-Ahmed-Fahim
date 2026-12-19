const sb=supabase.createClient(CFG.url,CFG.key);const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// fields: [column, type, label, bucket]
const T={
 settings:{l:'Website Info',one:1,f:[['title_en','text','Hero headline'],['name','text','Your name'],['tagline_en','area','Tagline'],['roles_en','text','Typing words, separated by |  (e.g. Digital Marketer | Web Designer)'],['bio_en','area','About me'],['works_at','text','Works at (e.g. Founder at ABC Agency)'],['studied_at','text','Studied at'],['lives_in','text','Lives in'],['from_place','text','From'],['email','text','Email'],['available_text','text','Availability badge text, e.g. Available for new projects (empty = hidden)'],['booking_url','text','Booking link (Calendly, Google Calendar...)'],['timezone','text','Timezone for local time, e.g. Asia/Dhaka (empty = hidden)'],['whatsapp','text','WhatsApp number with country code, e.g. 8801XXXXXXXXX'],['phone','text','Phone'],['accent','color','Theme color'],['logo_url','file','Upload logo','Logo'],['profile_url','file','Profile photo','Profile'],['cv_url','file','Main CV (PDF)','Website Info'],['hero_video_url','file','Homepage video (mp4, loops)','Website Info'],['hero_image_url','file','Background image (if no video)','Website Info']]},
 social_links:{l:'Social Media',f:[['platform','text','Platform (facebook, instagram, youtube, linkedin, github, x, whatsapp, telegram, tiktok)'],['url','text','Link'],['sort','num','Order']]},
 skills:{l:'Skills / Services',f:[['title_en','text','Title'],['summary_en','text','Short text'],['level','sel','Level',['Expert','Specialist','Advanced','Professional']],['details_en','area','Details'],['cover_url','file','Cover photo','Skills 01'],['cv_url','file','CV for this service (PDF)','Website Info'],['sort','num','Order']]},
 projects:{l:'Projects',f:[['title_en','text','Title'],['description_en','area','Description'],['skill_id','skill','Related skill / service'],['problem','area','Case study: the challenge'],['solution','area','Case study: my solution'],['result','area','Case study: the result (numbers help!)'],['link','text','Live link'],['cover_url','file','Cover photo','Project 01'],['sort','num','Order']]},
 experience:{l:'Experience',f:[['role','text','Job title'],['company','text','Company'],['period','text','Period (e.g. 2023 - Present)'],['details','area','Details'],['sort','num','Order']]},
 languages:{l:'Languages',f:[['name','text','Language'],['level','sel','Level',['Native','Fluent','Professional','Intermediate','Basic']],['percent','num','Proficiency % (0-100)'],['sort','num','Order']]},
 education:{l:'Education',f:[['institute_en','text','Institute'],['degree_en','text','Degree'],['period','text','Period'],['details_en','area','Details'],['image_url','file','Photo','Education'],['sort','num','Order']]},
 stats:{l:'Stats',f:[['label','text','Label (e.g. Projects completed)'],['value','num','Number'],['suffix','text','Suffix (e.g. +)'],['sort','num','Order']]},
 testimonials:{l:'Client Reviews',f:[['name','text','Client name'],['role','text','Role / company'],['text','area','Review text'],['rating','num','Stars (1-5)'],['photo_url','file','Client photo','Profile'],['sort','num','Order']]},
 faq:{l:'FAQ',f:[['question','text','Question'],['answer','area','Answer'],['sort','num','Order']]},
 packages:{l:'Pricing Packages',f:[['name','text','Package name (e.g. Starter)'],['price','text','Price (e.g. $99)'],['badge','text','Badge (e.g. Most popular, empty = none)'],['features','area','Features, one per line'],['sort','num','Order']]},
 steps:{l:'How I Work',f:[['title','text','Step title'],['text','area','Description'],['sort','num','Order']]},
 tools:{l:'Tools / Brands',f:[['name','text','Name (e.g. Meta Ads)'],['slug','text','Icon name from simpleicons.org (e.g. meta, googleads, canva, wordpress)'],['sort','num','Order']]},
 certificates:{l:'Certificates & Awards',f:[['title','text','Title'],['issuer','text','Issued by'],['year','text','Year'],['image_url','file','Image / badge','Education'],['link','text','Credential link'],['sort','num','Order']]},
 posts:{l:'Insights (Blog)',f:[['title','text','Title'],['published','text','Date text (e.g. Dec 2026)'],['excerpt','area','Short summary'],['content','area','Full article'],['cover_url','file','Cover image','Website Info'],['sort','num','Order']]},
 chat:{l:'Live Chat',f:[]},
 analytics:{l:'Analytics',f:[]},
 messages:{l:'Messages',ro:1,f:[['name'],['email'],['message']]}
};
let SK=[];
(async()=>{const{data:{session}}=await sb.auth.getSession();if(!session)return $('#login').style.display='grid';
 $('#app').style.display='block';$('#tabs').innerHTML=Object.keys(T).map(k=>`<button data-k="${k}">${T[k].l}</button>`).join('')+'<button id="out">Logout</button>';
 $('#tabs').onclick=e=>{const k=e.target.dataset.k;if(k)load(k);if(e.target.id==='out')sb.auth.signOut().then(()=>location.reload())};load('settings')})();
$('#lf').onsubmit=async e=>{e.preventDefault();const{error}=await sb.auth.signInWithPassword({email:$('#em').value,password:$('#pw').value});error?alert(error.message):location.reload()};
async function load(k){clearInterval(window.cT);if(k==='projects')SK=(await sb.from('skills').select('id,title,title_en')).data||[];document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
 if(k==='chat')return chatView();if(k==='analytics')return analyticsView();const t=T[k];let q=sb.from(k).select('*');q=k==='messages'?q.order('created_at',{ascending:false}):q.order(t.one?'id':'sort');const{data:dd,error:er}=await q;if(er){$('#main').innerHTML='<p style="color:#ff8080;font-size:18px">Could not load data: '+esc(er.message)+'<br><br>Fix: run setup.sql in the Supabase SQL Editor.</p>';return}const data=dd||[];
 if(t.one)return form(k,data[0]||{id:1});
 $('#main').innerHTML=(t.ro?'':'<p><button class="btn sm" id="nw">+ Add new</button></p>')+(data.length?data.map(r=>`<div class="row"><div><b>${esc(r[t.f[0][0]])}</b><small>${esc(r[t.f[1]?.[0]]||'')} ${t.ro?esc(r.message):''}</small></div><div>${t.ro?'':`<button class="btn sm" data-e="${r.id}">Edit</button> `}<button class="btn ghost sm" data-d="${r.id}">Delete</button></div></div>`).join(''):'<p>Nothing here yet.</p>');
 $('#nw')&&($('#nw').onclick=()=>form(k,{}));
 $('#main').onclick=async e=>{const d=e.target.dataset;if(d.e)form(k,data.find(r=>r.id==d.e));if(d.d&&confirm('Delete this item?')){await sb.from(k).delete().eq('id',d.d);load(k)}}}
function form(k,r){const t=T[k];$('#main').innerHTML=`<form id="ef"><h2>${t.l}</h2>`+t.f.map(([n,ty,lb,bk])=>`<label>${lb}${ty==='sel'?`<select name="${n}">${bk.map(o=>`<option ${r[n]===o?'selected':''}>${o}</option>`).join('')}</select>`:ty==='skill'?`<select name="${n}"><option value="">- none -</option>${SK.map(o=>`<option value="${o.id}" ${r[n]==o.id?'selected':''}>${esc(o.title_en||o.title)}</option>`).join('')}</select>`:ty==='area'?`<textarea name="${n}" rows="4">${esc(r[n])}</textarea>`:ty==='color'?`<input type="color" name="${n}" value="${esc(r[n]||'#5b8cff')}">`:ty==='num'?`<input type="number" name="${n}" value="${esc(r[n]??0)}">`:`<input name="${n}" value="${esc(r[n])}">`}${ty==='file'?`<input type="file" data-f="${n}" data-b="${bk}" accept="image/*,video/*">`:''}</label>`).join('')+'<button class="btn" id="sv">Save</button> <button type="button" class="btn ghost" onclick="load(\''+k+'\')">Cancel</button></form>';
 $('#ef').onsubmit=async e=>{e.preventDefault();$('#sv').textContent='Saving...';const v={};
  for(const[n,ty]of t.f.map(x=>[x[0],x[1]]))v[n]=ty==='num'?+e.target[n].value:ty==='skill'?(e.target[n].value?+e.target[n].value:null):e.target[n].value;
  for(const f of e.target.querySelectorAll('input[type=file]')){const file=f.files[0];if(!file)continue;
   const p=Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_');const{error}=await sb.storage.from(f.dataset.b).upload(p,file);
   if(error){alert('Upload failed ('+f.dataset.b+'): '+error.message);$('#sv').textContent='Save';return}
   v[f.dataset.f]=sb.storage.from(f.dataset.b).getPublicUrl(p).data.publicUrl}
  const{error}=t.one?await sb.from(k).upsert({...v,id:1}):r.id?await sb.from(k).update(v).eq('id',r.id):await sb.from(k).insert(v);
  if(error){alert(error.message);$('#sv').textContent='Save'}else{alert('Saved');load(k)}}}

function chatView(){const m=$('#main');m.innerHTML='<div class="cv"><div id="cl"></div><div id="ct"><p style="color:var(--mute)">Select a conversation. Keep this tab open to receive new messages.</p></div></div>';let cur=null,all=[],lastV=-1;
 const thread=()=>{const b=$('#cm');if(!b)return;const keep=b.scrollTop+b.clientHeight>=b.scrollHeight-40;b.innerHTML=all.filter(x=>x.session_id===cur).map(x=>`<div class="bb ${x.sender}">${esc(x.body)}<small>${new Date(x.created_at).toLocaleString()}</small></div>`).join('');if(keep)b.scrollTop=b.scrollHeight};
 const list=()=>{const g={};all.forEach(x=>g[x.session_id]=x);$('#cl').innerHTML=Object.values(g).sort((a,b)=>b.id-a.id).map(x=>`<div class="ci ${x.session_id===cur?'on':''}" data-s="${x.session_id}"><b>Visitor ${x.session_id.slice(0,4)}</b>${x.sender==='visitor'?' 🔴':''}<small>${esc(x.body.slice(0,60))}</small></div>`).join('')||'<p style="color:var(--mute)">No chats yet.</p>'};
 const pull=async()=>{const{data}=await sb.from('chat_messages').select('*').order('id');all=data||[];const v=Math.max(0,...all.filter(x=>x.sender==='visitor').map(x=>x.id));
  if(lastV>=0&&v>lastV){try{const a=new AudioContext(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start();setTimeout(()=>o.stop(),180)}catch(e){}}lastV=v;list();thread()};
 $('#cl').onclick=e=>{const c=e.target.closest('.ci');if(!c)return;cur=c.dataset.s;$('#ct').innerHTML='<div id="cm"></div><form id="cf"><input id="cinp" placeholder="Type your reply..." autocomplete="off"><button class="btn sm">Send</button></form>';
  $('#cf').onsubmit=async ev=>{ev.preventDefault();const v=$('#cinp').value.trim();if(!v)return;$('#cinp').value='';await sb.from('chat_messages').insert({session_id:cur,sender:'owner',body:v});pull()};list();thread();$('#cm').scrollTop=1e9};
 pull();window.cT=setInterval(pull,3000)}

async function analyticsView(){const m=$('#main');m.innerHTML='Loading...';
 const{data:dd,error}=await sb.from('events').select('*').gte('created_at',new Date(Date.now()-30*864e5).toISOString()).order('id',{ascending:false}).limit(1000);
 if(error){m.innerHTML='<p style="color:#ff8080">'+esc(error.message)+' - run update4.sql in Supabase.</p>';return}
 const ev=dd||[],views=ev.filter(e=>e.type==='view'),cnt=t=>ev.filter(e=>e.type===t).length;
 const by=(f,fl)=>{const o={};ev.filter(fl).forEach(e=>{const k=f(e)||'-';o[k]=(o[k]||0)+1});return Object.entries(o).sort((a,b)=>b[1]-a[1])};
 const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return[d.toLocaleDateString('en-US',{weekday:'short'}),views.filter(e=>new Date(e.created_at).toDateString()===d.toDateString()).length]}),mx=Math.max(1,...days.map(d=>d[1]));
 const card=(t,n)=>`<div class="kp"><b>${n}</b><span>${t}</span></div>`,list=(t,a)=>`<div class="kl"><h3>${t}</h3>${a.slice(0,8).map(([k,v])=>`<div class="kr"><span>${esc(k)}</span><b>${v}</b></div>`).join('')||'<small>No data yet</small>'}</div>`;
 m.innerHTML=`<h2>Analytics <small style="color:var(--mute);font-size:14px">last 30 days, latest 1000 events</small></h2><div class="kg">${card('Visits',views.length)}${card('Quotes started',cnt('quote_open'))}${card('Quotes sent',cnt('quote_submit'))}${card('Hire clicks',cnt('hire_click'))}${card('WhatsApp clicks',cnt('whatsapp_click'))}${card('CV downloads',cnt('cv_download'))}${card('Chat opens',cnt('chat_open'))}${card('Contact saves',cnt('save_contact'))}</div>
 <div class="kl"><h3>Visits, last 7 days</h3><div class="bars">${days.map(([d,n])=>`<div><u style="height:${n/mx*100}%"></u><b>${n}</b><small>${d}</small></div>`).join('')}</div></div>
 <div class="kg2">${list('Traffic sources',by(e=>e.referrer,e=>e.type==='view'))}${list('Devices',by(e=>e.device,e=>e.type==='view'))}${list('Top services viewed',by(e=>e.label,e=>e.type==='skill_open'))}${list('Top projects viewed',by(e=>e.label,e=>e.type==='project_open'))}</div>`}

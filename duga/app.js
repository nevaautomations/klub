// Duga iz zaglavlja škole: svaka traka [x, y, širina] od lijevog ruba do vrha repa
const RIB=[
['#4b58a3','Здравствуйте',30,[[-60,362,44],[300,318,44],[690,392,34],[960,410,16],[1120,352,14],[1262,236,14],[1350,60,0]]],
['#327ba3','Buenos días',23,[[-60,322,44],[300,278,44],[690,366,44],[960,438,36],[1180,418,34],[1330,290,20],[1412,70,0]]],
['#4cb5c3','Bonjour',17,[[-60,282,42],[300,237,42],[690,322,42],[940,396,20],[1150,340,16],[1310,200,12],[1416,34,0]]],
['#4cb04b','Buongiorno',28,[[-60,243,42],[300,196,42],[690,281,42],[1000,384,20],[1200,382,16],[1350,262,12],[1432,90,0]]],
['#f6d31c','Good morning',18,[[-60,203,42],[300,155,42],[690,240,42],[1020,354,30],[1210,352,26],[1320,276,14],[1346,164,0]]],
['#e4883a','Guten Tag',26,[[-60,163,42],[300,114,42],[690,198,42],[1020,302,38],[1200,308,36],[1340,236,26],[1426,50,0]]],
['#e63c3c','Dobar dan',12,[[-60,118,50],[300,70,50],[690,152,46],[1000,236,36],[1190,226,32],[1300,166,24],[1372,42,0]]]];
const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
function spine(k){const o=[];for(let i=0;i<k.length-1;i++){const a=k[i-1]||k[i],b=k[i],c=k[i+1],d=k[i+2]||c;for(let s=0;s<16;s++)o.push([0,1,2].map(j=>cr(a[j],b[j],c[j],d[j],s/16)))}o.push(k[k.length-1]);return o}
const P=a=>a.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
let wn=0;
function wave(el){const tx=el.hasAttribute('data-text'),z=el.closest('.hero')?.66:1;let s='';const n='v'+wn++;
 RIB.forEach(([c,t,at,k],i)=>{const m=spine(k).map(p=>[p[0],p[1]*z,p[2]*z]),u=[],d=[];m.forEach((p,j)=>{const a=m[Math.max(0,j-1)],b=m[Math.min(m.length-1,j+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=Math.max(0,p[2])/2+.4,x=(b[1]-a[1])/l*w,y=(b[0]-a[0])/l*w;u.push([p[0]+x,p[1]-y]);d.unshift([p[0]-x,p[1]+y])});
  const sh='M'+P(u)+'L'+P(d)+'Z';
  s+='<path d="'+sh+'" transform="translate(0 5)" fill="#1d1533" opacity=".16"/><path d="'+sh+'" fill="'+c+'"/>';
  if(tx)s+='<path id="'+n+i+'" d="M'+P(m)+'" fill="none"/><text dy="7"'+(i==4||i==5?' class="dk"':'')+'><textPath href="#'+n+i+'" startOffset="'+at+'%">'+t+'</textPath></text>'});
 el.setAttribute('viewBox','0 0 1440 '+470*z);el.setAttribute('aria-hidden','true');el.innerHTML='<g>'+s+'</g>'}
document.querySelectorAll('svg.wave').forEach(wave);
document.querySelectorAll('.doors svg').forEach(e=>{e.setAttribute('viewBox','0 0 190 54');e.setAttribute('aria-hidden','true');e.innerHTML='<path d="M0 26C46-8 78 46 124 42C154 39 174 24 190 2C180 34 158 54 122 54C74 54 44 12 0 26Z" fill="'+e.dataset.c+'"/>'});
const API='https://ivan-kukoleca-automation.app.n8n.cloud/webhook/duga-chat';
const EN=document.documentElement.lang==='en',$=s=>document.querySelector(s);
const L=EN?{open:'Ask us anything',sub:'Virtual assistant (AI)',ph:'Type your question…',send:'Send',note:'AI can make mistakes. Please confirm important details with the school.',hi:'Hello! I am Duga’s virtual assistant (AI).\n\nAsk me about courses and prices, or book a free placement test.',chips:[['Free placement test','I would like to book a free placement test.'],['Prices','How much are the courses?']],err:'Sorry, I can’t answer right now. Call us on +385 1 2319 661 or write to info@duga-skola.com.'}
:{open:'Pitajte nas',sub:'Virtualni asistent (AI)',ph:'Napišite pitanje…',send:'Pošalji',note:'AI može pogriješiti. Važno potvrdite sa školom.',hi:'Dobar dan! Ja sam virtualni asistent škole Duga (AI).\n\nPitajte me o tečajevima i cijenama ili upišite besplatni razredbeni test.',chips:[['Razredbeni test','Želim upisati besplatni razredbeni test.'],['Cijene','Koliko koštaju tečajevi?'],['Tečaj za tvrtku','Zanima me tečaj za zaposlenike tvrtke.'],['English','Hi! I would like to learn Croatian.']],err:'Trenutno ne mogu odgovoriti. Nazovite 01 2319 661 ili pišite na info@duga-skola.com.'};
const ROOT=document.querySelector('link[href*="style.css"]').getAttribute('href').split('style.css')[0];
const MK='<img src="'+ROOT+'logo.jpg" alt="">';document.body.insertAdjacentHTML('beforeend','<button id="cb">'+L.open+'</button><div id="cw" role="dialog" aria-label="Chat"><div class="ch">'+MK+'<div><b>Škola Duga</b><span>'+L.sub+'</span></div><button id="cx" aria-label="Zatvori">×</button></div><div id="cm" aria-live="polite"></div><form class="cf"><input id="ci" aria-label="'+L.ph+'" placeholder="'+L.ph+'" autocomplete="off" maxlength="800"><button>'+L.send+'</button></form><div class="cn">'+L.note+'</div></div>');
let st;try{st=JSON.parse(sessionStorage.getItem('duga_chat'))}catch(e){}
st=st||{sid:'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),h:[]};
const TJ=['de','en','it','fr','es','hr','sl','da','sv','no','ru'],cm=$('#cm');let busy=false;let KOD='';try{const k=(new URLSearchParams(location.search).get('kod')||'').toUpperCase().replace(/[^A-Z0-9-]/g,'').slice(0,16);if(k)sessionStorage.setItem('duga_kod',k);KOD=sessionStorage.getItem('duga_kod')||''}catch(e){}
function bub(t,w){const d=document.createElement('div');d.className='m '+w;let k;if(w==='a')t=t.replace(/\s*\[TEST:(\w+)\]\s*/gi,(_,c)=>{c=c.toLowerCase();if(TJ.includes(c))k=c;return '\n'}).trim();d.textContent=t;cm.appendChild(d);if(k){const a=document.createElement('a');a.className='tl';a.href=ROOT+'test/?j='+k;a.textContent=EN||k==='hr'?'Take the level test':'Riješite test razine';cm.appendChild(a)}cm.scrollTop=cm.scrollHeight;return d}
function start(){bub(L.hi,'a');if(st.h.length)st.h.forEach(x=>bub(x.t,x.r));else{const c=document.createElement('div');c.className='chips';L.chips.forEach(([a,m])=>{const b=document.createElement('button');b.type='button';b.textContent=a;b.onclick=()=>send(m);c.appendChild(b)});cm.appendChild(c)}}
async function send(m){m=(m||'').trim();if(!m||busy)return;busy=true;cm.querySelector('.chips')?.remove();bub(m,'u');const t=bub('','a ty');let r;
 try{r=(await(await fetch(API,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sessionId:st.sid,message:m,kod:KOD,history:st.h.slice(-14)})})).json()).reply}catch(e){}
 t.remove();bub(r||L.err,'a');if(r){st.h.push({r:'u',t:m},{r:'a',t:r});sessionStorage.setItem('duga_chat',JSON.stringify(st))}busy=false}
function openChat(m){$('#cw').classList.add('open');$('#cb').style.display='none';if(!cm.children.length)start();m?send(m):$('#ci').focus()}
function closeChat(){$('#cw').classList.remove('open');$('#cb').style.display=''}
$('#cb').onclick=()=>openChat();$('#cx').onclick=closeChat;addEventListener('keydown',e=>{if(e.key==='Escape')closeChat()});
$('.cf').onsubmit=e=>{e.preventDefault();const v=$('#ci').value;if(busy)return;$('#ci').value='';send(v)};
document.querySelectorAll('[data-chat]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openChat(b.dataset.chat)}));
if(location.hash==='#test'){const q=new URLSearchParams(location.search),j=(q.get('j')||'').slice(0,30),r=(q.get('r')||'').slice(0,2);setTimeout(()=>openChat(j?(EN?'I would like to book a free placement test. My language is '+j+' and the test on your website put me at level '+r+'.':'Želim upisati besplatni razredbeni test. Jezik je '+j+', a test na webu mi je dao razinu '+r+'.'):'Želim upisati besplatni razredbeni test.'),600);history.replaceState(null,'',location.pathname)}
if(location.hash==='#tvrtka'){const q=new URLSearchParams(location.search),j=(q.get('j')||'').slice(0,30),r=(q.get('r')||'').slice(0,2);let f='';try{f=sessionStorage.getItem('duga_tv')||''}catch(e){}setTimeout(()=>openChat('Želimo dogovoriti razgovor o tečaju jezika za našu tvrtku'+(f?' ('+f+')':'')+'.'+(j?' Test na webu je pokazao: '+j+', razina '+r+'.':'')),600);history.replaceState(null,'',location.pathname)}
if(KOD){const g=document.createElement('div');g.className='gift';g.innerHTML='<div class="w"><p><b>'+(EN?'A friend got you €20 off your course.':'Prijatelj Vam daruje 20 € popusta na upis.')+'</b> '+(EN?'Code ':'Kod ')+KOD+(EN?' is already saved.':' je već zabilježen.')+'</p><button>'+(EN?'Book a free placement test':'Upišite razredbeni test')+'</button></div>';document.body.prepend(g);g.querySelector('button').onclick=()=>openChat(EN?'I would like to book a free placement test. I have a friend\'s referral.':'Želim upisati besplatni razredbeni test. Imam preporuku prijatelja.')}
if(location.hash==='#chat')setTimeout(()=>openChat(),600);
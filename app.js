const G=['LUNEDI','MARTEDI','MERCOLEDI','GIOVEDI','VENERDI','SABATO','DOMENICA'];
const GN=['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'];
const E={colazione:'☕',spuntino:'🍎',pranzo:'🍝',spuntino_2:'🥨',cena:'🍲',dopo_cena:'🍫'};
const SN={ESTATE:'Estate 1',ESTATE2:'Estate 2',INVERNO:'Inverno',PRIMAVERA:'Primavera'};
const ML={colazione:'Colazione',spuntino:'Spuntino',pranzo:'Pranzo',spuntino_2:'Merenda',cena:'Cena',dopo_cena:'Dopo cena'};
const MAIN=['colazione','pranzo','cena'];
// Nome|forme cercate (parole intere)
const CAT={
'🥬 Verdure':'Asparagi;Avocado;Barbabietola;Bietola;Broccoli;Carciofi;Carote|carote|carota;Cavolfiore;Cavolo;Cetrioli|cetrioli|cetriolo;Cicoria;Cipolla|cipolla|cipolle;Fagiolini;Finocchi|finocchi|finocchio;Funghi;Insalata;Lattuga;Melanzane;Peperoni|peperoni|peperone;Pomodori|pomodori|pomodoro|pomodorini;Porri;Radicchio;Rucola;Scarola;Sedano;Spinaci|spinaci|spinacini;Valeriana;Zucca;Zucchine|zucchine|zucchina',
'🍓 Frutta':'Ananas;Anguria;Arancia;Banana|banana|banane;Fragole;Kiwi;Mango;Mela|mela|mele;Melone;Mirtilli;Pere|pere|pera;Pesche|pesca|pesche;Uva;Limone',
'🐟 Pesce':'Acciughe;Branzino|branzino|spigola;Cernia;Dentice;Gamberi|gamberi|gamberetti;Merluzzo;Nasello;Orata;Pesce;Pesce spada;Platessa;Polpo|polpo|polipo;Rombo;Salmone;Sardine;Sgombro;Sogliola;Tonno;Trota',
'🍗 Carne e uova':'Bresaola;Coniglio;Manzo;Pollo;Prosciutto;Tacchino;Vitello;Uova|uova|uovo|frittata',
'🫘 Legumi e vegetali':'Burger vegetali;Ceci|farina di ceci|ceci;Edamame;Fagioli;Hummus;Lenticchie;Piselli;Tempeh;Tofu',
'🌾 Cereali e pane':'Avena|avena|porridge;Cous cous|cous cous|couscous;Crackers;Crostini;Farro;Fresella|fresella|freselle;Gallette;Gnocchi;Grano saraceno;Granola;Orzo;Pane|pane|segale;Pasta;Patate|patate|patata;Piadina;Polenta;Quinoa;Riso|riso|risotto;Teff;Wasa',
'🧀 Latticini':'Feta;Fiocchi di latte;Mozzarella|mozzarella|mozzarelline;Parmigiano|parmigiano|grana;Philadelphia;Ricotta;Yogurt',
'🥜 Altro':'Frutta secca;Mandorle;Nocciole;Noci;Cioccolato;Cacao;Miele;Pesto;Olive;Semi di chia;Latte'};
const ING=[];for(const[c,l]of Object.entries(CAT))for(const x of l.split(';')){const[n,...f]=x.split('|');ING.push({n,c,f:f.length?f:[n.toLowerCase()]})}
const FORMS=ING.flatMap(i=>i.f.map(f=>[f,i])).sort((a,b)=>b[0].length-a[0].length);
const rx=f=>new RegExp('(?<![a-zàèéìòù])'+f+'(?![a-zàèéìòù])','g');
const RX=FORMS.map(([f,i])=>[rx(f),i]);
const cache=new Map();
function found(text){
 let r=cache.get(text);if(r)return r;
 let t=text.toLowerCase();r=new Set();
 for(const[x,i]of RX){x.lastIndex=0;if(x.test(t)){r.add(i);t=t.replace(x,' ')}}
 cache.set(text,r);return r
}
const GOALS=[['Pesce',i=>i.c.includes('Pesce'),3],['Uova',i=>i.n==='Uova',4],['Legumi e derivati',i=>i.c.includes('Legumi'),5],
 ['Carne bianca',i=>['Pollo','Tacchino','Coniglio'].includes(i.n),1],['Formaggi',i=>i.c.includes('Latticini')&&i.n!=='Yogurt',1,2]];
// conta i pasti principali che contengono la categoria
function score(days){
 const meals=days.filter(Boolean).flatMap(d=>MAIN.map(k=>d.menu[k]).filter(Boolean)).map(found);
 return GOALS.map(([n,test,min,max])=>{const c=meals.filter(s=>[...s].some(test)).length;return{n,c,min,max,ok:c>=min&&(!max||c<=max)}})
}
const KEY='dieta-v1';
let db={weeks:[],lists:[]};
try{db=Object.assign(db,JSON.parse(localStorage.getItem(KEY)))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){alert('Salvataggio non riuscito')}};
const today=()=>(new Date().getDay()+6)%7;
const month=new Date().getMonth();
let st={tab:'oggi',s:month>=4&&month<=8?'ESTATE':month>=2&&month<=3?'PRIMAVERA':'INVERNO',w:'SETTIMANA_1',d:today(),q:'',week:null,list:null};
let want={},genSeason=st.s;
const quote=FRASI[Math.floor(Math.random()*FRASI.length)];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cap=t=>t[0]+t.slice(1).toLowerCase();
const num=w=>w.split('_')[1];

const m=document.getElementById('m'),n=document.getElementById('n'),veil=document.getElementById('veil'),sheet=document.getElementById('sheet');
const P={oggi:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',menu:'<path d="M7 2v8a2 2 0 0 1-2 2v10M5 2v6M9 2v6a2 2 0 0 1-2 2M17 22V2c-3 1-4 5-4 9h4"/>',settimane:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',spesa:'<path d="M3 4h2l2.5 11h11L21 7H6M9 20h.01M17 20h.01"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;
let acts=[],sacts=[],bag=acts;
const btn=(label,fn,cls='btn')=>{bag.push(fn);return `<button class="${cls}" data-${bag===acts?'a':'s'}="${bag.length-1}">${label}</button>`};
document.addEventListener('click',async e=>{
 const s=e.target.closest('[data-s]'),a=e.target.closest('[data-a]');
 if(s){await sacts[s.dataset.s]();render()}else if(a){await acts[a.dataset.a]();render()}else if(e.target===veil)close()
});
const go=o=>()=>{Object.assign(st,o);scrollTo(0,0)};
let onClose=null;
function open(title,body){
 const y=veil.classList.contains('on')?sheet.scrollTop:0;
 sacts=[];bag=sacts;
 sheet.innerHTML=`<div class="grip"></div><h3>${title}</h3>${body()}${btn('Chiudi',close,'btn ghost wide')}`;
 bag=acts;veil.classList.add('on');sheet.scrollTop=y
}
function close(){veil.classList.remove('on');if(onClose){const f=onClose;onClose=null;f(null)}}
function ask(title,value,ok='Salva'){
 return new Promise(res=>{
  close();open(title,()=>(value===null?'':`<input id="ans" value="${esc(value)}" autocomplete="off">`)+btn(ok,()=>{const i=document.getElementById('ans');const v=i?i.value.trim():true;onClose=null;close();res(v||null)},'btn primary wide'));
  onClose=res
 })
}
const confirmS=(t,ok='Conferma')=>ask(t,null,ok);
const askName=d=>ask('Nome della settimana',d);
function toast(t){const x=document.getElementById('toast');x.textContent=t;x.classList.add('on');setTimeout(()=>x.classList.remove('on'),2200)}
const head=(t,sub,back)=>`<header>${back?btn('‹ Indietro',back,'back'):''}<h1>${t}</h1>${sub?`<p>${sub}</p>`:''}</header>`;
const meal=([k,v])=>`<div class="card meal ${k}"><i>${E[k]||'🍴'}</i><div><b>${ML[k]||k}</b><span>${esc(v)}</span></div></div>`;
const meals=menu=>Object.entries(menu).map(meal).join('');
const empty=(ico,t)=>`<div class="empty"><i>${ico}</i>${t}</div>`;
const goalBars=days=>score(days).map(g=>`<div class="goal ${g.ok?'ok':''}"><div><span>${g.n}</span><small>${g.c} / ${g.max?g.min+'-'+g.max:g.min}</small></div><u><s style="width:${Math.min(100,g.c/g.min*100)}%"></s></u></div>`).join('');
function goals(w){open('Obiettivi della settimana',()=>goalBars(w.days)+'<p class="note">Conta i pasti tra colazione, pranzo e cena. Il pasto libero non è conteggiato.</p>')}
const dayObj=(s,w,i)=>({from:`${SN[s]} · sett. ${num(w)} · ${GN[i]}`,menu:MENU[s][w][G[i]]});
const allDays=s=>Object.keys(s==='TUTTE'?MENU:{[s]:1}).flatMap(k=>Object.keys(MENU[k]).flatMap(w=>G.map((g,i)=>MENU[k][w][g]&&dayObj(k,w,i)).filter(Boolean)));

function items(days,snacks){
 const count=new Map();
 for(const d of days)for(const[k,v]of Object.entries(d.menu))if(snacks||MAIN.includes(k))for(const i of found(v))count.set(i,(count.get(i)||0)+1);
 return [...count].map(([i,x])=>({n:i.n+(x>1?` (${x} pasti)`:''),c:i.c,ok:false})).sort((a,b)=>(a.c+a.n).localeCompare(b.c+b.n))
}
async function generate(){
 const pool=allDays(genSeason),need=Object.entries(want).filter(([,q])=>q>0);
 const has=d=>new Set(MAIN.flatMap(k=>d.menu[k]?[...found(d.menu[k])].map(i=>i.n):[]));
 const info=new Map(pool.map(d=>[d,has(d)]));
 let best,bs=-1e9;
 for(let t=0;t<4000;t++){
  const p=[...pool];const days=[];for(let i=0;i<7;i++)days.push(p.splice(Math.random()*p.length|0,1)[0]);
  let s=0;
  for(const[name,q]of need)s+=100*Math.min(q,days.filter(d=>info.get(d).has(name)).length);
  for(const g of score(days))s-=10*(g.c<g.min?g.min-g.c:g.max&&g.c>g.max?g.c-g.max:0);
  if(s>bs){bs=s;best=days}
 }
 const name=await askName('Settimana '+(db.weeks.length+1));if(!name)return;
 const miss=need.map(([nm,q])=>{const c=best.filter(d=>info.get(d).has(nm)).length;return c<q?`${nm}: ${c} giorni su ${q}`:null}).filter(Boolean);
 const w={name,days:best};db.weeks.unshift(w);save();want={};close();Object.assign(st,{week:w,tab:'settimane'});scrollTo(0,0);render();
 if(miss.length)open('Fatto, con una nota',()=>`<p>Non è stato possibile accontentare tutto:</p><p>${miss.join('<br>')}</p>`);
 render()
}

function wizard(){
 const avail=new Set(allDays(genSeason).flatMap(d=>Object.values(d.menu).flatMap(v=>[...found(v)].map(i=>i.n))));
 open('Crea settimana',()=>'<h2>Stagione</h2><div class="chips wrap">'+[...Object.keys(MENU),'TUTTE'].map(s=>btn(SN[s]||'Tutte',()=>{genSeason=s;wizard()},s===genSeason?'chip on':'chip')).join('')+
 '</div><p class="note">Tocca un ingrediente per scegliere in quanti giorni lo vuoi (fino a 3). Agli obiettivi penso io.</p>'+
 Object.keys(CAT).filter(c=>!c.includes('Altro')).map(c=>`<h2>${c}</h2><div class="chips wrap">`+ING.filter(i=>i.c===c&&avail.has(i.n)).map(i=>btn(i.n+(want[i.n]?` <em>${want[i.n]}</em>`:''),()=>{want[i.n]=((want[i.n]||0)+1)%4;wizard()},want[i.n]?'chip on':'chip')).join('')+'</div>').join('')+
 `<div class="sticky">${btn('✨ Genera la settimana',generate,'btn primary wide')}${btn('Azzera',()=>{want={};wizard()},'btn ghost wide')}</div>`)
}
async function newList(name,days){
 let snacks=false;
 const r=await new Promise(res=>{close();open('Cosa metto in lista?',()=>btn('Colazione, pranzo e cena',()=>{onClose=null;close();res('main')},'btn primary wide')+btn('Anche spuntini e dopo cena',()=>{onClose=null;close();res('all')},'btn wide'));onClose=res});
 if(!r)return;snacks=r==='all';
 const l={name,items:items(days,snacks)};db.lists=db.lists.filter(x=>x.name!==name);db.lists.unshift(l);save();
 Object.assign(st,{tab:'spesa',list:l});scrollTo(0,0);render()
}
function addToWeek(day){
 const pickDay=w=>open('Quale giorno?',()=>GN.map((g,i)=>btn(`<span>${g}</span><small>${w.days[i]?'occupato':'libero'}</small>`,async()=>{if(w.days[i]&&!await confirmS('Sostituire '+g+'?','Sostituisci'))return;w.days[i]=day;save();close();toast('Aggiunto a '+w.name)},'row')).join(''));
 open('Aggiungi a una settimana',()=>db.weeks.map(w=>btn(`<span>📅 ${esc(w.name)}</span><small>›</small>`,()=>pickDay(w),'row')).join('')+
  btn('＋ Nuova settimana',async()=>{const x=await askName('Mia settimana');if(!x)return;const w={name:x,days:Array(7).fill(null)};db.weeks.unshift(w);save();pickDay(w)},'btn primary wide'))
}
function share(l){
 const text=l.items.filter(i=>!i.ok).map(i=>i.n.replace(/ \(.*/,'')).join('\n');
 if(navigator.share)navigator.share({text}).catch(()=>{});else navigator.clipboard.writeText(text).then(()=>toast('Lista copiata'))
}
const views={
oggi(){
 const i=today(),w=db.weeks.find(x=>x.active),d=new Date().toLocaleDateString('it-IT',{day:'numeric',month:'long'});
 let h=`<div class="hero"><small>${d}</small><h1>${GN[i]}</h1>${db.noQuotes?'':`<p>“${esc(quote)}”</p>`}</div>`;
 if(!w)h+=empty('🥗','Nessuna settimana in uso.<br>Creane una e tocca «Usa questa settimana».')+btn('✨ Crea la tua settimana',wizard,'btn primary wide');
 else h+=`<h2>${esc(w.name)}</h2>`+(w.days[i]?meals(w.days[i].menu):empty('🍽️','Per oggi non hai un menu.'))+`<h2>Obiettivi della settimana</h2><div class="card">${goalBars(w.days)}</div>`;
 return h+btn(db.noQuotes?'Mostra le frasi':'Nascondi le frasi',()=>{db.noQuotes=!db.noQuotes;save()},'btn ghost wide')
},
menu(){
 if(!MENU[st.s][st.w])st.w='SETTIMANA_1';
 const{s,w,d}=st,day=dayObj(s,w,d);
 return head('Menu','I piani stagione per stagione')+`<input type="search" id="q" placeholder="🔎 Cerca un ingrediente" value="${esc(st.q)}" autocomplete="off"><div id="r">${results()}</div>`+
 '<div class="seg">'+Object.keys(MENU).map(x=>btn(SN[x],go({s:x,w:'SETTIMANA_1'}),x===s?'on':'')).join('')+'</div><div class="chips">'+
 Object.keys(MENU[s]).map(x=>btn('Settimana '+num(x),go({w:x}),x===w?'chip on':'chip')).join('')+'</div><div class="days">'+
 G.map((x,i)=>btn(GN[i].slice(0,3),go({d:i}),i===d?'on':'')).join('')+'</div>'+meals(day.menu)+
 btn('＋ Aggiungi a una settimana',()=>addToWeek(day),'btn primary wide')+
 `<div class="pair">${btn('🛒 Spesa del giorno',()=>newList(`${SN[s]} S${num(w)} ${GN[d]}`,[day]))}${btn('🛒 Spesa settimana',()=>newList(`${SN[s]} S${num(w)}`,G.map((g,i)=>dayObj(s,w,i)).filter(x=>x.menu)))}</div>`+
 btn('📅 Salva tutta la settimana',async()=>{const x=await askName(`${SN[s]} sett. ${num(w)}`);if(!x)return;db.weeks.unshift({name:x,days:G.map((g,i)=>dayObj(s,w,i))});save();st.week=db.weeks[0];st.tab='settimane';scrollTo(0,0);render()},'btn ghost wide')
},
settimane(){
 const w=st.week;
 if(!w)return head('Le mie settimane','Componi la tua, giorno per giorno')+btn('✨ Crea settimana',wizard,'btn primary wide')+
  (db.weeks.map(x=>{const sc=score(x.days);return btn(`<i>📅</i><div><b>${esc(x.name)}</b><small>${x.days.filter(Boolean).length} giorni · ${sc.filter(g=>g.ok).length}/${sc.length} obiettivi</small></div>${x.active?'<span class="tag">in uso</span>':'<span>›</span>'}`,go({week:x}),'tile')}).join('')||empty('📅','Ancora nessuna settimana.'));
 return head(esc(w.name),'',go({week:null}))+
 btn(w.active?'✓ Settimana in uso':'Usa questa settimana',()=>{db.weeks.forEach(x=>x.active=false);w.active=true;save()},'btn primary wide')+
 `<div class="pair">${btn('🎯 Obiettivi',()=>goals(w))}${btn('🛒 Lista spesa',()=>newList('Lista - '+w.name,w.days.filter(Boolean)))}</div>`+
 w.days.map((d,i)=>`<h2>${GN[i]}</h2>`+(d?`<details class="card"><summary>${esc(d.from)}</summary>${meals(d.menu)}${btn('Togli questo giorno',async()=>{if(await confirmS('Togliere '+GN[i]+'?','Togli')){w.days[i]=null;save();render()}},'btn danger wide')}</details>`:'<div class="slot">Libero · aggiungilo dal Menu</div>')).join('')+
 btn('Elimina settimana',async()=>{if(await confirmS('Eliminare la settimana?','Elimina')){db.weeks=db.weeks.filter(x=>x!==w);st.week=null;save();render()}},'btn danger wide')
},
spesa(){
 const l=st.list;
 if(!l)return head('Spesa','Le tue liste')+(db.lists.map(x=>{const n=x.items.filter(i=>i.ok).length;return btn(`<i>🛒</i><div><b>${esc(x.name)}</b><small>${n} di ${x.items.length} presi</small><u><s style="width:${x.items.length?n/x.items.length*100:0}%"></s></u></div><span>›</span>`,go({list:x}),'tile')}).join('')||empty('🛒','Crea una lista dal Menu<br>o da una tua settimana.'))+
 '<h2>Backup</h2><div class="pair">'+btn('💾 Copia i dati',()=>navigator.clipboard.writeText(JSON.stringify(db)).then(()=>toast('Copiati: incollali in una nota')))+
 btn('⇩ Ripristina',async()=>{const t=await ask('Incolla il backup','','Ripristina');if(!t)return;try{const d=JSON.parse(t);if(!Array.isArray(d.weeks)||!Array.isArray(d.lists))throw 0;db=d;save();toast('Ripristinato')}catch(e){toast('Backup non valido')}})+'</div>';
 const cats=[...new Set(l.items.map(i=>i.c))].sort();
 return head(esc(l.name),`${l.items.filter(i=>!i.ok).length} cose da prendere`,go({list:null}))+
 cats.map(c=>`<h2>${esc(c)}</h2><div class="group">`+l.items.filter(i=>i.c===c).map(i=>btn(`<i></i><span>${esc(i.n)}</span>`,()=>{i.ok=!i.ok;save()},i.ok?'check on':'check')).join('')+'</div>').join('')+
 btn('📤 Condividi la lista',()=>share(l),'btn primary wide')+
 `<div class="pair">${btn('＋ Aggiungi voce',async()=>{const t=await ask('Cosa aggiungo?','','Aggiungi');if(t){l.items.push({n:t,c:'✏️ Aggiunte',ok:false});save();render()}})}${btn('Elimina lista',async()=>{if(await confirmS('Eliminare la lista?','Elimina')){db.lists=db.lists.filter(x=>x!==l);st.list=null;save();render()}},'btn danger')}</div>`
}};
function results(){
 const q=st.q.trim().toLowerCase();if(q.length<2)return'';
 let h='',k=0;
 for(const s in MENU)for(const w in MENU[s])G.forEach((g,i)=>{
  const hit=Object.entries(MENU[s][w][g]||{}).filter(([,v])=>v.toLowerCase().includes(q));
  if(hit.length){k++;h+=btn(`<div><b>${SN[s]} · sett. ${num(w)} · ${GN[i]}</b><small>${hit.map(([x])=>ML[x]).join(', ')}</small></div><span>›</span>`,go({s,w,d:i,q:''}),'tile')}});
 return h?`<h2>${k} giorni trovati</h2>`+h:'<p class="note">Nessun risultato.</p>'
}
function render(){
 const y=scrollY;acts=[];bag=acts;
 m.innerHTML=views[st.tab]();
 n.innerHTML=[['oggi','Oggi'],['menu','Menu'],['settimane','Settimane'],['spesa','Spesa']].map(([t,l])=>btn(`<span>${svg(t)}</span>${l}`,go({tab:t,week:null,list:null}),t===st.tab?'on':'')).join('');
 const q=document.getElementById('q');if(q)q.oninput=()=>{st.q=q.value;bag=acts;document.getElementById('r').innerHTML=results()};
 scrollTo(0,y)
}
render();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');

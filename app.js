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
const m=document.getElementById('m'),n=document.getElementById('n'),sheet=document.getElementById('sheet');
let acts=[];
const btn=(label,fn,cls='b')=>{acts.push(fn);return `<button class="${cls}" data-a="${acts.length-1}">${label}</button>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){acts[b.dataset.a]();render()}else if(e.target===sheet)sheet.style.display='none'});
const go=o=>()=>{Object.assign(st,o);scrollTo(0,0)};
const open=(title,body)=>setTimeout(()=>{sheet.innerHTML=`<div><h1>${title}</h1>${body()}${btn('Chiudi',close,'b s')}</div>`;sheet.style.display='flex'});
const close=()=>{sheet.style.display='none'};
const meals=menu=>Object.entries(menu).map(([k,v])=>`<div class="card meal"><b>${E[k]||'🍴'} ${ML[k]||k}</b><br>${esc(v)}</div>`).join('');
const askName=d=>{const x=prompt('Nome della settimana?',d);return x&&x.trim()};
const dayObj=(s,w,i)=>({from:`${SN[s]} · sett. ${num(w)} · ${GN[i]}`,menu:MENU[s][w][G[i]]});
const allDays=s=>Object.keys(s==='TUTTE'?MENU:{[s]:1}).flatMap(k=>Object.keys(MENU[k]).flatMap(w=>G.map((g,i)=>MENU[k][w][g]&&dayObj(k,w,i)).filter(Boolean)));

function items(days,snacks){
 const count=new Map();
 for(const d of days)for(const[k,v]of Object.entries(d.menu))if(snacks||MAIN.includes(k))for(const i of found(v))count.set(i,(count.get(i)||0)+1);
 return [...count].map(([i,x])=>({n:i.n+(x>1?` (${x} pasti)`:''),c:i.c,ok:false})).sort((a,b)=>(a.c+a.n).localeCompare(b.c+b.n))
}
function newList(name,days){
 const snacks=confirm('Includere anche spuntini e dopo cena?\n(Annulla = solo colazione, pranzo e cena)');
 const l={name,items:items(days,snacks)};db.lists=db.lists.filter(x=>x.name!==name);db.lists.unshift(l);save();
 Object.assign(st,{tab:'spesa',list:db.lists[0]});scrollTo(0,0)
}
function generate(){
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
 const name=askName('Settimana '+(db.weeks.length+1));if(!name)return;
 const miss=need.map(([nm,q])=>{const c=best.filter(d=>info.get(d).has(nm)).length;return c<q?`${nm}: ${c} giorni su ${q}`:null}).filter(Boolean);
 const w={name,days:best};db.weeks.unshift(w);save();want={};close();Object.assign(st,{week:w,tab:'settimane'});scrollTo(0,0);
 if(miss.length)alert('Non è stato possibile accontentare tutto:\n'+miss.join('\n'))
}
function wizard(){
 const avail=new Set(allDays(genSeason).flatMap(d=>Object.values(d.menu).flatMap(v=>[...found(v)].map(i=>i.n))));
 open('Crea settimana',()=>'<h2>Stagione</h2><div class="chips">'+[...Object.keys(MENU),'TUTTE'].map(s=>btn(SN[s]||'Tutte',()=>{genSeason=s;wizard()},s===genSeason?'b':'b s')).join('')+
 '</div><p><small>Tocca un ingrediente per indicare in quanti giorni lo vuoi. Gli obiettivi settimanali vengono considerati da soli.</small></p>'+
 Object.keys(CAT).filter(c=>!c.includes('Altro')).map(c=>`<h2>${c}</h2><div class="wrap">`+ING.filter(i=>i.c===c&&avail.has(i.n)).map(i=>btn(i.n+(want[i.n]?` × ${want[i.n]}`:''),()=>{const y=sheet.firstChild.scrollTop;want[i.n]=((want[i.n]||0)+1)%4;wizard();setTimeout(()=>sheet.firstChild.scrollTop=y,5)},want[i.n]?'b':'b s')).join('')+'</div>').join('')+
 '<p>'+btn('✨ Genera',generate)+btn('Azzera',()=>{want={};wizard()},'b s')+'</p>')
}
function addToWeek(day){
 const pickDay=w=>open('Quale giorno?',()=>GN.map((g,i)=>btn(`${g}${w.days[i]?' <small>(occupato)</small>':''}`,()=>{if(w.days[i]&&!confirm('Sostituire il giorno?'))return;w.days[i]=day;save();close()},'row')).join(''));
 open('Aggiungi a settimana',()=>db.weeks.map(w=>btn('📅 '+esc(w.name),()=>pickDay(w),'row')).join('')+
  btn('➕ Nuova settimana',()=>{const x=askName('Mia settimana');if(!x)return;const w={name:x,days:Array(7).fill(null)};db.weeks.unshift(w);save();pickDay(w)},'row'))
}
function goals(w){
 open('Obiettivi',()=>score(w.days).map(g=>`<div class="card">${g.ok?'✅':'⚠️'} <b>${g.n}</b>: ${g.c} pasti <small>(obiettivo ${g.max?g.min+'-'+g.max:g.min})</small></div>`).join('')+'<p><small>Conta colazioni, pranzi e cene. Il pasto libero non è conteggiato.</small></p>')
}
function share(l){
 const text=l.items.filter(i=>!i.ok).map(i=>i.n.replace(/ \(.*/,'')).join('\n');
 if(navigator.share)navigator.share({text}).catch(()=>{});else navigator.clipboard.writeText(text).then(()=>alert('Lista copiata'))
}
const views={
oggi(){
 const i=today(),w=db.weeks.find(x=>x.active);
 let h=`<h1>${GN[i]}</h1>`+(db.noQuotes?'':`<div class="card quote">“${esc(quote)}”</div>`);
 if(!w)h+='<div class="card">Nessuna settimana in uso. Creane una e tocca <b>Usa questa settimana</b>.</div>'+btn('✨ Crea settimana',wizard);
 else h+=`<h2>${esc(w.name)}</h2>`+(w.days[i]?meals(w.days[i].menu):'<div class="card">Oggi non hai un menu.</div>');
 return h+'<p>'+btn(db.noQuotes?'Mostra le frasi':'Nascondi le frasi',()=>{db.noQuotes=!db.noQuotes;save()},'b s')+'</p>'
},
menu(){
 if(!MENU[st.s][st.w])st.w='SETTIMANA_1';
 const{s,w,d}=st,day=dayObj(s,w,d);
 return '<h1>Menu</h1><div class="chips">'+Object.keys(MENU).map(x=>btn(SN[x],go({s:x,w:'SETTIMANA_1'}),x===s?'b':'b s')).join('')+'</div><div class="chips">'+
 Object.keys(MENU[s]).map(x=>btn('Sett. '+num(x),go({w:x}),x===w?'b':'b s')).join('')+'</div><div class="chips">'+
 G.map((x,i)=>btn(GN[i].slice(0,3),go({d:i}),i===d?'b':'b s')).join('')+'</div>'+
 `<input type="search" id="q" placeholder="🔍 Cerca un ingrediente in tutti i menu" value="${esc(st.q)}"><div id="r">${results()}</div>`+
 `<h2>${GN[d]}</h2>`+meals(day.menu)+btn('➕ Aggiungi a una settimana',()=>addToWeek(day))+
 btn('🛒 Spesa del giorno',()=>newList(`${SN[s]} S${num(w)} ${GN[d]}`,[day]),'b s')+
 btn('🛒 Spesa della settimana',()=>newList(`${SN[s]} S${num(w)}`,G.map((g,i)=>dayObj(s,w,i)).filter(x=>x.menu)),'b s')+
 btn('📅 Salva tutta la settimana',()=>{const x=askName(`${SN[s]} sett. ${num(w)}`);if(!x)return;db.weeks.unshift({name:x,days:G.map((g,i)=>dayObj(s,w,i))});save();st.week=db.weeks[0];st.tab='settimane'},'b s')
},
settimane(){
 const w=st.week;
 if(!w)return '<h1>Le mie settimane</h1>'+btn('✨ Crea settimana',wizard)+db.weeks.map(x=>btn(`📅 ${esc(x.name)}${x.active?' <small>· in uso</small>':''}`,go({week:x}),'row')).join('');
 return btn('‹ Indietro',go({week:null}),'b s')+`<h1>${esc(w.name)}</h1>`+
 btn(w.active?'✅ In uso':'Usa questa settimana',()=>{db.weeks.forEach(x=>x.active=false);w.active=true;save()})+btn('🎯 Obiettivi',()=>goals(w),'b s')+btn('🛒 Lista spesa',()=>newList('Lista - '+w.name,w.days.filter(Boolean)),'b s')+
 w.days.map((d,i)=>`<h2>${GN[i]}</h2>`+(d?`<details class="card"><summary>${esc(d.from)}</summary>${Object.entries(d.menu).map(([k,v])=>`<p><b>${E[k]||''} ${ML[k]||k}</b><br>${esc(v)}</p>`).join('')}${btn('Togli giorno',()=>{if(confirm('Togliere il giorno?')){w.days[i]=null;save()}},'b s')}</details>`:'<small>vuoto</small>')).join('')+
 '<p>'+btn('🗑️ Elimina settimana',()=>{if(confirm('Eliminare la settimana?')){db.weeks=db.weeks.filter(x=>x!==w);st.week=null;save()}},'b s')+'</p>'
},
spesa(){
 const l=st.list;
 if(!l)return '<h1>Spesa</h1>'+(db.lists.map(x=>btn(`📋 ${esc(x.name)} <small>· ${x.items.filter(i=>!i.ok).length} da prendere</small>`,go({list:x}),'row')).join('')||'<p><small>Crea una lista dal Menu o da una tua settimana.</small></p>')+
 '<h2>Backup</h2>'+btn('Copia i dati',()=>navigator.clipboard.writeText(JSON.stringify(db)).then(()=>alert('Copiati: incollali in una nota')),'b s')+
 btn('Ripristina',()=>{const t=prompt('Incolla il backup');if(!t)return;try{const d=JSON.parse(t);if(!Array.isArray(d.weeks)||!Array.isArray(d.lists))throw 0;db=d;save()}catch(e){alert('Backup non valido')}},'b s');
 let c='';
 return btn('‹ Indietro',go({list:null}),'b s')+`<h1>${esc(l.name)}</h1>`+[...l.items].sort((a,b)=>a.c.localeCompare(b.c)).map(i=>(i.c!==c?`<h2>${esc(c=i.c)}</h2>`:'')+btn(`${i.ok?'✅':'⬜'} <span class="${i.ok?'done':''}">${esc(i.n)}</span>`,()=>{i.ok=!i.ok;save()},'row')).join('')+
 '<p>'+btn('➕ Aggiungi voce',()=>{const t=prompt('Cosa aggiungo?');if(t&&t.trim()){l.items.push({n:t.trim(),c:'✏️ Aggiunte',ok:false});save()}},'b s')+btn('📤 Condividi',()=>share(l))+
 btn('🗑️ Elimina',()=>{if(confirm('Eliminare la lista?')){db.lists=db.lists.filter(x=>x!==l);st.list=null;save()}},'b s')+'</p>'
}};
function results(){
 const q=st.q.trim().toLowerCase();if(q.length<2)return'';
 let h='',k=0;
 for(const s in MENU)for(const w in MENU[s])G.forEach((g,i)=>{
  const hit=Object.entries(MENU[s][w][g]||{}).filter(([,v])=>v.toLowerCase().includes(q));
  if(hit.length){k++;h+=btn(`<b>${SN[s]} · sett. ${num(w)} · ${GN[i]}</b><br><small>${hit.map(([x])=>ML[x]).join(', ')}</small>`,go({s,w,d:i,q:''}),'row')}});
 return h?`<h2>${k} giorni trovati</h2>`+h:'<small>Nessun risultato.</small>'
}
function render(){
 const y=scrollY,keep=sheet.style.display==='flex'?acts.length:0;
 if(!keep)acts=[];
 m.innerHTML=views[st.tab]();
 n.innerHTML=[['oggi','🏠','Oggi'],['menu','🍽️','Menu'],['settimane','📅','Settimane'],['spesa','🛒','Spesa']].map(([t,i,l])=>btn(`<span>${i}</span>${l}`,go({tab:t,week:null,list:null}),t===st.tab?'on':'')).join('');
 const q=document.getElementById('q');if(q)q.oninput=()=>{st.q=q.value;document.getElementById('r').innerHTML=results()};
 scrollTo(0,y)
}
render();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');

const t=[...document.querySelectorAll('.tab')];
const bar=document.querySelector('.bar');
const buka=b=>t.forEach(x=>{x.setAttribute('aria-selected',x===b);document.getElementById(x.getAttribute('aria-controls')).hidden=x!==b});
const c=document.getElementById('cara');
new IntersectionObserver(([e])=>document.querySelector('.tabs').classList.toggle('jalan',e.isIntersecting)).observe(document.querySelector('.split'));

const f=[...document.querySelectorAll('.geser figure')],d=[...document.querySelectorAll('.titik button')];let k=0;
const ke=(i,arah=Math.sign(i-k))=>{const lama=f[k];k=(i+f.length)%f.length;
if(f[k]!==lama){const o={duration:600,easing:'cubic-bezier(.65,0,.35,1)'},g=x=>({transform:`translateX(${x*100}vw)`,visibility:'visible'});
lama.animate([g(0),g(-arah)],o);f[k].animate([g(arah),g(0)],o)}
f.forEach((x,j)=>x.hidden=j!==k);d.forEach((x,j)=>x.setAttribute('aria-current',j===k))};
d.forEach((x,i)=>x.onclick=()=>ke(i));document.querySelectorAll('.panah').forEach(x=>x.onclick=()=>ke(k+Number(x.dataset.d),Number(x.dataset.d)));
const gs=document.querySelector('#mitra .w');let tampak=false,tahan=false,jeda;
const putar=()=>{clearInterval(jeda);if(tampak&&!tahan)jeda=setInterval(()=>ke(k+1,1),5000)};
new IntersectionObserver(([e])=>{tampak=e.isIntersecting;putar()},{threshold:.5}).observe(document.querySelector('.geser'));
const kartu=document.querySelector('.geser');kartu.onmouseenter=()=>{tahan=true;putar()};kartu.onmouseleave=()=>{tahan=false;putar()};
gs.addEventListener('click',putar);
let tujuan=0,posisi=0,jalan=0;
const gulir=()=>{posisi+=(tujuan-posisi)*.09;if(Math.abs(tujuan-posisi)<.5)posisi=tujuan;scrollTo({top:posisi,behavior:'instant'});jalan=posisi===tujuan?0:requestAnimationFrame(gulir)};
const henti=()=>{cancelAnimationFrame(jalan);jalan=0};
addEventListener('wheel',e=>{if(document.documentElement.classList.contains('memuat')&&e.preventDefault()||document.documentElement.classList.contains('memuat')||document.getElementById('login').classList.contains('buka')||document.querySelector('dialog[open]')||document.querySelector('#panel.buka')||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();
if(!jalan)tujuan=posisi=scrollY;tujuan=Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,tujuan+e.deltaY*(e.deltaMode?16:1)));
if(!jalan)jalan=requestAnimationFrame(gulir)},{passive:false});
['mousedown','keydown','touchstart'].forEach(n=>addEventListener(n,henti));
{
/* Edit mimpi kalian di sini: [judul, cerita, warna, isi bola] */
const mimpi=[
['A little home','A tiny place with warm lights, where “pulang” means us.','#ffc4d6',['🏡','🌷','🐈','✨']],
['A faraway sky','Two tickets, one window seat. You can have it.','#c9d8ff',['🗼','✈️','🌸','🧳']],
['Our big days','Caps in the air, and me clapping the loudest for you.','#ddc9f5',['🎓','💐','🎉','⭐']],
['The hard days','When the world is heavy, we sit under one umbrella.','#bfe0ee',['☂️','🌧️','🫶','🕯️']],
['Silver hair','Still teasing, still sulking, still choosing each other.','#ffe0a8',['👵','👴','🌅','🍵']]];
const sd=document.getElementById('integrasi'),pin=sd.querySelector('.sd-pin'),rel=sd.querySelector('.sd-rel'),roket=sd.querySelector('.sd-jalur i');
let janji=[];try{janji=JSON.parse(localStorage.getItem('someday'))||[]}catch(e){}
const posisi=[[50,56,.34],[24,70,.17],[75,68,.19],[68,27,.13]];
rel.innerHTML=mimpi.map(([j,c,w,isi],n)=>`<article class="sd-item"><button type="button" class="sd-bola" style="--w:${w}" aria-label="Shake: ${j}">${isi.map((e,i)=>`<span style="left:${posisi[i][0]}%;top:${posisi[i][1]}%;--u:${posisi[i][2]};animation-delay:${-i}s">${e}</span>`).join('')}${Array.from({length:14},(_,i)=>`<i style="left:${(i*37+11)%95}%;animation-delay:${-i*.53}s"></i>`).join('')}</button><div class="sd-alas"></div><h3>${j}</h3><p>${c}</p><button type="button" class="sd-janji" data-n="${n}"></button></article>`).join('')+'<article class="sd-item"><div class="sd-tiket" role="status"></div></article>';
const item=[...rel.children],tombol=[...rel.querySelectorAll('.sd-janji')],tiket=rel.querySelector('.sd-tiket');
const tulis=()=>{tombol.forEach((b,i)=>{const on=janji.includes(i);b.setAttribute('aria-pressed',on);b.textContent=on?'Promised 🤍':'Promise this'});
const k=janji.length;tiket.innerHTML=`<small>Boarding pass</small><strong>Bi ✈ Jua</strong>Destination: Someday<br>${k===5?'All promised. See you there, always.':`${k} of 5 promises. Go back and collect them all.`}<span class="sd-cap">${'💗'.repeat(k)+'🤍'.repeat(5-k)}</span>`};
tombol.forEach((b,i)=>b.onclick=()=>{janji=janji.includes(i)?janji.filter(x=>x!==i):[...janji,i];try{localStorage.setItem('someday',JSON.stringify(janji))}catch(e){}tulis()});
rel.querySelectorAll('.sd-bola').forEach(b=>{b.onclick=()=>{b.classList.remove('kocokan');void b.offsetWidth;b.classList.add('kocokan')};b.onanimationend=e=>{if(e.target===b)b.classList.remove('kocokan')}});
const jalan=()=>{const p=Math.max(0,Math.min(1,-sd.getBoundingClientRect().top/(sd.offsetHeight-innerHeight))),x=p*(item.length-1),f=Math.round(x);
rel.style.transform=`translateX(${-x*pin.clientWidth}px)`;item.forEach((a,i)=>{a.style.width=pin.clientWidth+'px';a.classList.toggle('fokus',i===f);a.inert=i!==f});
pin.style.setProperty('--p',p*100+'%');roket.style.left=p*100+'%'};
addEventListener('scroll',jalan,{passive:true});addEventListener('resize',jalan);tulis();jalan();
}
const bar2=document.createElement('div');bar2.className='navfix';bar2.inert=true;bar2.append(document.querySelector('.hero nav').cloneNode(true));document.body.append(bar2);
let yLama=scrollY;addEventListener('scroll',()=>{const y=scrollY,d=y-yLama;if(Math.abs(d)<2)return;yLama=y;
const tampil=d<0&&y>120;bar2.classList.toggle('tampil',tampil);bar2.inert=!tampil},{passive:true});
const g=document.querySelector('.lg'),g2=g.cloneNode(true);g2.setAttribute('aria-hidden','true');g.after(g2);
const lp=document.getElementById('lp');document.getElementById('mata').onclick=()=>lp.type=lp.type==='password'?'text':'password';
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const L=document.getElementById('login');
if(a.getAttribute('href')==='#login'){e.preventDefault();henti();L.classList.add('buka');document.getElementById('le').focus()}
else if(a.classList.contains('belum')){e.preventDefault();L.classList.remove('buka')}});
let tInfo;
const tutupMenu=()=>document.querySelectorAll('nav.buka').forEach(n=>{n.classList.remove('buka');n.querySelector('.menu').setAttribute('aria-expanded','false')});
document.addEventListener('click',e=>{const m=e.target.closest('.menu');
if(m){const n=m.parentElement,b=!n.classList.contains('buka');tutupMenu();n.classList.toggle('buka',b);m.setAttribute('aria-expanded',b);return}
if(e.target.closest('a')||!e.target.closest('nav'))tutupMenu();
const x=e.target.closest('[data-belum]');if(!x)return;e.preventDefault();const i=document.getElementById('info');
i.textContent=x.dataset.belum+' isn’t available on this site yet.';i.classList.add('tampil');clearTimeout(tInfo);tInfo=setTimeout(()=>i.classList.remove('tampil'),2600)});
addEventListener('keydown',e=>e.key==='Escape'&&tutupMenu());
document.querySelectorAll('.intip').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.parentElement.classList.toggle('jelas')));
// chapter mengikuti scroll; halaman berikutnya baru muncul setelah chapter III selesai
const tahan3=document.getElementById('tahan'),induk=c.parentElement;let bab=0;
const atas=()=>induk.getBoundingClientRect().top+scrollY,langkahBab=()=>innerHeight*.7;
const tinggi=()=>c.getBoundingClientRect().height,mulaiBab=()=>atas()+Math.max(0,tinggi()-innerHeight);
const ikuti=()=>{const q=Math.max(0,Math.min(3,(scrollY-mulaiBab())/langkahBab())),i=Math.min(2,Math.floor(q));
if(i!==bab){bab=i;buka(t[i])}bar.style.transform=`scaleY(${q-i})`;
const d=document.querySelector('#p'+i+' .dm-isi');if(d)d.scrollTop=(d.scrollHeight-d.clientHeight)*Math.min(1,(q-i)/.85)};
const ukur=()=>{c.style.zoom=1;c.style.zoom=Math.min(1,innerHeight/c.offsetHeight);
tahan3.style.height=3*langkahBab()+Math.max(0,innerHeight-tinggi())+'px';
c.style.setProperty('--lekat','0px');ikuti()};
addEventListener('scroll',ikuti,{passive:true});addEventListener('resize',ukur);addEventListener('load',ukur);document.fonts.ready.then(ukur);ukur();
const keBab=y=>scrollTo({top:y,behavior:'smooth'});
t.forEach((x,i)=>x.onclick=()=>keBab(mulaiBab()+langkahBab()*(i+.15)));
// otomatis lanjut: 5 detik per chapter, berhenti di chapter III
let tunda=0,pegang=false,yAuto=null,tLama=0;
const jedaAuto=()=>{tunda=performance.now()+1200;yAuto=null};
['wheel','keydown','mousedown'].forEach(n=>addEventListener(n,jedaAuto,{passive:true}));
addEventListener('touchstart',()=>{pegang=true;jedaAuto()},{passive:true});
['touchend','touchcancel'].forEach(n=>addEventListener(n,()=>{pegang=false;jedaAuto()},{passive:true}));
const maju=w=>{const dt=Math.min(50,w-tLama);tLama=w;const q=(scrollY-mulaiBab())/langkahBab();
if(w>tunda&&!pegang&&q>-.05&&q<2.9&&!document.querySelector('#login.buka,nav.buka,html.memuat')){
if(yAuto===null||Math.abs(yAuto-scrollY)>3)yAuto=scrollY;yAuto+=langkahBab()*dt/5000;scrollTo({top:yAuto,behavior:'instant'})}else yAuto=null;
requestAnimationFrame(maju)};requestAnimationFrame(maju);
document.addEventListener('click',e=>{if(!e.target.closest('a[href="#cara"]'))return;e.preventDefault();henti();keBab(atas())});
document.querySelectorAll('.note').forEach(n=>{try{n.value=localStorage.getItem(n.id)??n.value}catch{}
n.addEventListener('input',()=>{try{localStorage.setItem(n.id,n.value)}catch{}})});
kartu.addEventListener('focusin',()=>{tahan=true;putar()});kartu.addEventListener('focusout',()=>{tahan=false;putar()});
document.querySelectorAll('.jawab').forEach(b=>b.onclick=()=>{document.querySelectorAll('.jawab').forEach(x=>x.setAttribute('aria-pressed',x===b));
const o=document.getElementById('balasan');o.textContent=b.dataset.balas;o.style.animation='none';o.offsetHeight;o.style.animation=''});
// hati beterbangan dari jawaban yang dipilih
const warna=['#ee5f8f','#f58fb1','#f6a9bd','#d9487a'];
document.querySelectorAll('.jawab').forEach(b=>b.addEventListener('click',()=>{const r=b.getBoundingClientRect();
for(let i=0;i<16;i++){const h=document.createElement('i');h.className='terbang';h.textContent='♥';h.setAttribute('aria-hidden','true');
h.style.cssText=`left:${r.left+r.width*Math.random()}px;top:${r.top+r.height/2}px;color:${warna[i%4]};font-size:${14+Math.random()*22}px`;
document.body.append(h);const x=(Math.random()-.5)*180,y=-(140+Math.random()*240),p=(Math.random()-.5)*60;
h.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{opacity:1,offset:.15},{transform:`translate(calc(-50% + ${x}px),${y}px) rotate(${p}deg) scale(1)`,opacity:0}],
{duration:1400+Math.random()*900,delay:Math.random()*250,easing:'cubic-bezier(.22,.7,.36,1)',fill:'both'}).onfinish=()=>h.remove()}}));
// lore: rasi bintang
const LORE=[["20 November", "The First “Hi”", "It started with two words: “Hai kak”. She answered, “halo, bi”, and asked if I was Maudi’s friend. I had no idea those two words were the opening line of us.", "“halo, bi”"], ["20 November", "Bi and Jua", "I told her my name was Bintang. She told me hers was Jua. She was confused about what to call me, so she laughed first, and somehow that laugh stayed.", "“panggilnya siapa?”"], ["22 November", "Najuwaaaaa", "The chats moved somewhere closer. A cat sticker, a warjon lunch, a pile of assignments. Nothing big happened, and that was the point: the small things were already ours.", "“Ini udah ada notifnya kan”"], ["2 December", "Your Voice, Past Midnight", "A voice note at 00:59. I did not just listen to it, I starred it, so I could find your voice again whenever I wanted.", "“★ voice note, 00:59”"], ["6 December", "Morning, in Your Voice", "This one arrived at 09:35. Some mornings start with an alarm. The good ones start with you.", "“★ voice note, 09:35”"], ["7 December", "A Wish for Us", "Before sleeping, you wished tomorrow would be kinder to both of us: less hectic work, good weather, and little things to lift our mood.", "“semoga bsk ada hal-hal baik yg bisa buat mood kita berdua jdi lebih bagus”"], ["7 December", "Bintang Hatiku", "A goodnight turned into a little sulking over one missing word. Then she gave me all of them at once.", "“sleep well sayangkuu cintakuu duniakuu bintang hatikuu”"], ["17 December", "Hello, You", "A photo of you: glasses resting on your head, that little scrunch of your nose. It went straight into the things I keep.", "“hello, you”"], ["To be continued", "Somewhere Between", "This page is still blank on purpose. Somewhere between the stars and the moon, we are still writing it.", "“the next chapter is ours”"]];
const tl=[...document.querySelectorAll('.bintang-l')],jalur=[...document.querySelectorAll('.garis-l')],kertas=document.getElementById('kertas'),lanjut=document.getElementById('lanjut'),peta=document.querySelector('.peta');
let buku=1,baca=0;try{buku=Math.min(LORE.length,Math.max(1,+localStorage.getItem('lore10')||1))}catch{}
const tulis=i=>{baca=i;const tamat=buku===LORE.length;
tl.forEach((x,j)=>{const ok=j<buku;x.disabled=j>buku;x.classList.toggle('buka',ok);x.classList.toggle('siap',j===buku);x.setAttribute('aria-current',j===i);
x.setAttribute('aria-label',ok?LORE[j][1]:j===buku?'Unlock the next star':'Locked star');x.querySelector('span').textContent=ok?LORE[j][0].replace(/(\d+ \w{3})\w+/,'$1').replace('To be continued','soon'):j===buku?'tap me':''});
jalur.forEach((x,j)=>x.classList.toggle('nyala',j<buku-1||tamat));peta.classList.toggle('penuh-hati',tamat);
kertas.querySelectorAll('.adegan>div').forEach((x,j)=>x.hidden=j!==i);
['small','h3','p','blockquote'].forEach((q,k)=>kertas.querySelector(':scope>'+q).textContent=LORE[i][k]);
kertas.style.animation='none';kertas.offsetHeight;kertas.style.animation='';
document.getElementById('hitung-lore').textContent=tamat?'Constellation complete ♥':buku+' of '+LORE.length+' stars lit';
lanjut.firstChild.textContent=i===LORE.length-1?'Reset & start over':i+1<buku?'Next star':'Light the next star'};
const pergi=n=>{if(n>=buku){buku=n+1;try{localStorage.setItem('lore10',buku)}catch{}}tulis(n)};
tl.forEach((x,i)=>x.onclick=()=>pergi(i));
const ulang=()=>{buku=1;try{localStorage.removeItem('lore10')}catch{}tulis(0)};
lanjut.onclick=()=>baca===LORE.length-1?ulang():pergi(baca+1);
tulis(0);
// little things: penghitung, surat, toples
const mulaiKita=new Date('2026-11-20T13:44:00+07:00'),dua2=n=>String(n).padStart(2,'0'),isiT=(id,v)=>document.getElementById(id).textContent=v;
const menujuUltah=(bln,tgl)=>{const n=new Date(),h=new Date(n.getFullYear(),n.getMonth(),n.getDate());let u=new Date(n.getFullYear(),bln-1,tgl);if(u<h)u=new Date(n.getFullYear()+1,bln-1,tgl);return Math.round((u-h)/864e5)};
const detak=()=>{const d=Math.max(0,Math.floor((Date.now()-mulaiKita)/1000));isiT('w-hari',Math.floor(d/86400));isiT('w-jam',dua2(Math.floor(d/3600)%24));isiT('w-min',dua2(Math.floor(d/60)%60));isiT('w-det',dua2(d%60));
for(const[id,nama,b,t]of[['u-jua','Jua',2,24],['u-bi','Bi',11,1]]){const x=menujuUltah(b,t);isiT(id,x?nama+'’s birthday in '+x+' days':'Happy birthday, '+nama+'!')}};
detak();setInterval(detak,1000);
const amplop=document.querySelector('.amplop');amplop.onclick=()=>{const b=amplop.classList.toggle('buka');amplop.setAttribute('aria-expanded',b);amplop.setAttribute('aria-label',b?'Close the letter':'Open the letter');
if(b)amplop.setAttribute('aria-describedby','isi-surat');};
amplop.querySelector('.a-kertas').id='isi-surat';
const KAT=[
['yum','🍜','Food trip','Thai tea and matcha taste-off|Potato night: fries, wedges, mash|Beef dinner, then a slow walk|Street food hunt with a tiny budget|Cook one recipe neither of you knows|Pick each other’s order blind|Ice cream before dinner|Late night noodles and deep talk|Bake something, ugly is allowed|Picnic with only pink and black food'],
['out','🌷','Out & about','Buy each other one flower|Sunset watch, phones away|Matching outfits: pink and black|Photobooth, four silly poses|Bookstore: choose a book for each other|Ride around with no destination|Morning walk and breakfast|Arcade battle, loser buys drinks|Visit a museum and rate the art|Thrift an outfit for each other'],
['home','🛋️','Cozy in','Swap playlists: The 1975 and The Weeknd|Movie marathon, one pick each|Draw each other in five minutes|Build a blanket fort|Study date with sweet breaks|Skincare night for two|Karaoke with full drama|Make a tiny scrapbook page|Play a game and keep score forever|Write letters, open them next month'],
['far','📱','From afar','Call until one of you falls asleep|Watch the same film at the same time|Send five photos from your day|Voice notes only for one hour|Order food for each other|Read one chapter aloud|Online games, same team|Show the sky where you are|Record a goodnight song|Video call dinner, dress up nicely'],
['heart','💌','Heart to heart','Name three things you admire|Tell your favorite memory of us|Share one fear and hold it gently|Plan one dream for next year|Guess each other’s favorite song today|Say sorry and thank you for one thing|Make our own secret code word|Recreate our first chat|Ask: how can I love you better?|Trade childhood stories']];
const BONUS=['No phones for 30 minutes.','Take one photo for the album.','End it with a long hug.','Loser says three compliments.','Speak only in sweet words.','Bi pays, Jua picks.','Jua pays, Bi picks.','Give the night a title.','Hold hands the whole time.','Rate it out of ten together.'];
const SEMUA=KAT.flatMap(([k,e,n,t])=>t.split('|').map(x=>({k,e,n,x}))),acak=a=>a[Math.floor(Math.random()*a.length)];
const toples=document.querySelector('.toples'),ide=document.getElementById('ide'),kocok=document.querySelector('.kocok');let pilih='all',tumpukan=[],tIde,nomor=0,simpanan=[];
try{simpanan=JSON.parse(localStorage.getItem('tiket'))||[]}catch(e){}
const filter=document.createElement('div');filter.className='dj-filter';
filter.innerHTML=[['all','✨','Surprise'],...KAT].map(([k,e,n])=>`<button type="button" data-k="${k}" aria-pressed="${k==='all'}">${e} ${n}</button>`).join('');
toples.parentElement.before(filter);
const daftar=document.createElement('p');daftar.className='dj-daftar';kocok.after(daftar);
const hitungTiket=()=>daftar.textContent=simpanan.length?`Our to-do dates (${simpanan.length}): ${simpanan.slice(-3).join(' · ')}`:'';hitungTiket();
const tutup=()=>{clearTimeout(tIde);ide.textContent='';toples.style.display='';kocok.textContent='Shake the jar'};
filter.onclick=e=>{const b=e.target.closest('button');if(!b)return;pilih=b.dataset.k;tumpukan=[];[...filter.children].forEach(x=>x.setAttribute('aria-pressed',x===b));tutup()};
kocok.onclick=()=>{tutup();toples.classList.remove('goyang');toples.getBoundingClientRect();toples.classList.add('goyang');
tIde=setTimeout(()=>{if(!tumpukan.length)tumpukan=SEMUA.filter(d=>pilih==='all'||d.k===pilih);const d=tumpukan.splice(Math.floor(Math.random()*tumpukan.length),1)[0];
toples.style.display='none';kocok.textContent='Shake again';
ide.innerHTML=`<div class="dj-tiket ${d.k}"><small>Date ticket No. ${++nomor}</small><i>${d.e}</i><b>${d.x}</b><span>${d.n}</span><p>Bonus: ${acak(BONUS)}</p><button type="button">We’re doing this ♥</button></div>`;
const b=ide.querySelector('button');b.onclick=()=>{if(!simpanan.includes(d.x))simpanan.push(d.x);try{localStorage.setItem('tiket',JSON.stringify(simpanan))}catch(e){}hitungTiket();b.textContent='Saved to our list 💗';
for(let i=0;i<14;i++){const h=document.createElement('i'),r=b.getBoundingClientRect();h.className='terbang';h.textContent=acak(['💗','✨','🎀']);h.style.cssText=`left:${r.left+r.width/2}px;top:${r.top}px`;document.body.append(h);h.animate([{opacity:1},{transform:`translate(${(Math.random()-.5)*220}px,${-60-Math.random()*140}px)`,opacity:0}],900+Math.random()*500).onfinish=()=>h.remove()}}},850)};
document.documentElement.classList.add('memuat');history.scrollRestoration='manual';scrollTo({top:0,behavior:'instant'});
let mulai,siap=document.readyState==='complete';addEventListener('load',()=>siap=true);
const hitung=t=>{mulai??=t;let n=Math.min(100,Math.floor((t-mulai)/22));if(!siap)n=Math.min(n,90);document.getElementById('persen').textContent=n+'%';
if(n<100)return requestAnimationFrame(hitung);setTimeout(()=>{document.getElementById('muat').classList.add('selesai');document.documentElement.classList.remove('memuat')},250)};
requestAnimationFrame(hitung);

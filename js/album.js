{
const al=document.getElementById('album'),q=x=>al.querySelector(x),buku=q('.al-buku'),d=q('.al-d'),info=q('.al-info'),img=q('.al-depan img'),J=q('.al-j'),T=q('.al-t'),C=q('.al-c');
let foto=[],aktif,film,db;
const awal=()=>[...document.querySelectorAll('.foto img,img.polaroid')].map((x,i)=>({id:'awal'+i,src:x.src,j:['Bi','Jua','17 December'][i]||'Moment',t:'',c:''}));
const toko=m=>db.transaction('a',m).objectStore('a');
const simpan=()=>{if(!db)return;try{toko('readwrite').put(foto,'f')}catch(e){info.textContent='Couldn’t save. Try removing a few photos first.'}};
const tgl=t=>t?new Date(t+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'';
let hal=0;const per=()=>innerWidth<700?1:2;
const el=(t,c,teks)=>{const e=document.createElement(t);if(c)e.className=c;if(teks)e.textContent=teks;return e};
const halaman=n=>{const p=el('div','al-hal');
if(n===0){p.classList.add('sampul');p.append(el('span','al-hati','♡'),el('strong','','Bi & Jua'),el('small','','since 20 November 2026'));return p}
const f=foto[n-1];
if(!f){if(n===foto.length+1){const b=el('button','al-kosong','＋ Paste a new moment');b.type='button';b.onclick=()=>q('#al-tambah').click();p.append(b)}return p}
const b=el('button','al-tempel');b.type='button';const i=new Image();i.src=f.src;i.alt=f.j;b.append(i);b.onclick=()=>buka(f);
p.append(b,el('h3','',f.j),el('small','',tgl(f.t)),el('p','',f.c||'Tap the photo, then write its story on the back.'),el('span','al-no',String(n)));return p};
const gambar=()=>{const k=per(),total=foto.length+2;hal=Math.max(0,Math.min(hal-hal%k,total-1-(total-1)%k));
buku.replaceChildren(...Array.from({length:k},(_,i)=>halaman(hal+i)));
q('.al-nav span').textContent=`${foto.length} moments`;q('[data-d="-1"]').disabled=!hal;q('[data-d="1"]').disabled=hal+k>=total;
info.textContent=''};
const balik=arah=>{const lama=buku.children[arah>0?buku.children.length-1:0].cloneNode(true),dulu=hal;hal+=arah*per();gambar();
if(dulu===hal||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const k=per(),kiri=k===1||arah<0;lama.classList.add('al-lembar');lama.style.cssText=`left:${arah>0&&k===2?50:0}%;width:${100/k}%;transform-origin:${kiri?'left':'right'}`;buku.append(lama);
lama.animate([{transform:'rotateY(0)'},{transform:`rotateY(${kiri?-90:90}deg)`,filter:'brightness(.9)'}],{duration:350,easing:'ease-in',fill:'forwards'}).onfinish=()=>lama.remove();
if(k===2){const baru=buku.children[arah>0?0:1];baru.style.transformOrigin=arah>0?'right':'left';baru.animate([{transform:`rotateY(${arah>0?90:-90}deg)`},{transform:'none'}],{duration:350,delay:350,easing:'ease-out',fill:'backwards'})}};
al.querySelectorAll('.al-nav button').forEach(b=>b.onclick=()=>balik(Number(b.dataset.d)));
let sx;buku.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});buku.addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-sx;if(Math.abs(x)>50&&!q(`[data-d="${x<0?1:-1}"]`).disabled)balik(x<0?1:-1)});
addEventListener('resize',gambar);
const isi=f=>{aktif=f;img.src=f.src;img.alt=f.j;q('.al-depan span').textContent=[f.j,tgl(f.t)].filter(Boolean).join(' · ');J.value=f.j;T.value=f.t;C.value=f.c};
const buka=f=>{isi(f);d.classList.remove('balik');d.showModal()};
q('.al-x').onclick=()=>d.close();d.onclose=()=>{clearInterval(film);d.classList.remove('film')};
q('.al-putar').onclick=()=>d.classList.toggle('balik');
[J,T,C].forEach(x=>x.onchange=()=>{aktif.j=J.value;aktif.t=T.value;aktif.c=C.value;isi(aktif);simpan();gambar()});
q('.al-hapus').onclick=e=>{const b=e.target;if(!b.dataset.yakin){b.dataset.yakin=1;b.textContent='Press again to remove';setTimeout(()=>{delete b.dataset.yakin;b.textContent='Remove this photo'},3000);return}
foto=foto.filter(f=>f!==aktif);simpan();gambar();d.close()};
const kecil=file=>new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const k=Math.min(1,1200/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.82))};i.onerror=no;i.src=u});
q('#al-tambah').onchange=async e=>{const baru=[];let gagal=0;for(const file of e.target.files){try{const id=Date.now()+'-'+baru.length;foto.push({id,src:await kecil(file),j:'Our moment',t:new Date(file.lastModified).toLocaleDateString('en-CA'),c:''});baru.push(id)}catch(x){gagal++}}
e.target.value='';if(baru.length)hal=foto.findIndex(f=>f.id===baru[0])+1;gambar();simpan();if(gagal)info.textContent=`${gagal} photo(s) couldn’t be read. Try JPG or PNG.`};
const mulai=()=>{foto=awal();gambar()};
try{const r=indexedDB.open('album-kita',1);r.onupgradeneeded=()=>r.result.createObjectStore('a');r.onerror=mulai;r.onsuccess=()=>{db=r.result;const g=toko('readonly').get('f');g.onsuccess=()=>{foto=g.result||awal();gambar()};g.onerror=mulai}}catch(e){mulai()}
}

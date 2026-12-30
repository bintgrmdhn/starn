{
const s=document.getElementById('demo'),langit=s.querySelector('.lt-langit'),baca=s.querySelector('.lt-baca'),form=s.querySelector('.lt-form'),isi=s.querySelector('.lt-isi'),api=s.querySelector('.lt-api'),teks=api.querySelector('b');
const WARNA=['#f58fb1','#ffb38a','#c9a6ee','#8fc2ee'];s.querySelector('.lt-warna').innerHTML=WARNA.map((w,i)=>`<label class="lt-bulat" style="--c:${w}"><input type="radio" name="warna" value="${i}" ${i?'':'checked'} aria-label="Color ${i+1}"></label>`).join('');
let daftar=[];try{daftar=JSON.parse(localStorage.getItem('lentera'))||[]}catch(e){}
const terbang=(w,n,baru)=>{const b=document.createElement('button');b.type='button';b.className='lt-lampu'+(baru?' naik-lt':'');b.style.cssText=`--c:${WARNA[w.c]||WARNA[0]};left:${8+(n*37)%80}%;top:${8+(n*23)%52}%;animation-delay:${-(n%5)}s`;b.setAttribute('aria-label','Wish from '+w.d);b.textContent=w.d;
b.onclick=()=>baca.textContent=`${w.d} wished: “${w.t}” · ${w.w}`;langit.append(b)};
daftar.slice(-14).forEach((w,i)=>terbang(w,i));if(daftar.length)baca.textContent=`${daftar.length} wishes floating. Tap one to read it.`;
let jeda,mulai;
const batal=()=>{clearTimeout(jeda);api.classList.remove('isi-api')};
const nyala=()=>{if(!isi.value.trim()){baca.textContent='Write your wish first, then hold the button.';isi.focus();return}
api.classList.add('isi-api');jeda=setTimeout(lepas,1200)};
const lepas=()=>{batal();const f=new FormData(form),w={t:isi.value.trim(),d:f.get('dari'),c:+f.get('warna'),w:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};if(!w.t)return;
daftar.push(w);try{localStorage.setItem('lentera',JSON.stringify(daftar))}catch(e){}
if(langit.querySelectorAll('.lt-lampu').length>=14)langit.querySelector('.lt-lampu').remove();terbang(w,daftar.length-1,true);isi.value='';baca.textContent=`Your lantern is on its way, ${w.d}. ✨`};
api.onpointerdown=nyala;['pointerup','pointerleave','pointercancel'].forEach(n=>api.addEventListener(n,batal));api.oncontextmenu=e=>e.preventDefault();
api.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();lepas()}};
form.onsubmit=e=>{e.preventDefault();if(document.activeElement===isi)lepas()};
}

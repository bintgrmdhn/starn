{
const P=document.getElementById('panel'),ikon={Backlog:'🗂️','To Do':'📌','In Progress':'⏳',Done:'✅',Date:'🌷',Gift:'🎁',Task:'✔️',Talk:'💬',Dream:'⭐',High:'🔺',Medium:'🔸',Low:'🔹',Bi:'🖤',Jua:'🎀',Both:'💞',Food:'🍜',Transport:'🚌',Shopping:'🛍️',Bills:'🧾',Fun:'🎬',Health:'💊',Salary:'💵',Bonus:'🎁',Other:'✨',Bank:'🏦',Wallet:'👛',Investment:'📈',Gold:'🪙',Property:'🏠',Vehicle:'🚗'};
const nama=v=>(ikon[v]?ikon[v]+' ':'')+v;
const pasang=()=>P.querySelectorAll('select:not([data-dd])').forEach(sel=>{sel.dataset.dd=1;
const b=document.createElement('button'),m=document.createElement('div');b.type='button';b.className='dd';b.textContent=nama(sel.value);b.setAttribute('aria-label',sel.getAttribute('aria-label')+': '+sel.value);b.setAttribute('aria-haspopup','listbox');
m.className='dd-menu';m.popover='auto';m.setAttribute('role','listbox');
[...sel.options].forEach(o=>{const x=document.createElement('button');x.type='button';x.setAttribute('role','option');x.setAttribute('aria-selected',o.value===sel.value);x.textContent=nama(o.value);
x.onclick=e=>{e.stopPropagation();m.hidePopover();sel.value=o.value;b.textContent=x.textContent;[...m.children].forEach(c=>c.setAttribute('aria-selected',c===x));b.focus();sel.dispatchEvent(new Event('change',{bubbles:true}))};m.append(x)});
b.onclick=e=>{e.stopPropagation();if(m.matches(':popover-open'))return m.hidePopover();m.showPopover();const r=b.getBoundingClientRect(),w=Math.max(r.width,170);m.style.width=w+'px';
m.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';m.style.top=(r.bottom+m.offsetHeight+12>innerHeight?Math.max(8,r.top-m.offsetHeight-6):r.bottom+6)+'px';m.querySelector('[aria-selected=true]')?.focus()};
m.onkeydown=e=>{const a=[...m.children],i=a.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();a[(i+(e.key==='ArrowDown'?1:a.length-1))%a.length].focus()}};
sel.hidden=true;sel.after(b,m)});
pasang();
new MutationObserver(pasang).observe(P,{childList:true,subtree:true});
P.addEventListener('scroll',()=>P.querySelectorAll('.dd-menu:popover-open').forEach(m=>m.hidePopover()));
}

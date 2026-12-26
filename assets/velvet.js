const V=window.VELVET,P=Object.fromEntries(V.people.map(p=>[p.name,p]));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LEVELS=['intimate','interacts','present','mentioned'];
const LABEL={intimate:'Intimate with Alex',interacts:'Interacts with Alex',present:'Present in the chapter',mentioned:'Only mentioned or written to'};
const PLAN={intimate:'Planned: intimate with Alex',interacts:'Planned: featured'};
const level=(c,n)=>LEVELS.find(k=>c[k].includes(n));
const found={};
// A picture named after the character in the images folder is picked up automatically.
function pic(name){return found[name]??=new Promise(ok=>{const p=P[name]||{},b=name.replace(/\.$/,''),t=[];
 if(p.file)t.push('images/'+encodeURIComponent(p.file));
 for(const s of new Set([p.pic||b,b]))for(const e of ['png','jpg','jpeg','webp'])t.push('images/'+encodeURIComponent(s)+'.'+e);
 (function go(i){if(i>=t.length)return ok(null);const m=new Image;m.onload=()=>ok(t[i]);m.onerror=()=>go(i+1);m.src=t[i]})(0)})}
function hue(n){let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return h}
function ph(name,s=1){const h=hue(name),i=name.replace('Mrs. ','').split(' ').map(x=>x[0]).join('');
 return `<div class="ph" data-pic="${esc(name)}" style="--s:${s};--c1:hsl(${h} 32% 36%);--c2:hsl(${(h+50)%360} 38% 17%)"><span aria-hidden="true">${i}</span></div>`}
// Pictures load only when they come into view, so the page opens quickly.
const seen=new IntersectionObserver(es=>es.forEach(async x=>{if(!x.isIntersecting)return;const e=x.target;seen.unobserve(e);const u=await pic(e.dataset.pic);if(u){const i=new Image;i.src=u;i.alt='Portrait of '+e.dataset.pic;e.append(i)}}),{rootMargin:'400px'});
function fill(root=document){root.querySelectorAll('[data-pic]:not([data-done])').forEach(e=>{e.dataset.done=1;seen.observe(e)})}
{const el=document.querySelector('.count');if(el)el.textContent=V.people.length+' characters, '+V.chapters.length+' chapters'}

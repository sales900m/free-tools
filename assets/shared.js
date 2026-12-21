const $=id=>document.getElementById(id);
const num=id=>{const e=$(id);return e?parseFloat(e.value)||0:0};
const fmt=(n,d=0)=>Number.isFinite(+n)?Number(n).toLocaleString('ar-EG',{maximumFractionDigits:d,minimumFractionDigits:d}):'—';
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)}
function showResult(html,plain){const r=$('result'),e=$('result-empty');if(e)e.style.display='none';r.innerHTML=html;r.classList.add('show');r.dataset.plain=plain||r.innerText;if(window.innerWidth<981)r.scrollIntoView({behavior:'smooth',block:'start'})}
function showError(msg){const e=$('error');if(e){e.textContent=msg;e.classList.add('show')}else toast(msg)}
function clearError(){const e=$('error');if(e)e.classList.remove('show')}
function setupCTA(slug){const a=$('affiliate-cta');if(!a)return;const link=(window.AFFILIATE_LINKS||{})[slug];if(!link||link.startsWith('REPLACE_')){a.href='#';a.addEventListener('click',e=>{e.preventDefault();toast('رابط العرض هيتفعّل قريبًا — الأداة نفسها مجانية بالكامل')})}else{a.href=link;a.target='_blank';a.rel='nofollow sponsored noopener'}}
function stat(v,l){return `<div class="stat"><b>${v}</b><span>${l}</span></div>`}
function bar(label,pct,val,cls=''){pct=clamp(pct,0,100);return `<div class="bar-row"><div class="bar-top"><span>${label}</span><span>${val}</span></div><div class="bar"><i class="${cls}" style="width:${pct}%"></i></div></div>`}
function gauge(pct,big,small){pct=clamp(pct,0,100);return `<div class="gauge" style="--p:${pct}" role="img" aria-label="${esc(small)} ${fmt(pct)}%"><div><b>${big}</b><span>${small}</span></div></div>`}
async function copyResult(){const r=$('result');const text=(r?.dataset.plain||r?.innerText||'').trim();if(!text)return toast('احسب النتيجة الأول');try{await navigator.clipboard.writeText(text+'\n\nمن أدوات مفيدة مجانية: '+location.href);toast('اتنسخت النتيجة ✓')}catch{toast('المتصفح منع النسخ، حدّد النص يدويًا')}}
async function shareResult(title){const r=$('result');const text=(r?.dataset.plain||'').trim();if(navigator.share){try{await navigator.share({title:title||document.title,text,url:location.href})}catch{}}else copyResult()}
function downloadText(filename,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),800);toast('بدأ التنزيل ✓')}
function downloadResult(name){const r=$('result');downloadText(name||'free-tools-result.txt',(r?.dataset.plain||r?.innerText||'')+'\n\n'+location.href)}
function actionButtons(name){return `<div class="actions"><button class="btn teal" type="button" onclick="copyResult()">نسخ النتيجة</button><button class="btn light" type="button" onclick="shareResult()">مشاركة</button><button class="btn light" type="button" onclick="downloadResult('${name||'result.txt'}')">تنزيل</button></div>`}
function syncRange(id,outId,suffix=''){const r=$(id),o=$(outId);if(!r||!o)return;const f=()=>o.textContent=fmt(+r.value)+suffix;r.addEventListener('input',f);f()}
function bindChoices(groupId,hiddenId){const g=$(groupId);if(!g)return;g.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>{g.querySelectorAll('.choice').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(hiddenId&&$(hiddenId))$(hiddenId).value=b.dataset.value}))}
function renderRelated(slug){const box=$('related');if(!box||!window.TOOLS)return;const cur=TOOLS.find(t=>t.slug===slug);let list=TOOLS.filter(t=>t.slug!==slug&&cur&&t.category===cur.category);list=list.concat(TOOLS.filter(t=>t.slug!==slug&&!list.includes(t))).slice(0,4);box.innerHTML=list.map(t=>`<a class="related" href="../${t.slug}/"><img src="../../assets/img/${t.img}" alt="" loading="lazy"><div><b>${t.icon} ${esc(t.tool_name_ar)}</b><span>${esc(t.category)}</span></div></a>`).join('')}
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear())});

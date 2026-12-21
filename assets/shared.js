const $=id=>document.getElementById(id);
const num=id=>{const e=$(id);return e?parseFloat(e.value)||0:0};
const fmt=(n,d=0)=>Number.isFinite(+n)?Number(n).toLocaleString('ar-EG-u-nu-latn',{maximumFractionDigits:d,minimumFractionDigits:d}):'—';
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)}
function showResult(html,plain,opts){const r=$('result'),e=$('result-empty');if(e)e.style.display='none';r.innerHTML=html;r.classList.add('show');fixNums(r);r.dataset.plain=plain||r.innerText;if(!opts||opts.scroll!==false){const card=r.closest('.result-card')||r;requestAnimationFrame(()=>requestAnimationFrame(()=>scrollToEl(card)))}}
function showError(msg){const e=$('error');if(e){e.textContent=msg;e.classList.add('show')}else toast(msg)}
function clearError(){const e=$('error');if(e)e.classList.remove('show')}
function setupCTA(slug){const a=$('affiliate-cta');if(!a)return;const link=(window.AFFILIATE_LINKS||{})[slug];if(!link||link.startsWith('REPLACE_')){a.href='#';a.addEventListener('click',e=>{e.preventDefault();toast('رابط العرض هيتفعّل قريبًا — الأداة نفسها مجانية بالكامل')})}else{a.href=link;a.target='_blank';a.rel='nofollow sponsored noopener'}}
function stat(v,l){return `<div class="stat"><b>${ltr(v)}</b><span>${l}</span></div>`}
function bar(label,pct,val,cls=''){pct=clamp(pct,0,100);return `<div class="bar-row"><div class="bar-top"><span>${label}</span><span>${ltr(val)}</span></div><div class="bar"><i class="${cls}" style="width:${pct}%"></i></div></div>`}
function gauge(pct,big,small){pct=clamp(pct,0,100);return `<div class="gauge" style="--p:${pct}" role="img" aria-label="${esc(small)} ${fmt(pct)}%"><div><b>${ltr(big)}</b><span>${small}</span></div></div>`}
async function copyResult(){const r=$('result');const text=(r?.dataset.plain||r?.innerText||'').trim();if(!text)return toast('احسب النتيجة الأول');try{await navigator.clipboard.writeText(text+'\n\nمن أدوات مفيدة مجانية: '+location.href);toast('اتنسخت النتيجة ✓')}catch{toast('المتصفح منع النسخ، حدّد النص يدويًا')}}
async function shareResult(title){const r=$('result');const text=(r?.dataset.plain||'').trim();if(navigator.share){try{await navigator.share({title:title||document.title,text,url:location.href})}catch{}}else copyResult()}
function downloadText(filename,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),800);toast('بدأ التنزيل ✓')}
function downloadResult(name){const r=$('result');downloadText(name||'free-tools-result.txt',(r?.dataset.plain||r?.innerText||'')+'\n\n'+location.href)}
function actionButtons(name){return `<div class="actions"><button class="btn teal" type="button" onclick="copyResult()">نسخ النتيجة</button><button class="btn light" type="button" onclick="shareResult()">مشاركة</button><button class="btn light" type="button" onclick="downloadResult('${name||'result.txt'}')">تنزيل</button></div>`}
function syncRange(id,outId,suffix=''){const r=$(id),o=$(outId);if(!r||!o)return;const f=()=>{o.innerHTML=suffix?numUnit(fmt(+r.value),suffix.trim()):ltr(fmt(+r.value))};r.addEventListener('input',f);f()}
function bindChoices(groupId,hiddenId){const g=$(groupId);if(!g)return;g.querySelectorAll('.choice').forEach(b=>b.addEventListener('click',()=>{g.querySelectorAll('.choice').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(hiddenId&&$(hiddenId))$(hiddenId).value=b.dataset.value}))}
function renderRelated(slug){const box=$('related');if(!box||!window.TOOLS)return;const cur=TOOLS.find(t=>t.slug===slug);let list=TOOLS.filter(t=>t.slug!==slug&&cur&&t.category===cur.category);list=list.concat(TOOLS.filter(t=>t.slug!==slug&&!list.includes(t))).slice(0,4);box.innerHTML=list.map(t=>`<a class="related" href="../${t.slug}/"><img src="../../assets/img/${t.img}" alt="" loading="lazy" decoding="async"><div><b>${t.icon} ${esc(t.tool_name_ar)}</b><span>${esc(t.category)}</span></div></a>`).join('')}
function ltr(v){return '<bdi class="ltr" dir="ltr">'+v+'</bdi>'}
const ATTACH_UNITS=new Set(['غ','%','٪','x','px','GB','MB','س']);
function numUnit(v,unit=''){const val=typeof v==='number'?fmt(v):v;if(!unit)return ltr(val);return ltr(val+(ATTACH_UNITS.has(unit)?'':' ')+esc(unit))}
function pct(v){return numUnit(v,'%')}
function money(v,cur='جنيه'){return numUnit(v,cur)}
function dims(w,h,unit='px'){const a=typeof w==='number'?fmt(w):w,b=typeof h==='number'?fmt(h):h;return ltr(a+'×'+b+(unit||''))}
function range(a,b,unit=''){const x=typeof a==='number'?fmt(a):a,y=typeof b==='number'?fmt(b):b;return ltr(x+'–'+y+(unit?(ATTACH_UNITS.has(unit)?'':' ')+esc(unit):''))}
function iso(s){return '⁦'+s+'⁩'}
function scrollToEl(el){if(!el)return;const bar=document.querySelector('.topbar');const off=(bar?bar.getBoundingClientRect().height:64)+16;const y=el.getBoundingClientRect().top+window.scrollY-off;window.scrollTo({top:Math.max(0,y),behavior:'smooth'})}
const UNIT_RE='(?:غ|غرام|كجم|كيلو|سم|متر|جنيه|ج|دولار|بيعة|بيعات|يومًا|يوم|أيام|ساعة|ساعات|دقيقة|دقائق|ثانية|ثوانٍ|سعرة|سعرات|وجبة|وجبات|كلمة|كلمات|وحدة|وحدات|شريحة|شرائح|حاجة|مدعو|مدعوًا|طلب|طلبات|أوردر|زيارة|سنة|سنوات|شهر|شهور|أسبوع|مرة|دورة|دورات|بوصة|بكسل|صفحة|صفحات|ألف|صباحًا|مساءً|أداة|أدوات|جيجا|كيلوبايت|ميجابايت|عميل|مشروع|منتج)';
const NUM_CORE='-?\\$?\\d[\\d.,]*(?:\\s*(?:×|x|:|–|←|\\/)\\s*-?\\$?\\d[\\d.,]*)*(?:\\s*-\\s*\\$?\\d[\\d.,]*)?(?:\\s+من\\s+\\d[\\d.,]*)?(?:\\s*(?:%|٪|px|GB|MB|DPI|x))?(?:\\s*'+UNIT_RE+')?';
const NUM_RE=new RegExp('('+NUM_CORE+'(?:\\s*·\\s*'+NUM_CORE+')?|[A-Za-z][A-Za-z0-9.+#-]*(?:[ ][A-Za-z0-9.+#-]+)*)','g');
function fixNums(root){if(!root)return;const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const t=n.parentElement;if(!t||t.closest('script,style,textarea,.ltr'))return NodeFilter.FILTER_REJECT;return /[0-9A-Za-z]/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
nodes.forEach(n=>{const parts=n.nodeValue.split(NUM_RE);if(parts.length<2)return;const frag=document.createDocumentFragment();parts.forEach((part,i)=>{if(!part)return;if(i%2===1){const b=document.createElement('bdi');b.className='ltr';b.dir='ltr';b.textContent=part;frag.appendChild(b)}else frag.appendChild(document.createTextNode(part))});n.replaceWith(frag)});
root.querySelectorAll('option').forEach(o=>{if(!o.dataset.fixed){o.dataset.fixed=1;o.textContent=o.textContent.replace(NUM_RE,m=>'⁦'+m+'⁩')}})}
function setupArInputs(){
document.querySelectorAll('input[type=file]').forEach(inp=>{if(inp.dataset.ar)return;inp.dataset.ar=1;inp.classList.add('sr-only-input');
const wrap=document.createElement('div');wrap.className='ar-file';
const btn=document.createElement('button');btn.type='button';btn.className='btn teal small ar-file-btn';btn.textContent='اختر صورة من جهازك';
const name=document.createElement('span');name.className='ar-file-name';name.textContent='لم تختر ملفًا بعد';
btn.addEventListener('click',e=>{e.stopPropagation();inp.click()});
inp.addEventListener('change',()=>{name.textContent=inp.files&&inp.files[0]?inp.files[0].name:'لم تختر ملفًا بعد'});
inp.addEventListener('focus',()=>wrap.classList.add('focused'));inp.addEventListener('blur',()=>wrap.classList.remove('focused'));
inp.parentNode.insertBefore(wrap,inp);wrap.appendChild(btn);wrap.appendChild(name);wrap.appendChild(inp)});
const months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
document.querySelectorAll('input[type=date]').forEach(inp=>{if(inp.dataset.ar)return;inp.dataset.ar=1;inp.classList.add('sr-only-input');inp.setAttribute('aria-hidden','true');inp.tabIndex=-1;
const wrap=document.createElement('div');wrap.className='ar-date';const now=new Date();
const mk=(label,opts,val)=>{const l=document.createElement('label');l.className='ar-date-part';const sp=document.createElement('span');sp.textContent=label;const sel=document.createElement('select');sel.setAttribute('aria-label',label);opts.forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;sel.appendChild(o)});sel.value=val;l.appendChild(sp);l.appendChild(sel);wrap.appendChild(l);return sel};
const cur=inp.value?inp.value.split('-').map(Number):[now.getFullYear(),now.getMonth()+1,now.getDate()];
const dSel=mk('اليوم',Array.from({length:31},(_,i)=>[i+1,String(i+1)]),cur[2]);
const mSel=mk('الشهر',months.map((m,i)=>[i+1,m]),cur[1]);
const ySel=mk('السنة',Array.from({length:11},(_,i)=>[now.getFullYear()-1+i,String(now.getFullYear()-1+i)]),cur[0]);
const sync=()=>{const v=ySel.value+'-'+String(mSel.value).padStart(2,'0')+'-'+String(dSel.value).padStart(2,'0');inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))};
[dSel,mSel,ySel].forEach(x=>x.addEventListener('change',sync));
inp.parentNode.insertBefore(wrap,inp);wrap.appendChild(inp);if(!inp.value)sync()});
document.querySelectorAll('input[type=time]').forEach(inp=>{if(inp.dataset.ar)return;inp.dataset.ar=1;inp.classList.add('sr-only-input');inp.setAttribute('aria-hidden','true');inp.tabIndex=-1;
const wrap=document.createElement('div');wrap.className='ar-date';
const [h0,m0]=(inp.value||'21:00').split(':').map(Number);
const mk=(label,opts,val)=>{const l=document.createElement('label');l.className='ar-date-part';const sp=document.createElement('span');sp.textContent=label;const sel=document.createElement('select');sel.setAttribute('aria-label',label);opts.forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;sel.appendChild(o)});sel.value=val;l.appendChild(sp);l.appendChild(sel);wrap.appendChild(l);return sel};
const h12=h0%12===0?12:h0%12;
const hSel=mk('الساعة',Array.from({length:12},(_,i)=>[i+1,String(i+1)]),h12);
const minSel=mk('الدقيقة',Array.from({length:12},(_,i)=>[i*5,String(i*5).padStart(2,'0')]),Math.round(m0/5)*5%60);
const apSel=mk('صباحًا/مساءً',[['am','صباحًا'],['pm','مساءً']],h0>=12?'pm':'am');
const sync=()=>{let h=+hSel.value%12;if(apSel.value==='pm')h+=12;inp.value=String(h).padStart(2,'0')+':'+String(minSel.value).padStart(2,'0');inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))};
[hSel,minSel,apSel].forEach(x=>x.addEventListener('change',sync));
inp.parentNode.insertBefore(wrap,inp);wrap.appendChild(inp);sync()})}
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());setupArInputs();fixNums(document.body);const mo=new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&!n.closest('.ltr'))fixNums(n)}))});mo.observe(document.body,{childList:true,subtree:true})});

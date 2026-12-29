// Voyage : le jour tombe avec le défilement, les étoiles s'allument une à une.
(()=>{
const D=document,root=D.documentElement,v=D.querySelector('.voyage'),sc=D.querySelector('.scene');
const q=s=>[...D.querySelectorAll(s)],lis=q('.ciel li'),svg=D.querySelector('.lignes');
const doux=matchMedia('(prefers-reduced-motion:reduce)'),bas=matchMedia('(max-height:559px)');
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(st,p)=>{let i=0;while(i<st.length-2&&p>st[i+1][0])i++;const[a,A]=st[i],[b,B]=st[i+1],t=Math.min(1,Math.max(0,(p-a)/(b-a))),x=hex(A),y=hex(B);return`rgb(${x.map((n,k)=>Math.round(n+(y[k]-n)*t))})`};
const C={ciel:[[0,'#E3EEFB'],[.28,'#FBE0CF'],[.48,'#0F3A4E']],soleil:[[0,'#FFE3C2'],[.35,'#F9B98A']],c1:[[0,'#C3E4D8'],[.3,'#C9CDB9'],[.48,'#1C5560']],c2:[[0,'#8CCFB0'],[.3,'#83B596'],[.48,'#17494F']],c3:[[0,'#175C4A'],[.48,'#0C2E38']],kid:[[0,'#1A7A55'],[.3,'#1A6B4E'],[.48,'#6FDDAA']]};
const cl=(a,b,p)=>Math.min(1,Math.max(0,(p-a)/(b-a)));let anime=false,lines=[];
function peindre(p){
 sc.style.setProperty('--ciel-c',mix(C.ciel,p));
 for(const k of['soleil','c1','c2','c3','kid'])q('.decor .'+k).forEach(e=>e.style.fill=mix(C[k],p));
 q('.soleil').forEach((e,i)=>e.style.transform=`translateY(${cl(0,.5,p)*(i?230:470)}px)`);
 q('.poussiere').forEach(e=>e.style.opacity=cl(.38,.55,p)*.7);
 sc.style.setProperty('--o1',1-cl(.1,.3,p));sc.style.setProperty('--y1',-cl(.1,.3,p)*40+'px');sc.style.setProperty('--o2',cl(.42,.52,p));
 D.querySelector('.ouverture').inert=p>.3;
 const n=p>.39;sc.classList.toggle('nuit-on',n);sc.style.setProperty('--texte',n?'#fff':'#123F35');
 lis.forEach((l,i)=>{const on=p>.45+i*.07;l.classList.toggle('vue',on);if(lines[i-1])lines[i-1].style.strokeDashoffset=on?0:1});
}
const prog=()=>cl(0,v.offsetHeight-innerHeight,-v.getBoundingClientRect().top);
function tracer(){svg.replaceChildren();lines=[];const b=sc.getBoundingClientRect();const c=lis.map(l=>[l.offsetLeft,l.offsetTop,l.querySelector('.suite')?30:20]);
 for(let i=1;i<c.length;i++){const[a,e,r]=c[i-1],[x,y,s]=c[i],d=Math.hypot(x-a,y-e),l=D.createElementNS('http://www.w3.org/2000/svg','line');const o={x1:a+(x-a)*r/d,y1:e+(y-e)*r/d,x2:x-(x-a)*s/d,y2:y-(y-e)*s/d,pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1};for(const k in o)l.setAttribute(k,o[k]);svg.append(l);lines.push(l)}}
function regler(){anime=!doux.matches&&!bas.matches;root.classList.toggle('anime',anime);if(anime){tracer();peindre(prog())}else{peindre(0);D.querySelector('.ouverture').inert=false;sc.style.setProperty('--texte','#123F35')}}
let t=0;addEventListener('scroll',()=>{if(anime&&!t)t=requestAnimationFrame(()=>{t=0;peindre(prog())})},{passive:true});
addEventListener('resize',regler);doux.addEventListener('change',regler);regler();
D.querySelector('.ciel').addEventListener('focusin',()=>{if(anime&&prog()<.9)scrollTo({top:v.offsetTop+v.offsetHeight-innerHeight,behavior:'instant'})});

// Inscription : prépare le message WhatsApp, rien n'est enregistré.
const f=D.getElementById('form'),zone=D.getElementById('enfants'),pret=D.getElementById('pret'),$=i=>D.getElementById(i);let n=0,texte='';
if(!f)return; // pas d'inscription ouverte
function enfant(foc){n++;const d=D.createElement('div');d.className='enfant';d.innerHTML=`<label>Prénom<input data-n autocomplete="off" maxlength="40" aria-describedby="e-enfants"></label><label>Âge<select data-a aria-describedby="e-enfants"><option value="">Choisir</option>${[5,6,7,8,9,10,11,12].map(a=>`<option>${a}</option>`).join('')}</select></label>${zone.children.length?'<button class="lien" type="button">Retirer</button>':''}`;d.querySelector('button')?.addEventListener('click',()=>{d.remove();$('ajouter').focus()});zone.append(d);if(foc)d.querySelector('input').focus()}
enfant();$('ajouter').onclick=()=>enfant(true);
const err=(id,m,els)=>{$(id).textContent=m;els.forEach(e=>e.setAttribute('aria-invalid',!!m))};
f.addEventListener('submit',e=>{e.preventDefault();const p=$('parent'),rows=[...zone.children].map(r=>[r.querySelector('[data-n]'),r.querySelector('[data-a]')]),ph=f.elements.photos;
 err('e-parent',p.value.trim()?'':'Indiquez votre prénom et votre nom.',[p]);
 const vides=rows.flat().filter(x=>!x.value.trim());rows.flat().forEach(x=>x.setAttribute('aria-invalid',vides.includes(x)));$('e-enfants').textContent=vides.length?'Indiquez le prénom et l’âge de chaque enfant.':'';
 err('e-photos',ph.value?'':'Choisissez oui ou non.',[...ph]);
 const k=f.querySelector('[aria-invalid=true]');if(k){k.focus();return}
 const mot=$('mot').value.trim();
 texte=['Assalāmu ʿalaykum, je souhaite inscrire mon enfant à la rencontre Eagers du mardi 29 décembre (Al-Isrāʾ wa-l-Miʿrāj).','','Parent : '+p.value.trim(),...rows.map(([a,b])=>`Enfant : ${a.value.trim()}, ${b.value} ans`),'Photos : '+ph.value,...(mot?['Message : '+mot]:[])].join('\n');
 const u=`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(texte)}`;$('ouvrir').href=u;f.hidden=true;pret.hidden=false;pret.focus();open(u,'_blank','noopener')});
$('modifier').onclick=()=>{pret.hidden=true;f.hidden=false;$('parent').focus()};
$('copier').onclick=async()=>{try{await navigator.clipboard.writeText(texte);$('copie').textContent='Message copié.'}catch{$('copie').textContent='La copie n’a pas fonctionné. Utilisez le bouton WhatsApp.'}};
})();

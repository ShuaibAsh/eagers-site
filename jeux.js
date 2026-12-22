// Trois jeux sans score : on essaie autant de fois qu'on veut.
(()=>{
const melange=a=>{const b=[...a];for(let i=b.length-1;i;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return b};
const saw='<span class="saw" lang="ar">ﷺ</span>';
const jeu=(id,start)=>{const r=document.getElementById(id),dit=h=>r.querySelector('[role=status]').innerHTML=h,re=r.querySelector('[data-re]');const go=()=>{re.hidden=true;dit('');start(r,dit,()=>{re.hidden=false;const z=r.querySelector('.jetons');if(z)z.style.minHeight='0'})};re.onclick=()=>{go();r.querySelector('button:not([hidden])').focus()};go()};

jeu('j1',(r,dit,fin)=>{
 const F={gp:['ʿAbd al‑Muṭṭalib','Son grand-père, qui a pris soin de lui après sa mère.'],pere:['ʿAbd Allāh','Son père. Il est mort avant sa naissance.'],mere:['Āmina','Sa mère. Il l’a perdue quand il avait environ six ans.'],ep:['Khadīja','Son épouse, la première à croire en lui.'],fille:['Fāṭima','Leur fille, qu’il aimait tendrement.'],pf:['al‑Ḥasan et al‑Ḥusayn','Ses petits-fils, les fils de Fāṭima et de ʿAlī.']};
 const R={gp:'Son grand-père',pere:'Son père',mere:'Sa mère',ep:'Son épouse',fille:'Leur fille',pf:'Ses petits-fils'};
 const z=r.querySelector('.jetons');let sel=null,reste=6;z.replaceChildren();
 melange(Object.keys(F)).forEach(k=>{const b=document.createElement('button');b.type='button';b.className='jeton';b.dataset.k=k;b.textContent=F[k][0];b.setAttribute('aria-pressed','false');b.onclick=()=>{sel=k;z.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b))};z.append(b)});z.style.minHeight='';z.style.minHeight=z.offsetHeight+'px';
 r.querySelectorAll('[data-p]').forEach(p=>{const k=p.dataset.p;p.className='place p-'+k;p.disabled=false;p.textContent=R[k];p.onclick=()=>{
  if(!sel)return dit('Choisis d’abord un prénom.');
  if(sel!==k)return dit(`${F[sel][0]} n’est pas à cette place. Essaie ailleurs.`);
  p.classList.add('ok');p.innerHTML=`<b>${F[k][0]}</b>${R[k]}`;p.disabled=true;z.querySelector(`[data-k=${k}]`).remove();sel=null;
  dit(F[k][1]+(--reste?'':' Toute la famille est réunie !'));if(reste)z.querySelector('button').focus({preventScroll:true});else fin()}});
 const s=r.querySelector('.traits'),trace=()=>{const a=r.querySelector('.arbre').getBoundingClientRect(),c=(k,y)=>{const b=r.querySelector('.p-'+k).getBoundingClientRect();return[b.left+b.width/2-a.left,(y?b.bottom:b.top)-a.top]};const l=(k,m)=>{const[x,y]=c(k,1),[u,w]=c(m,0),h=(y+w)/2;return`M${x} ${y}V${h}H${u}V${w}`};s.innerHTML=`<path d="${l('gp','pere')}${l('pere','lui')}${l('mere','lui')}${l('lui','fille')}${l('ep','fille')}${l('fille','pf')}"/>`};
 trace();new ResizeObserver(trace).observe(r.querySelector('.arbre'));document.fonts?.ready.then(trace)});

jeu('j2',(r,dit,fin)=>{
 const Q=melange([['soie',`Anas raconte n’avoir jamais touché une étoffe plus douce que la main du Prophète ${saw}. Laquelle ?`,'Même la soie n’était pas plus douce que sa main.'],['musc',`Anas dit aussi n’avoir jamais rien senti d’aussi agréable que lui. Quel objet y fait penser ?`,'Aucun parfum n’était plus agréable que le sien.'],['siwak',`ʿĀʾisha raconte que c’est la première chose qu’il utilisait en rentrant chez lui. C’est pour les dents.`,'Le siwāk est un petit bâton qui nettoie les dents.'],['bague','Elle était en argent. Il s’en servait comme d’un sceau pour ses lettres.','On pouvait y lire : « Muḥammad, Messager d’Allah ».'],['sandales','ʿĀʾisha raconte qu’il les réparait lui-même, à la maison.','Malgré son rang immense, il participait aux tâches de la maison.']]);
 let i=0;const ind=r.querySelector('.indice'),o=r.querySelectorAll('.objet');const montre=()=>ind.innerHTML=Q[i][1];o.forEach(b=>{b.classList.remove('ok');b.disabled=false;b.onclick=()=>{
  if(b.dataset.o!==Q[i][0])return dit('Ce n’est pas cet objet. Relis l’indice.');
  b.classList.add('ok');b.disabled=true;dit(Q[i][2]);if(++i<Q.length)montre();else{ind.textContent='Tu as retrouvé tous les objets.';fin()}}});montre()});

jeu('j3',(r,dit,fin)=>{
 const N=['Ādam','Nūḥ','Ibrāhīm','Mūsā','Dāwūd','ʿĪsā'],T=['Ādam, le premier des prophètes.','Nūḥ, qui a construit l’arche.','Ibrāhīm, l’ami intime d’Allah.','Mūsā, à qui Allah a parlé.','Dāwūd, qui a reçu les Psaumes.','ʿĪsā, fils de Maryam.'];
 const z=r.querySelector('.jetons'),m=r.querySelector('.mur');let i=0;m.innerHTML='';z.replaceChildren();
 // Le mur monte par le bas ; la dernière place reste au centre du rang supérieur.
 const plan=[['x','L','x'],['d',4,5,'x','d'],['x',1,2,3],['d','x',0,'x','d']];
 plan.forEach((l,n)=>l.forEach(c=>{const b=document.createElement(c==='L'?'button':'div');b.className='brique';if(c==='L'){b.type='button';b.classList.add('manque');b.dataset.l='';b.disabled=true;b.setAttribute('aria-label','La dernière place');b.style.gridColumn='span 4'}else if(c==='x'){b.classList.add('pleine');if(!n)b.style.gridColumn='span 2'}else if(c==='d')b.classList.add('demi','pleine');else{b.classList.add('manque');b.dataset.n=c}m.append(b)}));
 melange(N).forEach(p=>{const b=document.createElement('button');b.type='button';b.className='jeton';b.textContent=p;b.onclick=()=>{
  if(p!==N[i])return dit(`${p} est venu après un autre prophète qui attend encore. Cherche le plus ancien.`);
  const c=m.querySelector(`[data-n="${i}"]`);c.classList.replace('manque','pleine');c.textContent=p;dit(T[i]);b.remove();
  if(++i<N.length)z.querySelector('button').focus({preventScroll:true});else{const d=m.querySelector('[data-l]');d.disabled=false;d.textContent='Pose-la ici';d.setAttribute('aria-label','Poser la dernière brique');dit('La maison est belle, mais il manque une brique.');d.focus({preventScroll:true});d.onclick=()=>{d.classList.replace('manque','or');d.innerHTML=`<span>Muḥammad&nbsp;${saw}</span>`;d.removeAttribute('aria-label');d.disabled=true;dit(`Le Prophète ${saw} est cette dernière brique : après lui, il n’y a plus de prophète.`);fin()}}};z.append(b)});z.style.minHeight='';z.style.minHeight=z.offsetHeight+'px'});
})();

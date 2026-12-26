const models=[
["MH-38 Horizon",38,"Modern","Sleeps 2","Optional",1,"A compact 38 m² home with a distinctive sloping roof and panoramic glazing. Its layout includes a separate bedroom, a bathroom, and an open kitchen and dining area. Interior layouts, equipment and finishes can be tailored to your needs."],
["MH-43 Nature",43.47,"Barnhouse","Sleeps 4","Optional",1,"A modern modular home designed for year-round comfort. Featuring two bedrooms, a fully equipped bathroom, and a bright open-plan living space with premium thermowood exterior and natural wood interior finishes."],
["MH-22 Greenline",22.4,"Barnhouse","Sleeps 1","Optional",1,"MH-22 Greenline is the compact model in this collection. Compare its floor plan with the larger MH-43 Nature and discuss the available interior layout, equipment and finishes for your intended use."],
["Barnhouse 39.15",39.15,"Barnhouse","1 bedroom","11.74 m²",5,"A 39.15 m² home with a bedroom, bathroom, and kitchen-living area, complemented by an 11.74 m² covered terrace."],
["Barnhouse 32.53",32.53,"Barnhouse","1 bedroom","5.7 m²",5,"A compact 32.53 m² home with a bedroom, bathroom, and kitchen-living area, featuring a 5.7 m² covered terrace."],
["Barnhouse 48.01",48.01,"Barnhouse","1 bedroom","18 m²",5,"A stylish 48 m² home with a bedroom, bathroom, and spacious kitchen-living area, plus an 18 m² covered terrace."],
["Barnhouse 32",32,"Barnhouse","4 × 8 m","",6,"A classic single-module barn house with a total area of 32 m². This home combines a fully finished interior with the timeless character of barn-style architecture."],
["Barnhouse 42",42,"Barnhouse","3.5 × 12 m","",5,"A classic single-module barn house with a total area of 42 m². The house features a fully finished interior and compact dimensions of 3.5 × 12 meters."],
["Family 99",99,"Barnhouse","9 × 11 m","",5,"A spacious multi-module barn house with a fully finished interior. This home offers generous living space while preserving the clean lines and timeless elegance of barn-style architecture."],
["Modern 56",56,"Modern","7 × 8 m","",4,"A modern multi-module building with a total area of 56 m². Designed with a fully finished interior, it reflects contemporary modern architecture with clean forms and practical modular design."],
["A-Frame 27",27,"A-Frame","4.5 × 6 m","",4,"A modern A-Frame modular building with a total area of 27 m² and dimensions of 4.5 × 6 meters, combining iconic architecture with practical modular design."],
["Family 104",104,"Modern","13 × 8 m","",6,"A modern multi-module building with a total area of 104 m² and dimensions of 13 × 8 meters, combining contemporary design with efficient modular construction."]
]
const $=s=>document.querySelector(s), arrow=(c='')=>`<svg class="${c}"><use href="#arrow"/></svg>`,num=n=>String(n).padStart(2,'0')
function pager(root,n,show){
 let i=0
 root.innerHTML=`<button class="circle" aria-label="Previous">${arrow('left')}</button><button class="circle" aria-label="Next">${arrow()}</button><b></b><span></span>${num(n)}`
 function step(d){i=(i+d+n)%n;root.querySelector('b').textContent=num(i+1);root.style.setProperty('--pos',(i+1)/n);show(i)}
 root.querySelectorAll('button').forEach((btn,k)=>btn.onclick=()=>step(k?1:-1))
 step(0)
 return step
}
pager($('.pager'),3,k=>{
 const i=[11,7,9][k]
 $('.landscape').innerHTML=`<img alt="" src="m${i}-0.webp">`
 $('#featured').innerHTML=`<span>${models[i][0]} &nbsp; · &nbsp; ${models[i][1]} m²</span> <span class="circle">${arrow('up')}</span>`
 $('#featured').onclick=()=>openModel(i)
})
function description(i){
 const [name,size,style,spec,terrace,count,copy]=models[i]
 return `<small>${style}</small><h3>${name}</h3><p>${copy}</p>
 <div class="facts">${[[size+' m²','Floor area'],[spec,i<3?'Capacity':i<6?'Layout':'Dimensions'],terrace?[terrace,'Terrace']:[style,'Style']].map(([value,label])=>`<div><label>${label}</label>${value}</div>`).join('')}</div>`
}
function render(){
 let n=0
 $('#list').innerHTML=models.map(([name,size,style],i)=>{
 if(($('#style').value&&$('#style').value!==style)||(+$('#area').value&&+$('#area').value!==(size<35?1:size<=50?2:3)))return ''
 n++
 return `<article><button class="photo ${i<3?'cut':''}" aria-label="View ${name}" data-id="${i}"><img loading="lazy" src="m${i}-0.webp" alt="${name}"></button><div>${description(i)}<button class="pill" data-id="${i}">View model ${arrow('up')}</button></div></article>`
 }).join('')||'<p>No models match these filters. <button id="reset">Show all homes</button></p>'
 $('sup').textContent=num(n)
 if($('#reset'))$('#reset').onclick=()=>{$('#area').value=$('#style').value='';render()}
}
$('#style').onchange=$('#area').onchange=render
$('#list').onclick=e=>{const el=e.target.closest('[data-id]');if(el)openModel(+el.dataset.id)}
render()
const dialog=$('dialog')
function openModel(i){
 const [name,,,,,n]=models[i]
 dialog.innerHTML=`<button class="circle close" aria-label="Close">×</button><div class="gallery"><img><div class="pager"></div></div><div class="info">${description(i)}<a class="pill" href="mailto:office@modulhouses.space?subject=${encodeURIComponent('Inquiry – '+name)}">Request a quote ${arrow('up')}</a></div>`
 $('.close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 const display=k=>{const img=$('.gallery img');img.src='m'+i+'-'+k+'.webp';img.alt=name+' · '+(k+1)+' / '+n}
 if(n>1){
 const step=pager($('.gallery .pager'),n,display)
 dialog.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
 let x
 $('.gallery img').ontouchstart=e=>x=e.touches[0].clientX
 $('.gallery img').ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>45)step(d<0?1:-1)}
 }else{dialog.onkeydown=null;$('.gallery .pager').remove();display(0)}
 dialog.showModal();dialog.scrollTop=0
}
$('header').onclick=e=>{
 const open=e.target.closest('#menu')&&!$('nav').classList.contains('visible')
 $('nav').classList.toggle('visible',!!open)
 $('#menu').setAttribute('aria-expanded',!!open)
 $('#menu').textContent=open?'×':'☰'
}

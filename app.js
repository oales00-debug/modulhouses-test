const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q))
const lang=$('.lang'),menu=$('#menu'),nav=$('nav')
function openMenu(open){
 nav.classList.toggle('visible',open)
 menu.setAttribute('aria-expanded',open)
 menu.textContent=open?'×':'☰'
}
menu.onclick=()=>openMenu(!nav.classList.contains('visible'))
document.addEventListener('click',event=>{
 if(!lang.contains(event.target)) lang.open=false
 if(!menu.contains(event.target)) openMenu(false)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(lang.open)lang.querySelector('summary').focus()
  if(nav.classList.contains('visible'))menu.focus()
  lang.open=false;openMenu(false)
 }
})
const params=new URLSearchParams(location.search)
function syncLanguage(){
 for(const a of $$('.lang a')){
  a.search=location.search
  a.hash=location.hash
 }
}
function persist(values){
 for(const [key,value] of Object.entries(values)){
  if(value)params.set(key,value)
  else params.delete(key)
 }
 const url=new URL(location.href)
 url.search=params.toString()
 history.replaceState(null,'',url)
 syncLanguage()
}
syncLanguage()
addEventListener('hashchange',syncLanguage)
function carousel(root,count,render){
 let pos=0
 const move=step=>{
  pos=(pos+step+count)%count
  root.querySelector('b').textContent=String(pos+1).padStart(2,'0')
  root.style.setProperty('--pos',(pos+1)/count)
  render(pos)
 }
 root.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>move(i?1:-1))
 move(0)
 return move
}
function swipe(el,move){
 let x=0,y=0
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true})
 el.addEventListener('touchend',e=>{
  let d=e.changedTouches[0].clientX-x
  if(Math.abs(d)>55&&Math.abs(e.changedTouches[0].clientY-y)<45)move(d<0?1:-1)
 })
}
if($('#home')){
 const advance=carousel($('.pager'),3,n=>{
  for(const s of ['.landscape img','#featured a'])$$(s).forEach((el,i)=>el.hidden=n!==i)
 })
 swipe($('#home'),advance)
 const style=$('#style'),area=$('#area')
 function filter(){
  let count=0
  for(const el of $$('#list article')){
   el.hidden=!!((style.value&&style.value!==el.dataset.style)||(area.value&&area.value!==el.dataset.area))
   if(!el.hidden) count++
  }
  $('sup').textContent=count
  $('.empty').hidden=count>0
 }
 function update(){filter();persist({style:style.value,area:area.value})}
 style.value=params.get('style')||''
 area.value=params.get('area')||''
 style.onchange=area.onchange=update
 $('#reset').onclick=()=>{style.value=area.value='';update()}
 filter()
}
if($('.gallery')){
 const thumbs=$$('.thumbs button'),stage=$('.stage'),dlg=$('dialog')
 let current=0
 const display=n=>{
  current=n
  if(!thumbs.length)return
  thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',j===n))
  for(const img of [$('.stage img'),$('dialog img')]){
   const src=thumbs[n].querySelector('img')
   img.src=src.src;img.alt=src.alt
  }
  stage.classList.toggle('drawing',!!$('#plan')&&n===thumbs.length-1)
 }
 if(thumbs.length){
  const step=carousel($('.pager'),thumbs.length,display)
  thumbs.forEach((b,i)=>b.onclick=()=>step(i-current))
  dlg.onkeydown=e=>{
   if(e.key==='ArrowRight')step(1)
   if(e.key==='ArrowLeft')step(-1)
  }
  swipe($('dialog img'),step)
  swipe(stage,step)
  if($('#plan'))$('#plan').onclick=()=>{step(thumbs.length-1-current);dlg.showModal()}
 }
 if($('.drawing-open'))$('.drawing-open').onclick=()=>$('#plan').click()
 stage.onclick=()=>dlg.showModal()
 $('.close').onclick=()=>dlg.close()
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
}
if($('.journal')){
 const topics=$$('.topics button'),input=$('input'),posts=$$('.entries a')
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
 let topic=topics.find(b=>b.dataset.cat===params.get('topic'))?.dataset.cat||'-1'
 input.value=params.get('q')||''
 function filter(){
  const q=normalize(input.value),initial=topic==='-1'&&!q
  $('.editorial').hidden=!initial
  topics.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.cat===topic))
  posts.forEach((a,i)=>a.hidden=(initial&&i===0)||(topic!=='-1'&&topic!==a.dataset.topic)||!normalize(a.textContent).includes(q))
  $('.empty').hidden=posts.some(a=>!a.hidden)
 }
 function update(){
  const y=$('.toolbar').getBoundingClientRect().top
  filter();persist({topic:topic==='-1'?'':topic,q:input.value})
  window.scrollBy({top:$('.toolbar').getBoundingClientRect().top-y,behavior:'instant'})
 }
 topics.forEach(b=>b.onclick=()=>{topic=b.dataset.cat;update();$('.toolbar').scrollIntoView({block:'nearest'})})
 input.oninput=update
 $('#reset').onclick=()=>{input.value='';topic='-1';update()}
 filter()
}
if($('.reading')){
 const bar=$('.progress'),links=$$('aside a'),heads=$$('.text h2')
 function progress(){
  let active=-1
  heads.forEach((h,i)=>{if(h.getBoundingClientRect().top<innerHeight*.28)active=i})
  links.forEach((a,i)=>a.classList.toggle('active',i===active))
  bar.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,$('.text').getBoundingClientRect().bottom+scrollY-innerHeight))+')'
 }
 addEventListener('scroll',progress,{passive:true});progress()
}

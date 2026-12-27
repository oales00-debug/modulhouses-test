// Uses the shared language switcher and URL helpers in app.js.
{
 const budget=$('#budget'), labels=budget.dataset
 const model=$('#model'), terrace=$('#sqm'), notes=$('#notes'), place=$('#place')
 const quote=$('#quote'), options=$$('.extra input'), markers=$$('.marker')
 const langCode=document.documentElement.lang
 const format=new Intl.NumberFormat(langCode==='en'?'en-IE':langCode+'-BE',{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:2})
 const euro=n=>format.format(n)
 const wishes=new Map()
 const choice=params.get('model')
 if(Array.from(model.options).some(o=>o.value===choice))model.value=choice
 const included=(params.get('options')||'').split(',')
 options.forEach(input=>input.checked=included.includes(input.id))
 if(params.has('terrace'))terrace.value=params.get('terrace')
 function calculate(){
  const selected=model.selectedOptions[0], size=Number(selected.dataset.size)
  const base=size*Number(labels.rate)
  let total=base
  const lines=[],active=[]
  const visible=$('#terr').checked
  $('#terrace-size').hidden=!visible
  const valid=!visible||terrace.validity.valid
  terrace.setAttribute('aria-invalid',!valid)
  $('#terrace-error').hidden=valid
  const photo=$('#chosen img')
  if(photo.getAttribute('src')!==selected.dataset.photo)photo.src=selected.dataset.photo
  $('#chosen').href=selected.dataset.href
  $('#chosen span').textContent=selected.text
  $('#formula').textContent=size+' m² × '+euro(labels.rate)+'/m² = '+euro(base)
  const breakdown=$('#breakdown')
  breakdown.replaceChildren()
  options.forEach((input,i)=>{
   const {label,price}=input.dataset
   const key=input.id
   markers[i].setAttribute('aria-pressed',input.checked)
   $('[data-layer="'+key+'"]').classList.toggle('on',input.checked)
   if(!input.checked)return
   active.push(key)
   const qty=key==='isol'?size:key==='terr'?terrace.valueAsNumber:1
   const amount=Number(price)*qty
   if(key==='terr'&&!valid)return
   const desc=label+(key==='terr'?' ('+qty.toLocaleString(langCode,{maximumFractionDigits:5})+' m²)':'')
   total+=amount
   lines.push(desc+' — '+euro(amount))
   const row=document.createElement('div'),sum=document.createElement('b')
   sum.textContent=euro(amount)
   row.append(desc,sum);breakdown.append(row)
  })
  $('.estimate-link b').textContent=$('#total').textContent=valid?euro(total):'—'
  persist({model:model.value,options:active.join(','),terrace:visible&&valid?terrace.value:''})
  quote.setAttribute('aria-disabled',!valid)
  if(!valid){quote.removeAttribute('href');return}
  const message=[labels.subject+' · Studio / '+selected.text,labels.base+' — '+euro(base),...lines,labels.total+' — '+euro(total)]
  if(notes.value.trim())message.push(labels.notes+' — '+notes.value.trim())
  if(place.value.trim())message.push(labels.place+' — '+place.value.trim())
  quote.href='mailto:office@modulhouses.space?subject='+encodeURIComponent(message[0])+'&body='+encodeURIComponent(message.join('\n'))
 }
 markers.forEach(b=>b.onclick=()=>$('#'+b.dataset.key).click())
 model.oninput=()=>{notes.value=wishes.get(model.value)||'';calculate()}
 notes.oninput=()=>{wishes.set(model.value,notes.value);calculate()}
 for(const input of [...options,terrace,place])input.oninput=calculate
 calculate()
}

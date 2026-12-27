import fs from 'node:fs'

// The numerical keys correspond to the Studio Preview renders and plans.
const collections=[
 ['Poldererf','The strong roofline and simple barn shape echo the farms of the Flemish polders.|Een helder schuurvolume met een uitgesproken daklijn, geïnspireerd op het Vlaamse polderlandschap.|Le volume épuré et la ligne de toiture marquée rappellent les granges des polders flamands.',
 [[4,'Poldererf S',38],[5,'Poldererf M',45],[6,'Poldererf L',56],[7,'Poldererf M',74],[8,'Poldererf L',82]]],
 ['Duinpunt','Two steep roof planes meet in a sharp ridge above the glazed front of this A-frame lodge.|Twee schuine dakvlakken komen samen in één scherpe nok. Het A-silhouet geeft de lodge een eigen gezicht.|Deux pans de toiture se rejoignent en une crête au-dessus de la façade vitrée de ce chalet en A.',
 [[9,'Duinpunt S',45],[10,'Duinpunt M',54],[11,'Duinpunt L',58]]],
 ['Heidekap','The roof of this classic A-frame reaches almost to the ground, sheltering the timber façade beneath it.|De klassieke A-vorm brengt het dak dicht bij de grond en geeft de woning een beschut karakter.|La toiture de ce chalet en A descend presque jusqu’au sol et abrite la façade en bois.',
 [[12,'Heidekap S',45],[13,'Heidekap M',54],[14,'Heidekap L',58]]],
 ['Zoniën','A timber lodge for a leafy setting. A broad glazed gable frames the view of the surrounding trees.|Een houten verblijf voor een groene omgeving, met de sfeer van een lodge aan de bosrand.|Un chalet en bois conçu pour la lisière d’une forêt. Le grand pignon vitré encadre la vue sur les arbres.',
 [[18,'Zoniën M',78],[19,'Zoniën L',90]]],
 ['Dageraad','A spacious timber lodge for longer stays. Compare the layouts and choose the finishes that suit you.|Een ruime houten lodge voor een langer verblijf. Ontdek de indeling en kies uw afwerking.|Un chalet en bois spacieux pour les longs séjours. Comparez les plans et choisissez vos finitions.',
 [[15,'Dageraad M',64],[16,'Dageraad L',72],[17,'Dageraad XL',80]]],
 ['Other models|Overige modellen|Autres modèles','',[[20,'Forest Mini',38],[21,'Yavir',53],[23,'Svitanok',100],[24,'MAF-22',22],[25,'Krymne',50],[26,'Bakota',57],[27,'Hannover',66]]]
]
const notes={
 20:'A compact lodge with a gently sloping roof and a recessed entrance framed in timber.|Een compacte lodge met een licht hellend dak en een terugliggende entree in hout.|Un chalet compact au toit légèrement incliné, avec une entrée en retrait encadrée de bois.',
 21:'The gable frames a tall glazed opening, with vertical timber boards wrapping the sides.|De puntgevel omlijst een hoge glaspartij. Verticale houten planken bekleden de zijgevels.|Le pignon encadre une haute baie vitrée. Un bardage vertical en bois habille les côtés.',
 23:'Two storeys open to the outdoors through wide windows, with a covered terrace along the side.|Brede ramen op twee verdiepingen geven uitzicht naar buiten. Langs de zijkant ligt een overdekt terras.|De grandes baies ouvrent les deux niveaux sur le paysage. Une terrasse couverte longe le côté de la maison.',
 24:'The smallest Studio design pairs a long, low profile with a full-height glazed opening.|Het kleinste Studio-model combineert een laag, langwerpig volume met kamerhoge beglazing.|Le plus petit modèle Studio associe un volume bas et allongé à une baie toute hauteur.',
 25:'Full-height windows alternate with narrow timber slats beneath a slim projecting roof.|Kamerhoge ramen en smalle houten latten wisselen elkaar af onder een fijn dakoverstek.|De hautes baies alternent avec de fines lames de bois sous une toiture en léger débord.',
 26:'A broad roof extends beyond the façade, sheltering the outdoor seating area beside the entrance.|Het brede dak loopt door voorbij de gevel en beschut de zithoek naast de ingang.|La large toiture se prolonge au-delà de la façade pour abriter le coin détente près de l’entrée.',
 27:'Two glazed volumes face a continuous timber deck, creating a sheltered corner between them.|Twee volumes met grote ramen kijken uit op een doorlopend houten terras met een beschutte hoek.|Deux volumes vitrés donnent sur une terrasse en bois continue et délimitent un coin abrité.'
}
const slug=name=>name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')
const rate=1400
const extras=[
 ['isol','Extra insulation|Extra isolatie|Isolation supplémentaire',75,68,56],
 ['terr','Timber terrace|Houten terras|Terrasse en bois',220,49,82],
 ['heat','Air-to-air heat pump for heating and cooling|Lucht-luchtwarmtepomp voor verwarming en koeling|Pompe à chaleur air-air réversible',3600,57,42],
 ['solar','Solar panels|Zonnepanelen|Panneaux solaires',4800,65,17],
 ['kitchen','Fitted kitchen|Ingerichte keuken|Cuisine équipée',5900,40,58],
 ['car','Carport with storage|Carport met berging|Carport avec rangement',6800,86,72]
]
export function studio({t,locale,arrow,pill,crumbs,area,specs,plan,quote,page,gallery,navBudget}) {
 const money=n=>new Intl.NumberFormat(locale==='en'?'en-IE':locale+'-BE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n)
 const groups=collections.map(([label,desc,items])=>{
  const key=slug(label.split('|')[0])
  return {key,title:t(label),items:items.map(([id,n,size])=>{
   const upper=id===7||id===8
   return {id,size,key,family:t(label),copy:t(notes[id]||desc),name:n+(upper?t(' · Two storeys| · Twee bouwlagen| · Deux niveaux'):''),
     path:'studio/'+slug(n)+(upper?'-2':'')+'/',img:'studio/'+id+'.webp',drawing:'studio/plan-'+id+'.webp'}
  })}
 })
 const all=groups.flatMap(g=>g.items)
 const budget=t('Estimate your budget|Bereken uw budget|Estimer mon budget')
 const label=t('Studio collection|Studio-collectie|Collection Studio')
 const search=t('Find your home.|Vind uw woning.|Trouvez votre maison.')
 const intro=t('From a timber lodge for two to a spacious family home. Choose a design, explore the floor plan and estimate your budget.|Van een houten lodge voor twee tot een ruime gezinswoning. Ontdek uw model, bekijk het plan en stel uw budget samen.|Du chalet en bois pour deux à la maison familiale. Choisissez un modèle, consultez le plan et estimez votre budget.')
 const allLink=t('All 23 Studio homes|Alle 23 Studio-woningen|Les 23 maisons Studio')
 const baseLabel=t('Base estimate|Basisraming|Estimation de base')
 const card=({root,link},m,withCopy=false)=>`<a class="studio-card" href="${link(m.path)}">
 <div><img loading="lazy" class="house-image-${m.id}" src="${root+m.img}" alt="${m.name}"></div>
 <div class="caption"><div><strong>${m.name}</strong><span>${m.size} m²</span></div><span>${specs} ${arrow()}</span></div>
 ${withCopy?' <p>'+m.copy+'</p>':''}</a>`
 const seriesLink=(link,g)=>link('studio/#'+g.key)
 const preview=ctx=>`<section class="studio-preview" id="collection">
 <div class="studio-head"><div><small>${label} · 23</small><h2>${search}</h2></div>
 <div class="choice"><button class="circle" aria-label="${t('Previous series|Vorige reeks|Série précédente')}">${arrow('left')}</button>
 <select aria-label="${label}" id="series">${groups.map(g=>`<option value="${g.key}">${g.title}</option>`).join('')}</select>
 <button class="circle" aria-label="${t('Next series|Volgende reeks|Série suivante')}">${arrow('right')}</button></div></div>
 ${groups.map((g,i)=>`<div data-series="${g.key}" ${i?'hidden':''}>
 <div class="studio-grid duo">${g.items.slice(0,2).map(m=>card(ctx,m,true)).join('')}</div>
 <a class="see-family" href="${seriesLink(ctx.link,g)}">${g.title} (${g.items.length}) ${arrow('right')}</a></div>`).join('')}
 <div class="studio-links">${pill(ctx.link('studio/'),allLink)}${pill(ctx.link('calculator/'),budget)}</div></section>`
 function generate(){
  page('studio/',label,intro,'studio/4.webp',ctx=>`${crumbs(ctx.link,label)}
  <div class="studio-index"><div class="studio-head"><div><small>23 ${t('homes|woningen|maisons')} · 22 – 100 m²</small><h1>${label}</h1></div>
  ${pill(ctx.link('calculator/'),budget)}</div>
  <p>${intro}</p>
  <div class="family-nav">${groups.map(g=>`<a href="#${g.key}">${g.title}</a>`).join('')}</div>
  ${groups.map(g=>`<section class="series" id="${g.key}"><h2>${g.title}</h2>${g.key==='other-models'?'':'<p>'+g.items[0].copy+'</p>'}
  <div class="studio-grid">${g.items.map(m=>card(ctx,m,g.key==='other-models')).join('')}</div></section>`).join('')}
  <div class="studio-links">${pill(ctx.link('#models'),t('More homes|Meer woningen|Autres maisons'))}${pill(ctx.link('calculator/'),budget)}</div></div>`)
  for(const m of all){
   const nearby=all.filter(other=>other.id!==m.id).sort((a,b)=>Number(b.key===m.key)-Number(a.key===m.key)||Math.abs(a.size-m.size)-Math.abs(b.size-m.size)).slice(0,3)
   page(m.path,m.name+' · '+m.size+' m²',m.copy,m.img,ctx=>{
    const {root,link}=ctx
    const calc=link('calculator/?model='+m.id)
    return `<div class="model-bar">${crumbs(link,'Studio','studio/',m.name)}<div class="jump"><a href="#floor-plan">${plan}</a><a href="#materials">${specs}</a></div></div>
    <section class="product studio-home">${gallery(m.name,[root+m.img])}
     <div class="product-copy"><small><a href="${link('studio/#'+m.key)}">Studio / ${m.family}</a></small><h1>${m.name}</h1>
     <div class="price">${baseLabel} <b>${money(m.size*rate)}</b></div>
     <div class="calculation">${m.size} m² × ${money(rate)}/m²</div>
     <p>${m.copy}</p>
     <div class="actions">${pill(calc,budget)}<button id="plan">${plan} ⤢</button></div></div>
    </section>
    <section class="studio-plan" id="floor-plan"><div><small>${m.name} · ${m.size} m²</small><h2>${plan}</h2>
    <a class="open-plan" href="${root+m.drawing}" target="_blank" rel="noopener">${t('Open full size|Open op ware grootte|Voir en taille réelle')} ↗</a></div>
    <button class="drawing-open" aria-label="${plan} ⤢"><img loading="lazy" src="${root+m.drawing}" alt="${plan} · ${m.name}"></button></section>
    <section class="studio-build" id="materials"><div><small>Studio / ${specs}</small><h2>${t('Materials & insulation|Materialen en isolatie|Matériaux et isolation')}</h2>
    <dl>${[['Structure|Constructie|Structure','Timber frame|Houtskelet|Ossature bois'],['Walls|Wanden|Murs','150 mm'],['Roof|Dak|Toiture','200 mm'],['Floor|Vloer|Plancher','200 mm'],['Windows & doors|Ramen en deuren|Portes et fenêtres','High-quality profiles|Hoogwaardige profielen|Profilés de qualité']].map(([a,b],i)=>`<dt>${t(a)}</dt><dd>${t(b)}${i>0&&i<4?t(' insulation| isolatie| d’isolation'):''}</dd>`).join('')}</dl></div>
    <div><img class="section-image" loading="lazy" src="${root}studio/construction.svg" alt="${t('Schematic timber frame section with optional equipment|Schematische doorsnede van het houtskelet met opties|Coupe schématique de l’ossature bois avec équipements en option')}">
    <h3>${t('Choose your finishes|Kies uw afwerking|Choisissez vos finitions')}</h3>
    <p>${t('Add a terrace, select extra insulation or describe your preferred materials in the calculator. Your choices will be included in the email draft.|Voeg een terras toe, kies extra isolatie of beschrijf uw materiaalwensen in de calculator. Uw keuzes komen in de conceptmail.|Ajoutez une terrasse, choisissez une isolation supplémentaire ou précisez vos matériaux dans le simulateur. Vos choix figureront dans le brouillon de votre e-mail.')}</p>${pill(calc,budget)}</div></section>
    <section class="studio-related"><h2>${t('Similar homes|Vergelijkbare woningen|Maisons similaires')}</h2><div class="studio-grid">${nearby.map(other=>card(ctx,other)).join('')}</div></section>`
   })
  }
  calculator()
 }

 function calculator(){
  const diagram=fs.readFileSync('_src/section.svg','utf8').trim()
  const choose=t('Choose your home|Kies uw woning|Choisissez votre maison')
  const estimate=t('Estimated budget|Uw raming|Budget estimé')
  const caption=t('Select a number to add or remove an option. The illustration shows how the options fit together. See the model page for its floor plan.|Tik op een nummer om een optie toe te voegen of weg te halen. De tekening is schematisch. Het grondplan vindt u op de modelpagina.|Touchez un numéro pour ajouter ou retirer une option. Le dessin est indicatif. Consultez la fiche du modèle pour voir son plan.')
  const disclaimer=t('This example uses indicative rates. VAT, transport, foundations, installation and the final cost of options will be confirmed in your individual quote.|Voorbeeldberekening met indicatieve tarieven. Btw, transport, fundering, montage en de prijs van opties worden bevestigd in uw persoonlijke offerte.|Simulation avec tarifs indicatifs. La TVA, le transport, les fondations, le montage et le coût des options seront précisés dans votre devis personnalisé.')
  const notesLabel=t('Preferred materials|Materiaalwensen|Matériaux souhaités')
  const place=t('Municipality or postcode|Gemeente of postcode|Commune ou code postal')
  const optional=t('optional|optioneel|facultatif')
  const add=t('Options · sample rates|Opties · voorbeeldtarieven|Options · tarifs indicatifs')
  page('calculator/',navBudget+' · Studio',disclaimer,'studio/4.webp',({link,root})=>`${crumbs(link,'Studio','studio/',navBudget)}
  <div id="budget" data-rate="${rate}" data-subject="${quote}" data-base="${baseLabel}" data-total="${estimate}" data-place="${place}" data-notes="${notesLabel}">
  <small>Studio / ${navBudget}</small><h1>${budget}</h1>
  <div class="calc-grid"><div class="customize">
  <div class="choose-model"><label for="model">${choose}</label><select id="model">${all.map(m=>`<option value="${m.id}" data-photo="${root+m.img}" data-href="${link(m.path)}" data-size="${m.size}">${m.name} · ${m.size} m²</option>`).join('')}</select></div>
  <a class="estimate-link" href="#estimate"><span>${estimate}</span><b></b>${arrow('down')}</a>
  <div class="diagram">${diagram}
  ${extras.map(([id,text,,x,y],j)=>`<button type="button" class="marker" style="left:${x}%;top:${y}%" data-key="${id}" aria-label="${j+1}. ${t(text)}" title="${t(text)}" aria-pressed="false">${j+1}</button>`).join('')}</div>
  <p>${caption}</p><h2>${add}</h2>
  ${extras.map(([id,text,price],j)=>`<label class="extra"><input type="checkbox" id="${id}" data-price="${price}" data-label="${t(text)}"><span>${j+1}. ${t(text)}</span><b>${money(price)}${j<2?'/m²':''}</b></label>
  ${id==='terr'?`<div id="terrace-size" hidden><label for="sqm">${t('Terrace area|Terrasoppervlakte|Surface de la terrasse')} (m²)</label><input id="sqm" type="number" inputmode="decimal" min="1" max="1000" required step="any" value="12" aria-describedby="terrace-error"></div>`:''}`).join('')}
  <label class="preferences">${notesLabel} (${optional})<textarea id="notes" rows="3" maxlength="400" placeholder="${t('Cladding, flooring, finishes…|Gevelbekleding, vloer, afwerking…|Bardage, revêtement de sol, finitions…')}"></textarea></label>
  </div>
  <div class="summary"><a id="chosen" href="${link(all[0].path)}"><img src="${root+all[0].img}" alt=""><span>${all[0].name} · ${all[0].size} m²</span>${arrow()}</a>
  <div id="formula"></div><div id="breakdown"></div>
  <div class="total" aria-live="polite" id="estimate"><span>${estimate}</span><b id="total"></b></div>
  <p id="terrace-error" role="alert" hidden>${t('Enter a terrace area between 1 and 1,000 m².|Vul een terrasoppervlakte van 1 tot 1.000 m² in.|Saisissez une surface de terrasse entre 1 et 1 000 m².')}</p>
  <p>${disclaimer}</p><label for="place">${place} (${optional})</label><input maxlength="90" type="text" id="place">
  <a class="pill" id="quote">${quote} ${arrow()}</a>
  <p>${t('Opens your email app with your selection.|Opent uw e-mailapp met uw selectie.|Ouvre votre messagerie avec votre sélection.')}</p></div>
  </div></div><script src="${root}calculator.js?v=1" defer></script>`)
 }
 return {preview,generate,intro}
}

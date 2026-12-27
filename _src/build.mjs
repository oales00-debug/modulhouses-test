import {studio} from './studio.mjs'
import {planBlock} from "./plans.mjs"
import {priceRenderer} from "./prices.mjs"
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {homes,plans} from './homes.mjs'
import {categories,posts,custom,saunas} from './content.mjs'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const articles=JSON.parse(fs.readFileSync('_src/articles.json'))
const locales=['en','nl','fr'], base='https://oales00-debug.github.io/modulhouses-test/', urls=[]
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const arrow=(c='up')=>`<svg aria-hidden="true" class="${c}"><use href="#arrow"/></svg>`
const pathHome=i=>'homes/'+homes[i][0].toLowerCase().replace(/[ .]/g,'-')+'/'
const pathSauna=i=>'saunas/'+saunas[i][0]+'/'
const pathBlog=i=>'blog/'+posts[i][0]+'/'
const photo=(i,j=0)=>(i>11?'media/':'')+'m'+i+'-'+j+'.webp'
const spaPic=i=>'media/'+(i?'sauna-'+(i-1):'cube-0')+'.webp'
const prefix=l=>l==='en'?'':l+'/'
const logo=`<svg style="display:none" aria-hidden="true"><symbol id="mark" viewBox="0 0 54 44"><path d="M2 42V18L19 3l17 15v24H2m16 0V18L35 3l17 15v24H36M10 42V22l9-8 9 8v20" stroke-width="2.5"/></symbol><symbol id="arrow" viewBox="0 0 24 24"><path d="M3 12h18m-8-8 8 8-8 8"/></symbol></svg>`
for (const [k,locale] of locales.entries()){
const t=s=>{if(!s.includes('|'))return s;const parts=s.split('|');if(parts.length!==3)throw Error(s);return parts[k]}
const price=priceRenderer(locale,t)
const num=n=>String(n).replace('.',k?',':'.')
const styles=[t('Modern|Modern|Moderne'),'Barnhouse','A-Frame']
const modelLabel=t('Our models|Onze modellen|Nos modèles'),saunaLabel=t('Saunas|Sauna’s|Saunas'),blogLabel='Blog',specs=t('Specifications|Specificaties|Caractéristiques')
const homeLabel=t('Home|Start|Accueil'),all=t('All|Alle|Tous'),back=t('Back to top|Naar boven|Haut de page'),view=t('View model|Bekijk model|Voir le modèle'),area=t('Floor area|Oppervlakte|Surface'),style=t('Style|Stijl|Style'),quote=t('Request a quote|Offerte aanvragen|Demander un devis'),plan=t('Floor plan|Grondplan|Plan'),contact=t('Get in touch|Contact|Contact')
const names=['English','Nederlands','Français']
const navBudget=t('Calculator|Calculator|Simulateur')
const mail=(name,action=quote)=>'mailto:office@modulhouses.space?subject='+encodeURIComponent(action+' – '+name)
function page(route,title,summary,image,body){
 const file=prefix(locale)+route
 const root='../'.repeat(file.split('/').length-1)
 const link=p=>root+prefix(locale)+p||'./'
 const url=base+file
 urls.push(url)
 const nav=[[modelLabel,'#models'],['Studio','studio/'],[navBudget,'calculator/'],[saunaLabel,'saunas/'],[blogLabel,'blog/'],[specs,'#build'],['FAQ','#faq']]
 const langLinks=locales.map((l,i)=>`<a lang="${l}" hreflang="${l}" href="${root+prefix(l)+route||'./'}" ${l===locale?'aria-current="page"':''}>${names[i]}${l===locale?' ✓':''}</a>`).join('')
 const header=`<header><a class="brand" href="${link('')}"><svg aria-hidden="true"><use href="#mark"/></svg>ModulHouses</a>
 <nav id="nav">${nav.map(([label,p])=>`<a ${route.startsWith(p)?'aria-current="page"':''} href="${link(p)}">${label}</a>`).join('')}<a class="mobile" href="#contact">${contact}</a></nav>
 <details class="lang"><summary aria-label="${t('Language|Taal|Langue')} · ${names[k]}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>${locale.toUpperCase()}</summary><div>${langLinks}</div></details>
 <a class="pill" href="#contact">${contact} ${arrow()}</a><button id="menu" aria-label="Menu" aria-controls="nav" aria-expanded="false">☰</button></header>`
 const html=`<!doctype html>
<html lang="${locale}"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — ModulHouses</title>
<meta name="description" content="${esc(summary)}"><link rel="canonical" href="${url}">
${[...locales,'x-default'].map(l=>`<link rel="alternate" hreflang="${l}" href="${base+(l==='x-default'?'':prefix(l))+route}">`).join('\n')}
<meta property="og:title" content="${esc(title)}"><meta property="og:image" content="${base+image}"><meta property="og:url" content="${url}"><meta property="og:description" content="${esc(summary)}">
<link rel="preload" href="${root}fonts/montserrat.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="${root+image}"><link rel="stylesheet" href="${root}style.css?v=5"><link rel="stylesheet" href="${root}studio.css?v=1"><script defer src="${root}app.js?v=6"></script></head>
<body id="top" class="${route?'inner':'front'}">${logo}${header}<main>${body({root,link})}</main>
<footer id="contact"><small>Contact</small><h2>${t('Let’s talk about <em>your project</em>|Vertel ons over <em>uw project</em>|Parlons de <em>votre projet</em>')}</h2>
<a href="mailto:office@modulhouses.space">office@modulhouses.space ↗</a><a href="tel:+32494209743">+32 494 20 97 43</a>
<div>© ModulHouses <a href="https://www.instagram.com/modul_space/">Instagram ↗</a><a href="#top">${back} ↑</a></div></footer></body></html>`
 if(file)fs.mkdirSync(file,{recursive:true})
 fs.writeFileSync(file+'index.html',html.replace(/^ +$/gm,'').trimEnd()+'\n')
}
const pill=(href,label,c='up')=>`<a class="pill" href="${href}">${label} ${arrow(c)}</a>`
const crumbs=(link,section,route,name)=>`<div class="crumb"><a href="${link('')}">${homeLabel}</a> / ${name?`<a href="${link(route)}">${section}</a> / ${name}`:section}</div>`
const pager=n=>`<div class="pager"><button class="circle" aria-label="${t('Previous|Vorige|Précédent')}">${arrow('left')}</button><button class="circle" aria-label="${t('Next|Volgende|Suivant')}">${arrow('right')}</button><b aria-live="polite">01</b><span></span>${String(n).padStart(2,'0')}</div>`
const facts=items=>`<div class="facts">${items.map(([a,b])=>`<div><span>${a}</span>${b}</div>`).join('')}</div>`
const houseFacts=i=>{
 const [,size,s,,cap,terr,dim]=homes[i]
 return facts([[[3,4,5].includes(i)?t('Footprint|Grondvlak|Emprise'):area,num(size)+' m²'],cap?[t('Sleeps|Slaapplaatsen|Couchages'),cap]:terr?[t('Bedrooms|Slaapkamers|Chambres'),1]:dim?[t('Dimensions|Afmetingen|Dimensions'),num(dim)+' m']:[t('Frame|Skelet|Ossature'),t('Timber|Hout|Bois')],cap||terr?[t('Terrace|Terras|Terrasse'),terr?num(terr)+' m²':t('Optional|Optioneel|En option')]:[style,styles[s]]])
}
const acc=items=>items.map(([title,text])=>`<details><summary>${t(title)}</summary><p>${t(text)}</p></details>`).join('')
const faqs=[
['How long does production take?|Hoe lang duurt de productie?|Combien de temps dure la fabrication ?','Production typically takes 6–12 weeks depending on the model, customization and current workload.|De productie duurt meestal 6 tot 12 weken, afhankelijk van het model, het maatwerk en de planning.|La fabrication prend généralement 6 à 12 semaines selon le modèle, les personnalisations et le planning.'],
['Where do you deliver?|Waar leveren jullie?|Où livrez-vous ?','We provide delivery and installation throughout Belgium and neighboring countries. Transport is quoted according to the location and size of the modules.|We leveren en plaatsen in heel België en in de buurlanden. De transportprijs hangt af van de locatie en de afmetingen van de modules.|Nous livrons et installons en Belgique et dans les pays voisins. Le devis de transport dépend du lieu et des dimensions des modules.'],
['Can I customize the floor plan?|Kan ik de indeling aanpassen?|Puis-je modifier le plan ?','Yes. Share the model, the rooms you need and the position of the entrance. We can adapt layouts, finishes and equipment.|Ja. Vermeld het model, welke kamers u nodig hebt en waar u de ingang wilt. We kunnen de indeling, afwerking en uitrusting aanpassen.|Oui. Précisez le modèle, les pièces nécessaires et la position de l’entrée. Nous pouvons adapter le plan, les finitions et les équipements.'],
['Can I live here year-round?|Kan ik er het hele jaar wonen?|Puis-je y vivre toute l’année ?','Our homes are designed for all seasons. Check local planning requirements for your intended use and plot.|Onze woningen zijn ontworpen voor alle seizoenen. Vraag bij de gemeente na welke regels gelden voor uw perceel en het beoogde gebruik.|Nos maisons sont conçues pour toutes les saisons. Vérifiez auprès de votre commune les règles applicables au terrain et à l’usage prévu.']]
const hero=t('Energy-efficient homes with flexible layouts, delivered and installed across Belgium.|Energiezuinige woningen met een flexibele indeling. Levering en plaatsing in heel België.|Des maisons économes en énergie aux plans modulables, livrées et installées partout en Belgique.')
const card=(url,img,name,desc,cut=false)=>`<a href="${url}" class="card ${cut?'cut':''}"><div><img loading="lazy" src="${img}" alt=""></div><h3>${name} ${arrow()}</h3><p>${desc}</p>${price(name)}</a>`
const modelCard=(i,link,root)=>card(link(pathHome(i)),root+photo(i),homes[i][0],styles[homes[i][2]]+' · '+num(homes[i][1])+' m²',i<3)
const saunaCard=(i,link,root)=>card(link(pathSauna(i)),root+spaPic(i),saunas[i][1],t(saunas[i][2]))
const group=(title,html)=>`<section class="group"><h2>${title}</h2><div class="grid">${html}</div></section>`
const picks=[['Poldererf S',38,'studio/hero.webp','studio/poldererf-s/'],...[7,9,11].map(i=>[homes[i][0],homes[i][1],photo(i),pathHome(i)])]
const pairs={5:2,6:2,8:2}
const gallery=(name,images,hasPlan=false,cut=false,paired=0)=>{
 const expand=t('Enlarge|Vergroten|Agrandir'),close=t('Close|Sluiten|Fermer')
 return `<div class="gallery ${images.length===1?"single":""} ${cut?'cut':''}">
 <button class="stage ${paired?'paired':''}" aria-label="${expand}"><img src="${images[0]}" alt="${name}"><span>⤢</span></button>
 ${paired?`<button class="companion" data-index="${paired}" aria-label="${expand} · ${paired+1}"><img src="${images[paired]}" alt=""></button>`:''}
 <dialog aria-label="${name}"><button class="circle close" aria-label="${close}">×</button><img src="${images[0]}" alt="${name}">${images.length>1?pager(images.length):''}</dialog>${images.length>1?'<div class="picture-controls">'+pager(images.length-Number(hasPlan))+'</div>':''}</div>`
}
const collection=studio({t,locale,arrow,pill,crumbs,area,specs,plan,quote,page,gallery,navBudget})
collection.generate()
page('',t('Modular homes in Belgium|Modulaire woningen in België|Maisons modulaires en Belgique'),hero,picks[0][2],({link,root})=>`
<section id="home"><div class="landscape">${picks.map(([name,,image],j)=>`<img ${j?'hidden':''} src="${root+image}" alt="${name}">`).join('')}</div>
<div class="intro"><small><span class="wide-title">${t("Designed for year-round living|Ontworpen voor elk seizoen|Pensées pour toutes les saisons")}</span><span class="narrow-title">${t("Modular homes in Belgium|Modulair bouwen in België|Maisons modulaires en Belgique")}</span></small>
<h1><span class="wide-title">${t("Modular homes in Belgium|Modulaire woningen in België|Maisons modulaires en Belgique")}</span><span class="narrow-title">${t("Live large.<br>Build compact.|Groots wonen.<br>Compact gebouwd.|Vivre en grand.<br>Construire compact.")}</span></h1><p class="narrow-title">${collection.intro}</p>
<div class="home-actions">${pill("#collection",t("Explore Studio|Ontdek Studio|Explorer Studio"),"down")} ${pill("#models",modelLabel,"down")}</div></div>
<div class="controls">${pager(picks.length)}<div id="featured">${picks.map(([name,size,,path],j)=>`<a ${j?'hidden':''} href="${link(path)}">${name} &nbsp; · &nbsp; ${size} m² <span class="circle">${arrow()}</span></a>`).join('')}</div></div></section>
${collection.preview({link,root})}
<div class="manifest"><h2>${t("From studio to family home|Van studio tot gezinswoning|Du studio à la maison familiale")}</h2><p>${hero} ${t("Compare 14 models from 22.4 to 104 m² and explore their interiors, floor plans and finishes.|Vergelijk 14 modellen van 22,4 tot 104 m² en ontdek de interieurs, grondplannen en afwerkingen.|Comparez 14 modèles de 22,4 à 104 m² et découvrez leurs intérieurs, plans et finitions.")}</p></div>
<section id="models" class="block"><div class="heading"><h2>${modelLabel}<sup>14</sup></h2>
<div class="filters"><select aria-label="${style}" id="style"><option value="">${t('All styles|Alle stijlen|Tous les styles')}</option>${styles.map((v,i)=>`<option value="${i}">${v}</option>`).join('')}</select>
<select aria-label="${area}" id="area"><option value="">${t('All sizes|Alle maten|Surfaces')}</option><option value="1">&lt; 35 m²</option><option value="2">35 – 50 m²</option><option value="3">&gt; 50 m²</option></select></div></div>
<div id="list">${homes.map(([name,size,s,,,,,copy],i)=>`<article data-style="${s}" data-area="${size<35?1:size<=50?2:3}"><a class="photo ${i<3?'cut':pairs[i]?'pair':''}" href="${link(pathHome(i))}"><img loading="lazy" src="${root+photo(i)}" alt="${name}">${pairs[i]?`<img loading="lazy" src="${root+photo(i,pairs[i])}" alt="">`:''}</a><div class="model-info"><small>${styles[s]}</small><h3><a href="${link(pathHome(i))}">${name}</a></h3><p>${t(copy)}</p>${houseFacts(i)}<div class="price-action">${price(name)}${pill(link(pathHome(i)),view)}</div></div></article>`).join('')}</div>
<p class="empty" hidden>${t('No matching models.|Geen modellen gevonden.|Aucun modèle trouvé.')} <button id="reset">${t('Reset filters|Filters wissen|Effacer les filtres')}</button></p></section>
<section id="build"><img loading="lazy" src="${root}m11-2.webp" alt="${t('Timber interior|Houten interieur|Intérieur en bois')}"><div><small>${specs}</small><h2>${t('Built for every <em>season</em>|Voor elk <em>seizoen</em>|Au fil des <em>saisons</em>')}</h2>
<p>${t('Our turnkey package includes production, insulation, windows, interior finishing, electrical installation and plumbing preparation.|Onze sleutelklare uitvoering omvat productie, isolatie, ramen, binnenafwerking, elektriciteit en voorbereiding van het sanitair.|Notre formule clé en main comprend la fabrication, l’isolation, les fenêtres, les finitions intérieures, l’installation électrique et la préparation de la plomberie.')}</p>
<dl><dt>${t('Structure|Constructie|Structure')}</dt><dd>${t('Timber frame|Houtskelet|Ossature bois')}</dd><dt>${t('Wall insulation|Muurisolatie|Isolation des murs')}</dt><dd>150 mm</dd><dt>${t('Roof & floor|Dak en vloer|Toit et sol')}</dt><dd>200 mm</dd><dt>${t('Windows|Ramen|Fenêtres')}</dt><dd>${t('Double-glazed PVC|PVC, dubbel glas|PVC, double vitrage')}</dd></dl></div></section>
<div class="promos">${[[t('Garden saunas|Tuinsauna’s|Saunas de jardin'),'saunas/',spaPic(0)], [t('The blog|De blog|Le blog'),'blog/','m9-0.webp']].map(([label,p,img])=>`<a href="${link(p)}"><img loading="lazy" src="${root+img}" alt=""><h2>${label} ${arrow()}</h2></a>`).join('')}</div>
<section id="faq" class="block"><h2>${t('Common <em>questions</em>|Veelgestelde <em>vragen</em>|Questions <em>fréquentes</em>')}</h2><div>${acc(faqs)}</div></section>`)

const albumLabel=t('Gallery|Galerij|Galerie')
const sectionLinks=(multiple,hasPlan)=>`<div class="jump">${multiple?'<a href="#gallery">'+albumLabel+'</a>':''}${hasPlan?'<a href="#floor-plan">'+plan+'</a>':''}<a href="#details">${specs}</a></div>`
const album=(name,images)=>images.length<2?'':`<section class="album" id="gallery"><div class="album-title"><h2>${albumLabel}</h2><small>${name}</small></div>
 <div class="tiles count-${images.length}">${images.map((img,j)=>`<button data-index="${j}" aria-label="${albumLabel} · ${name} · ${j+1}"><img loading="lazy" src="${img}" alt=""><span>⤢</span></button>`).join('')}</div></section>`
const moreModels=t('Similar homes|Vergelijkbare woningen|Maisons similaires')
const outline=t('Layout|Indeling|Agencement')
const projectSteps=['What should I include in my request?|Wat vermeld ik in mijn aanvraag?|Que préciser dans ma demande ?','Send your municipality, photos of the access route, intended use and desired installation date. Ask for an itemised quotation including transport, lifting, installation, foundations, connections and VAT.|Stuur de gemeente, foto’s van de toegangsweg, het beoogde gebruik en de gewenste plaatsingsdatum. Vraag een uitgesplitste offerte met vervoer, kraan, plaatsing, fundering, aansluitingen en btw.|Indiquez la commune, l’usage prévu et la date souhaitée, avec des photos de l’accès. Demandez un devis détaillant transport, levage, installation, fondations, raccordements et TVA.']
const finishes=[
['Structure & insulation|Constructie en isolatie|Structure et isolation','Treated softwood frame. Basalt wool insulation options range from 150 to 250 mm for the walls, roof and floor. Confirm the selected thickness in the quotation.|Behandeld naaldhout. Voor muren, dak en vloer is isolatie met steenwol van 150 tot 250 mm mogelijk. Laat de gekozen dikte op de offerte vermelden.|Ossature en bois résineux traité. Isolation possible en laine de roche de 150 à 250 mm pour les murs, le toit et le sol. Faites préciser les épaisseurs au devis.'],
['Exterior & roof|Gevel en dak|Façade et toiture','Ventilated façade with timber boards, profiled metal sheets or standing-seam panels. A coated metal roof completes the exterior.|Geventileerde gevel met houten planken, metalen profielplaten of felsplaten. Het dak krijgt een metalen bekleding met coating.|Façade ventilée en lames de bois, tôle profilée ou panneaux à joint debout. La couverture est en métal revêtu.'],
['Finishes & fittings|Afwerking en uitrusting|Finitions et équipements','Natural wood lining, laminate flooring and MDF doors with timber frames. The specification includes electrical wiring and plumbing connection points. Confirm appliances and sanitary fixtures separately.|Natuurlijke houten wandbekleding, laminaat en MDF-deuren met houten kozijnen. Bedrading en aansluitpunten voor sanitair zijn voorzien. Vraag welke toestellen en sanitaire voorzieningen inbegrepen zijn.|Lambris en bois naturel, sol stratifié et portes en MDF avec cadres en bois. Le descriptif prévoit le câblage et les attentes de plomberie. Vérifiez séparément les appareils et sanitaires inclus.']]
const detailBlock=(title,desc,details)=>`<section class="split" id="details"><div><small>${specs}</small><h2>${title}</h2><p>${desc}</p></div><div>${acc(details)}</div></section>`
homes.forEach(([name,size,s,count,cap,terr,dim,copy,extra],i)=>{
 const has=plans.includes(i)
 const similar=homes.map((h,n)=>n).filter(n=>n!==i).sort((a,b)=>Math.abs(homes[a][1]-size)-Math.abs(homes[b][1]-size)).slice(0,3)
 page(pathHome(i),name+' · '+num(size)+' m²',t(copy),photo(i),({link,root})=>`
 <div class="model-bar">${crumbs(link,modelLabel,'#models',name)}${sectionLinks(count>1,has)}</div>
 <section class="product">${gallery(name,Array.from({length:count},(_,j)=>root+photo(i,j)),has,i<3,pairs[i])}
 <div class="product-copy"><small>${styles[s]}</small><h1>${name}</h1>${price(name)}<p>${t(copy)}</p>${houseFacts(i)}
 <div class="actions">${pill(mail(name),quote)}${has?`<button id="plan">${plan} ⤢</button>`:`<a href="${mail(name,plan)}">${t('Ask for the plan|Vraag het plan aan|Demander le plan')} ↗</a>`}</div></div></section>
 ${album(name,Array.from({length:count-Number(has)},(_,j)=>root+photo(i,j)))}
 ${has?planBlock(i,root+photo(i,count-1),t,num):""}
 ${detailBlock(outline,t(extra),[...(i<3?[faqs[2],faqs[3]]:finishes),faqs[0],faqs[1],projectSteps])}
 ${group(moreModels,similar.map(n=>modelCard(n,link,root)).join(''))}`)
})
const garden=t('Garden saunas|Tuinsauna’s|Saunas de jardin')
const saunaIntro=t('From the three-metre Quadro to a garden suite in two modules. Explore seven designs and request dimensions tailored to your plot.|Van de drie meter lange Quadro tot een tuinsauna in twee modules. Ontdek zeven ontwerpen en vraag naar de mogelijkheden op maat.|Du Quadro de trois mètres au sauna de jardin en deux modules. Découvrez sept modèles et demandez des dimensions adaptées à votre terrain.')
const saunaFaq=[
['What is thermowood?|Wat is thermohout?|Qu’est-ce que le bois thermotraité ?','Heat treatment gives pine a deeper colour and reduces the amount of moisture it absorbs. The exterior takes on a more pronounced grain.|Door warmtebehandeling krijgt grenen een diepere kleur en neemt het minder vocht op. De houtnerf wordt duidelijker zichtbaar.|Le traitement thermique donne au pin une couleur plus profonde et réduit l’humidité absorbée. Le veinage ressort davantage.'],
['Which heater is supplied?|Welke kachel is voorzien?|Quel poêle est fourni ?','The standard package lists a Novaslav wood-burning stove and chimney components. Sauna stones are ordered separately. Check the exact heater and accessories on your quotation.|De standaarduitvoering vermeldt een Novaslav-houtkachel met schoorsteenonderdelen. Saunastenen bestelt u apart. Controleer het type kachel en de accessoires op uw offerte.|La formule standard prévoit un poêle à bois Novaslav et les éléments du conduit de fumée. Les pierres se commandent séparément. Vérifiez le poêle et les accessoires sur le devis.'],
['What can I add?|Welke extra’s zijn mogelijk?|Quels accessoires choisir ?','Ask about an oak bucket and ladle, a wooden headrest, sauna stones, a thermometer and a sand timer. Accessories can be added before dispatch.|Vraag naar een eiken emmer met lepel, houten hoofdsteun, saunastenen, thermometer en zandloper. Accessoires kunnen vóór verzending toegevoegd worden.|Seau en chêne et louche, appuie-tête en bois, pierres, thermomètre et sablier sont disponibles sur demande avant expédition.']]
const spaDetails=[
['Rectangular models from 5 m|Rechthoekige modellen vanaf 5 m|Modèles rectangulaires à partir de 5 m','The standard rectangular range uses a timber frame, 50 mm mineral wool and thermally modified pine cladding. Alder lines the hot room and benches. Ask which changing, shower and seating areas fit your length.|De standaardmodellen hebben een houtskelet, 50 mm minerale wol en thermisch behandeld grenen. De saunaruimte en banken zijn van elzenhout. Vraag welke kleedruimte, douche en zithoek in uw lengte passen.|La gamme standard associe ossature bois, laine minérale de 50 mm et bardage en pin thermotraité. La cabine chaude et les bancs sont en aulne. Vérifiez les possibilités de vestiaire, de douche et de repos selon la longueur.'],
['Quadro construction|Opbouw van de Quadro|Construction du Quadro','The double wall includes 35 or 43 mm thermally modified pine, a foil-backed vapour barrier and 16 mm alder lining. The benches and duckboards are also alder.|De dubbele wand bestaat uit 35 of 43 mm thermisch behandeld grenen, een dampremmende folie en 16 mm elzenhout. Ook de banken en vloerroosters zijn van elzenhout.|La double paroi associe du pin thermotraité de 35 ou 43 mm, un pare-vapeur avec feuille réfléchissante et un lambris en aulne de 16 mm. Les bancs et caillebotis sont aussi en aulne.']]
page('saunas/',garden,saunaIntro,spaPic(0),({root,link})=>`${crumbs(link,garden)}
<section class="lead spa"><div><small>${saunaLabel} · 01 / 07</small><h1>${garden}</h1><p>${saunaIntro}</p><div class="cube-price"><h3>Cube Retreat</h3>${price(saunas[0][1])}</div>${pill(link(pathSauna(0)),view)}</div><a href="${link(pathSauna(0))}"><img src="${root+spaPic(0)}" alt="Cube Retreat"></a></section>
${group(t('More saunas|Meer sauna’s|Autres saunas'),saunas.slice(1).map((_,i)=>saunaCard(i+1,link,root)).join(''))}
${detailBlock(t('Materials & equipment|Materialen en uitrusting|Matériaux et équipements'),t('The contents of the package depend on the chosen model and length.|De inhoud van het pakket hangt af van het model en de lengte.|La composition dépend du modèle et de la longueur choisis.'),[...spaDetails,...saunaFaq])}`)
saunas.forEach(([,name,size,copy],i)=>{
 const msg=t('Send a sketch of the available space, the direction of the view and a photo of the entrance to your garden. We can discuss custom sizes, door placement and finishes with you.|Stuur een schets met de beschikbare ruimte, de kijkrichting en een foto van de toegang tot uw tuin. We bespreken de afmetingen, de positie van de deur en de afwerking met u.|Envoyez un croquis de la place disponible, l’orientation de la vue et une photo de l’accès au jardin. Nous étudierons les dimensions, l’emplacement de la porte et les finitions avec vous.')
 page(pathSauna(i),name+' · '+garden,t(copy),spaPic(i),({root,link})=>`<div class="model-bar">${crumbs(link,garden,'saunas/',name)}${sectionLinks(!i,false)}</div>
 <section class="product sauna">${gallery(name,i?[root+spaPic(i)]:Array.from({length:6},(_,j)=>root+'media/cube-'+j+'.webp'))}
 <div class="product-copy"><small>${garden} · ${t(size)}</small><h1>${name}</h1>${price(name)}<p>${t(copy)}</p>
 ${facts([[t('Heating|Verwarming|Chauffage'),t('Wood|Hout|Bois')],[t('Size|Maat|Format'),t(size)]])}${pill(mail('Sauna '+name),quote)}</div></section>
 ${i?'':album(name,Array.from({length:6},(_,j)=>root+'media/cube-'+j+'.webp'))}
 ${detailBlock(t('Your garden|Uw tuin|Votre jardin'),msg,[...(i===6?[spaDetails[1]]:[1,2,5].includes(i)?[spaDetails[0]]:[]),...saunaFaq,projectSteps])}
 ${group(saunaLabel,[1,2,3].map(d=>saunaCard((i+d)%7,link,root)).join(''))}`)
})

const content=posts.map((_,i)=>custom[i]?.map(([a,b])=>[a,t(b)])||articles[i][k])
const time=i=>Math.max(1,Math.ceil(content[i].map(x=>x[1]).join(' ').split(/\s+/).length/210))+' '+t('min read|min lezen|min de lecture')
const blogIntro=t('Notes on modular living|Over modulair wonen|Habiter autrement')
const read=t('Read article|Lees artikel|Lire l’article')
const postCard=(i,root,link)=>{
 const [,cat,image,title,desc]=posts[i]
 return `<a class="card post" href="${link(pathBlog(i))}" data-topic="${cat}"><div><img src="${root+image}.webp" alt="" loading="lazy"></div>
 <small>${t(categories[cat])} · ${time(i)}</small><h3>${t(title)}${arrow()}</h3><p>${t(desc)}</p></a>`
}
const order=[1,7,5,4,0,2,6,8,3]
page('blog/',blogIntro+' · Blog',t(posts[1][4]),posts[1][2]+'.webp',({root,link})=>`
${crumbs(link,blogLabel)}
<div class="journal"><h1>${blogIntro}</h1>
<section class="lead editorial"><a href="${link(pathBlog(1))}"><img src="${root+posts[1][2]}.webp" alt="${t(posts[1][3])}"></a>
<div><small>${t('Featured|Uitgelicht|À la une')} · ${time(1)}</small><h2>${t(posts[1][3])}</h2><p>${t(posts[1][4])}</p>${pill(link(pathBlog(1)),read)}</div></section>
<div class="toolbar"><div class="topics">${[all,...categories].map((c,j)=>`<button aria-pressed="${j===0}" data-cat="${j-1}">${t(c)}</button>`).join('')}</div>
<input type="search" aria-label="${t('Search articles|Artikels zoeken|Chercher un article')}" placeholder="${t('Search articles|Artikels zoeken|Chercher un article')}"></div>
<div class="grid entries" aria-live="polite">${order.map(i=>postCard(i,root,link)).join('')}</div>
<p class="empty" hidden>${t('No articles found.|Geen artikels gevonden.|Aucun article trouvé.')} <button id="reset">${t('Show all|Toon alles|Tout afficher')}</button></p></div>`)
posts.forEach(([,cat,image,title,desc,model],i)=>{
 const toc=content[i].filter(([a])=>a==='h')
 const related=order.filter(v=>v!==i).sort((a,b)=>(posts[b][1]===cat)-(posts[a][1]===cat)).slice(0,2)
 let index=0
 const markup=content[i].map(([a,b],n,arr)=>{
  let w=esc(b)
  if(a==='li')return (arr[n-1]?.[0]!=='li'?'<ul>':'')+'<li>'+w+'</li>'+(arr[n+1]?.[0]!=='li'?'</ul>':'')
  if(a==='h')return `<h2 id="part-${++index}">${w}</h2>`
  if(a==='b')return '<p class="strong">'+w+'</p>'
  return '<p>'+w+'</p>'
 }).join('\n')
 page(pathBlog(i),t(title),t(desc),image+'.webp',({root,link})=>`<div class="progress"></div>
 ${crumbs(link,blogLabel,'blog/',t(categories[cat]))}
 <div class="storytop"><small>${t(categories[cat])} · ${time(i)} · ModulHouses</small><h1>${t(title)}</h1><p>${t(desc)}</p></div>
 <img class="cover" src="${root+image}.webp" alt="${t(title)}">
 <div class="reading"><aside><small>${t('In this article|In dit artikel|Sommaire')}</small>${toc.map(([,a],j)=>`<a href="#part-${j+1}">${esc(a)}</a>`).join('')}</aside>
 <div class="text">${markup}<a class="back" href="${link('blog/')}">← ${t('All articles|Alle artikels|Tous les articles')}</a></div></div>
 ${group(t('Explore further|Meer ontdekken|Pour aller plus loin'),modelCard(model,link,root)+related.map(n=>postCard(n,root,link)).join(''))}`)
})
}
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n')
console.log(urls.length+' pages')

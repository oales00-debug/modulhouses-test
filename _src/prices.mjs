// Starting prices in EUR. Null displays a request for a quote in each language.
export const prices={
 'MH-38 Horizon':null,
 'MH-43 Nature':null,
 'MH-22 Greenline':null,
 'Barnhouse 39.15':null,
 'Barnhouse 32.53':null,
 'BarnHouse 40':null,
 'Barnhouse 32':44800,
 'Barnhouse 42':58800,
 'Family 99':128700,
 'Modern 56':78400,
 'A-Frame 27':37800,
 'Family 104':145600,
 'Barn 28':36400,
 'Barn 35':47250,
 'Cube Retreat':10700,
 'Premium Garden 7.5':null,
 'Premium Garden 7':null,
 'Premium Double':null,
 'Solar Roof':null,
 'Modern 6':null,
 'Quadro 3':null
}

export function priceRenderer(locale,t){
 const money=new Intl.NumberFormat({en:'en-IE',nl:'nl-BE',fr:'fr-BE'}[locale],{style:'currency',currency:'EUR',maximumFractionDigits:0,minimumFractionDigits:0})
 const from=t('From|Vanaf|À partir de')
 const tax=t('excl. VAT|excl. btw|hors TVA')
 const request=t('Price on request|Prijs op aanvraag|Prix sur demande')
 return name=>{
  const value=prices[name]
  if(value===null)return `<span class="price request">${request}</span>`
  if(!Number.isSafeInteger(value)||value<=0)throw Error('Missing or invalid price for '+name)
  return `<span class="price" data-eur="${value}"><span>${from}</span> <b>${money.format(value)}</b> <span>${tax}</span></span>`
 }
}

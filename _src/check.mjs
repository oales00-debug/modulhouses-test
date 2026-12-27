import {prices} from './prices.mjs'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const base='https://oales00-debug.github.io/modulhouses-test/'
const pages=[...fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(pages).size,174)
const cache=new Map()
for(const url of pages){
 const body=fs.readFileSync(url.slice(base.length)+'index.html','utf8')
 const lang=url.slice(base.length).match(/^(nl|fr)\//)?.[1]||'en'
 assert(body.includes('<html lang="'+lang+'">'))
 assert.equal(body.match(/<h1>/g).length,1)
 assert(!body.includes('undefined')&&!body.includes('[object Object]')&&!body.includes('|'),url)
 assert.equal(body.match(/<link rel="alternate"/g).length,4)
 assert(body.includes('rel="canonical" href="'+url+'"'))
 cache.set(url,body)
}
// All three languages must agree with the price list on every model and linked card.
function checkPrice(html,name){
 const value=prices[name]
 assert.notEqual(value,undefined,name)
 if(value===null)assert(html.includes('class="price request"'),name)
 else assert(html.includes('data-eur="'+value+'"'),name)
}
for(const prefix of ['', 'nl/', 'fr/']){
 const collection=cache.get(base+prefix+'studio/')
 const studioPages=[...cache.entries()].filter(([url])=>url.startsWith(base+prefix+'studio/')&&url!==base+prefix+'studio/')
 assert.equal(studioPages.length,23)
 assert.equal(collection.match(/class="studio-card"/g).length,23)
 const ids=new Set()
 for(const [url,html] of studioPages){
  const [,id]=html.match(/studio\/plan-(\d+)\.webp/)
  assert(html.includes('studio/'+id+'.webp')&&html.includes('calculator/?model='+id),url)
  assert(collection.includes('studio/'+id+'.webp'))
  assert(cache.get(base+prefix+'calculator/').includes('value="'+id+'" data-photo='))
  ids.add(id)
 }
 assert.equal(ids.size,23)
 const pagesForLanguage=[...cache.entries()].filter(([url])=>url.startsWith(base+prefix+'homes/')||url.startsWith(base+prefix+'saunas/'))
 const found=new Set()
 for(const [url,html] of pagesForLanguage){
  if(url===base+prefix+'saunas/'){
   checkPrice(html.split('class="cube-price"')[1].split('</div>')[0],'Cube Retreat')
   continue
  }
  const name=html.match(/<h1>(.*?)<\/h1>/)[1]
  checkPrice(html.split('class="product-copy"')[1].split('</section>')[0],name)
  found.add(name)
 }
 assert.deepEqual(found,new Set(Object.keys(prices)))
 const items=cache.get(base+prefix).match(/<article .*?<\/article>/gs)
 assert.equal(items.length,14)
 for(const item of items)checkPrice(item,item.match(/<h3><a [^>]+>(.*?)<\/a>/)[1])
}
for(const html of cache.values()){
 for(const card of html.matchAll(/<a href="[^"]+" class="card (?:cut)?">.*?<h3>(.*?) <svg.*?<\/a>/gs))checkPrice(card[0],card[1])
}
let checks=0
for(const [url,html] of cache){
 for(const [,value] of html.matchAll(/(?:src|href)="([^"]*)"/g)){
  const target=new URL(value,url)
  if(!target.href.startsWith(base))continue
  const hash=target.hash
  target.hash='';target.search=''
  const file=target.href.slice(base.length)
  if(cache.has(target.href)){
    if(hash)assert(cache.get(target.href).includes('id="'+hash.slice(1)+'"'),url+' -> '+value)
  }else assert(fs.existsSync(file)&&fs.statSync(file).isFile(),url+' -> '+value)
  checks++
 }
}
console.log(pages.length+' pages, '+checks+' internal references OK')

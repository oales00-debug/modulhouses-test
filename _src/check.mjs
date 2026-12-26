import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const base='https://oales00-debug.github.io/modulhouses-test/'
const pages=[...fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
assert.equal(new Set(pages).size,99)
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

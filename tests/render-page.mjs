/** Render templates under a minimal document harness; no browser claims. */
import fs from 'node:fs';
import path from 'node:path';
const page = process.argv[2] || 'home';
const href = process.argv[3] || '';
const counters = [];
const element = () => ({
  style:{}, hidden:false, innerHTML:'', textContent:'',
  classList:{add(){},remove(){},toggle(){},contains(){return false;}},
  addEventListener(){},setAttribute(){},querySelectorAll(){return []},querySelector(){return element()}
});
const app = element();
const map = new Map([['[data-search-results]',element()],['[data-overlay]',element()],['[data-cart-drawer]',element()],['[data-checkout-flow]',element()],['[data-checkout-sidebar]',element()]]);
globalThis.document = {
  body:{dataset:{page},classList:{toggle(){}}},
  documentElement:{classList:{add(){}}},
  getElementById: id => id==='app'?app:element(),
  querySelector:s=>map.get(s)||null,
  querySelectorAll:s=>s==='[data-cart-count]'?counters:[],
  addEventListener(){},
};
globalThis.localStorage={getItem:()=>null,setItem(){},clear(){}};
globalThis.sessionStorage={getItem:()=>null,removeItem(){},setItem(){}};
globalThis.location={search:href,href:'http://stack.local/'+page+'.html'};
globalThis.window={matchMedia:()=>({matches:true}),addEventListener(){},dispatchEvent(){}};
await import('../js/app.js');
const filename=path.resolve('tests/generated-'+page+'.html');
fs.writeFileSync(filename,'<!doctype html><html><head><link rel="stylesheet" href="../css/styles.css"><link rel="stylesheet" href="../css/v2.css"><link rel="stylesheet" href="../css/v3.css"></head><body>'+app.innerHTML+'</body></html>');
console.log(page,app.innerHTML.length,'chars',app.innerHTML.includes('<main'));

/** Checkout state-machine test with mocked DOM, no network/browser. */
import assert from 'node:assert/strict';
const handlers=new Map();
const store=new Map([['stack-house-demo-cart-v1',JSON.stringify([{id:'double-cheese',qty:1,extras:['cheese']}])]]);
const session=new Map();
const element=()=>({innerHTML:'',textContent:'',style:{},hidden:false,
  classList:{toggle(){},add(){},remove(){},contains(){return false;}},
  addEventListener(){},setAttribute(){},querySelectorAll(){return []},querySelector(){return element()}
});
const els=new Map();for(const selector of ['[data-search-results]','[data-overlay]','[data-cart-drawer]','[data-checkout-flow]','[data-checkout-sidebar]','.site-header'])els.set(selector,element());
globalThis.window={matchMedia:()=>({matches:true}),addEventListener(){},dispatchEvent(){}};
globalThis.localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,String(v))};
globalThis.sessionStorage={getItem:k=>session.get(k)||null,setItem:(k,v)=>session.set(k,v),removeItem:k=>session.delete(k)};
globalThis.location={search:'',href:'http://localhost/checkout.html'};
globalThis.document={body:{dataset:{page:'checkout'},classList:{toggle(){}}},documentElement:{classList:{add(){}}},getElementById:()=>element(),
 querySelector:s=>els.get(s)||null,querySelectorAll:s=>[],addEventListener:(type,handler)=>handlers.set(type,handler)};
globalThis.FormData=class {constructor(el){this.data=el.data;}get(k){return this.data[k]||'';}};
await import('../js/app.js');
const flow=els.get('[data-checkout-flow]');
assert.ok(flow.innerHTML.includes('DELIVERY DETAILS'));
assert.ok(flow.innerHTML.includes('floating-field'));
const submit=handlers.get('submit');
submit({target:{id:'checkout-details',data:{fullname:'Demo User',phone:'0790000000',address:'Example address',notes:''}},preventDefault(){}});
assert.ok(flow.innerHTML.includes('<h2>PAYMENT METHOD</h2>'));
const click=handlers.get('click');
function press(sel){click({target:{closest(){return {matches:s=>s===sel,dataset:{}};}}});}
press('[data-checkout-next]');
assert.ok(flow.innerHTML.includes('REVIEW YOUR STACK'));
assert.ok(flow.innerHTML.includes('13.99'));
press('[data-checkout-back]');
assert.ok(flow.innerHTML.includes('<h2>PAYMENT METHOD</h2>'));
press('[data-checkout-next]');
press('[data-checkout-finish]');
assert.equal(location.href,'success.html');
assert.ok(JSON.parse(localStorage.getItem('stack-house-demo-cart-v1')).length===1,'cart must survive a preview checkout');
assert.equal(sessionStorage.getItem('stack-house-demo-success'),'1');
assert.ok(flow.innerHTML.includes('Online ordering is not yet available.'),'preview notice must be shown before finishing');
console.log('PASS: delivery form -> mock payment -> review -> back -> preview finish keeps cart');

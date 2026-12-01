/** STACK HOUSE shopping-cart domain logic. Client-side demonstration only. */
import {PRODUCTS,EXTRAS,findProduct} from './catalog.js';
const KEY='stack-house-demo-cart-v1';
function safeNum(n,min,max,otherwise){const x=Number(n);return Number.isFinite(x)?Math.min(max,Math.max(min,Math.round(x))):otherwise;}
function sanitize(row){
 if(!row||!findProduct(row.id))return null;
 const validExtras=Array.isArray(row.extras)?[...new Set(row.extras)].filter(x=>EXTRAS.some(e=>e.id===x)):[];
 return {id:row.id,qty:safeNum(row.qty,1,99,1),extras:validExtras};
}
export function getCart(){
 try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.map(sanitize).filter(Boolean):[];}
 catch{return [];}
}
function save(cart){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch{window.dispatchEvent(new CustomEvent('cart:storage-error'));}window.dispatchEvent(new Event('cart:updated'));}
export function itemKey(x){return x.id+'|'+[...x.extras].sort().join(',');}
export function addToCart(id,qty=1,extras=[]){
 if(!findProduct(id))return;
 const cart=getCart(),row=sanitize({id,qty,extras});if(!row)return;
 const existing=cart.find(x=>itemKey(x)===itemKey(row));
 if(existing)existing.qty=Math.min(99,existing.qty+row.qty);else cart.push(row);
 save(cart);
}
export function updateQty(key,delta){const cart=getCart();const row=cart.find(x=>itemKey(x)===key);if(!row)return;
 row.qty+=delta;save(cart.filter(x=>x.qty>0));}
export function removeItem(key){save(getCart().filter(x=>itemKey(x)!==key));}
export function clearCart(){save([]);}
export function cartCount(){return getCart().reduce((sum,row)=>sum+row.qty,0);}
export function itemUnitPrice(row){const p=findProduct(row.id);return (p?.price||0)+row.extras.reduce((s,e)=>s+(EXTRAS.find(x=>x.id===e)?.price||0),0);}
export function totals(mode='delivery'){
 const subtotal=getCart().reduce((s,row)=>s+row.qty*itemUnitPrice(row),0);
 const delivery=mode==='delivery'&&subtotal>0?2.99:0;
 return {subtotal,delivery,total:subtotal+delivery};
}

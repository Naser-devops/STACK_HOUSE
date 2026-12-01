import assert from 'node:assert/strict';
import {test} from 'node:test';
import {validateCheckoutDetails} from '../js/checkout-validation.js';
test('checkout field validation refuses missing / malformed contact details',()=>{
 const r=validateCheckoutDetails({fullname:' ',phone:'bad',address:'short'},'delivery');
 assert.equal(r.valid,false);
 assert.ok(r.errors.fullname&&r.errors.phone&&r.errors.address);
});
test('pickup does not demand an address and trims user input',()=>{
 const r=validateCheckoutDetails({fullname:'  Sam    Baker ',phone:'+962 (79) 123-4567',address:'',notes:''},'pickup');
 assert.equal(r.valid,true);
 assert.equal(r.values.fullname,'Sam Baker');
});
test('delivery requires address and applies length caps',()=>{
 const r=validateCheckoutDetails({fullname:'Sam Baker',phone:'0791234567',address:'Abdali district, Amman',notes:'Hi'},'delivery');
 assert.equal(r.valid,true);
 const z=validateCheckoutDetails({...r.values,notes:'X'.repeat(300)},'delivery');
 assert.equal(z.valid,false);
});

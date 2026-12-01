/** Pure frontend preview validation; no backend, no customer data persistence. */
export function validateCheckoutDetails(raw, mode='delivery') {
  const values={
    fullname:String(raw.fullname??'').trim().replace(/\s+/g,' '),
    phone:String(raw.phone??'').trim(),
    address:String(raw.address??'').trim(),
    notes:String(raw.notes??'').trim()
  };
  const errors={};
  if(values.fullname.length<2)errors.fullname='Enter your full name (at least 2 characters).';
  else if(values.fullname.length>80)errors.fullname='Name is too long.';
  const digits=values.phone.replace(/\D/g,'');
  if(digits.length<7||digits.length>15||!/^[+0-9()\s.-]+$/.test(values.phone))
    errors.phone='Enter a valid phone number (7–15 digits).';
  if(mode==='delivery'&&values.address.length<8)
    errors.address='Enter a delivery address with at least 8 characters.';
  if(values.address.length>150)errors.address='Address is too long.';
  if(values.notes.length>250)errors.notes='Notes must be 250 characters or fewer.';
  return {values,errors,valid:Object.keys(errors).length===0};
}

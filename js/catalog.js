/** STACK HOUSE — frontend-only sample catalog.
 * All displayed product prices, extras, delivery charges and offers are DEMO data.
 * Replace values with approved business data when a backend is introduced.
 */
export const ASSETS = 'assets/images/';
export const VIDEOS = 'assets/videos/';
export const CATEGORIES = [
  ['all','All Items'],['burgers','Burgers'],['combos','Combos'],
  ['sides','Sides'],['drinks','Drinks'],['desserts','Desserts']
];
export const EXTRAS = [
  {id:'cheese',name:'Extra Cheese',price:1.00},
  {id:'bacon',name:'Crispy Bacon',price:1.50},
  {id:'jalapenos',name:'Jalapeños',price:0.50}
];
export const PRODUCTS = [
 {id:'classic-stack',category:'burgers',name:'The Classic Stack',price:9.99,image:'classic-stack.webp',tag:'CLASSIC',description:'A timeless stack of grilled beef, cheddar, crisp lettuce and our signature house sauce.',ingredients:'Grilled beef • cheddar • lettuce • tomatoes • house sauce',featured:true},
 {id:'double-cheese',category:'burgers',name:'Double Cheese',price:12.99,image:'double-cheese.webp',tag:'BESTSELLER',description:'Two juicy grilled beef patties layered with golden melted cheddar and our signature sauce.',ingredients:'Double beef • double cheddar • toasted brioche • house sauce',featured:true},
 {id:'spicy-inferno',category:'burgers',name:'Spicy Inferno',price:13.99,image:'spicy-inferno.webp',tag:'HOT',description:'A bold, fiery stack with smoky beef, melted cheddar and a spicy kick.',ingredients:'Grilled beef • cheddar • chili • spicy sauce',featured:true},
 {id:'truffle-melt',category:'burgers',name:'Truffle Melt',price:15.99,image:'truffle-melt.webp',tag:'SIGNATURE',description:'Rich truffle character, velvety cheese and flame-grilled beef in a glossy brioche bun.',ingredients:'Grilled beef • mushrooms • cheese • truffle sauce',featured:true},
 {id:'bacon-supreme',category:'burgers',name:'Bacon Supreme',price:14.99,image:'bacon-supreme.webp',tag:'POPULAR',description:'Golden cheddar, crispy bacon and grilled beef stacked for maximum satisfaction.',ingredients:'Grilled beef • smoked bacon • cheddar • house sauce',featured:true},
 {id:'stack-combo',category:'combos',name:'Stack Combo',price:16.99,image:'stack-combo.webp',tag:'MEAL DEAL',description:'A complete STACK HOUSE experience with a juicy burger, golden fries and a cold cola.',ingredients:'Burger • fries • cola'},
 {id:'classic-fries',category:'sides',name:'Classic Fries',price:3.99,image:'classic-fries.webp',tag:'SIDE',description:'Crisp, golden fries, seasoned and served fresh.',ingredients:'Potatoes • seasoning'},
 {id:'cola',category:'drinks',name:'Ice-Cold Cola',price:2.99,image:'cola.webp',tag:'REFRESH',description:'A refreshing cola served ice-cold.',ingredients:'Cola • ice'},
 {id:'milkshake',category:'drinks',name:'Chocolate Milkshake',price:5.99,image:'milkshake.webp',tag:'HANDCRAFTED',description:'Indulgent chocolate shake with creamy texture and a dessert-like finish.',ingredients:'Milkshake • chocolate'},
 {id:'lava-cake',category:'desserts',name:'Molten Lava Cake',price:6.99,image:'lava-cake.webp',tag:'DESSERT',description:'Rich warm chocolate cake with a molten center.',ingredients:'Chocolate • cake'}
];
export const findProduct = id => PRODUCTS.find(p => p.id === id);
export const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(Number(value)||0);
export const imagePath = filename => ASSETS + filename;

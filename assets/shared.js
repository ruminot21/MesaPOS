
const DEFAULT_CONFIG = {
  businessName: 'MesaPOS',
  currency: 'CLP',
  locale: 'es-CL',
  serviceRate: 0.10,
  tables: 20,
  adminPassword: '1234'
};
const DEFAULT_PRODUCTS = [
  {id:'p1',name:'Hamburguesa clásica',category:'Comidas',price:6900,icon:'🍔',desc:'Carne, queso, tomate, lechuga y salsa de la casa.',active:true},
  {id:'p2',name:'Pizza personal',category:'Comidas',price:7500,icon:'🍕',desc:'Masa artesanal, salsa de tomate, queso y topping.',active:true},
  {id:'p3',name:'Papas fritas',category:'Acompañamientos',price:3500,icon:'🍟',desc:'Porción crujiente con salsa.',active:true},
  {id:'p4',name:'Ensalada fresca',category:'Comidas',price:5900,icon:'🥗',desc:'Mix de hojas verdes, tomate, palta y aderezo.',active:true},
  {id:'p5',name:'Bebida lata',category:'Bebidas',price:1800,icon:'🥤',desc:'Coca-Cola, Fanta o Sprite.',active:true},
  {id:'p6',name:'Agua mineral',category:'Bebidas',price:1500,icon:'💧',desc:'Con gas o sin gas.',active:true},
  {id:'p7',name:'Jugo natural',category:'Bebidas',price:3200,icon:'🧃',desc:'Frutilla, mango, piña o naranja.',active:true},
  {id:'p8',name:'Café',category:'Bebidas calientes',price:2200,icon:'☕',desc:'Espresso, americano o cortado.',active:true},
  {id:'p9',name:'Torta del día',category:'Postres',price:3900,icon:'🍰',desc:'Sabor disponible del día.',active:true}
];
function getConfig(){ return {...DEFAULT_CONFIG,...JSON.parse(localStorage.getItem('mesapos_config')||'{}')}; }
function saveConfig(c){ localStorage.setItem('mesapos_config',JSON.stringify(c)); dispatchUpdate(); }
function getProducts(){ 
  const v=localStorage.getItem('mesapos_products');
  if(!v){localStorage.setItem('mesapos_products',JSON.stringify(DEFAULT_PRODUCTS));return DEFAULT_PRODUCTS}
  return JSON.parse(v);
}
function saveProducts(p){ localStorage.setItem('mesapos_products',JSON.stringify(p)); dispatchUpdate(); }
function getOrders(){ return JSON.parse(localStorage.getItem('mesapos_orders')||'[]'); }
function saveOrders(o){ localStorage.setItem('mesapos_orders',JSON.stringify(o)); dispatchUpdate(); }
function dispatchUpdate(){ window.dispatchEvent(new Event('mesaposUpdate')); }
function money(n){ const c=getConfig(); return new Intl.NumberFormat(c.locale,{style:'currency',currency:c.currency,maximumFractionDigits:0}).format(Number(n)||0); }
function uid(){ return 'ORD-'+Date.now().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase(); }
function nowText(ts){ return new Date(ts).toLocaleString(getConfig().locale,{dateStyle:'short',timeStyle:'short'}); }
const STATUS_LABELS={pending:'Pendiente',accepted:'Aceptado',preparing:'En preparación',ready:'Listo',delivered:'Entregado',cancelled:'Cancelado',paid:'Pagado'};
function statusBadge(s){ return `<span class="badge ${s}">${STATUS_LABELS[s]||s}</span>`; }
function toast(msg){ const el=document.getElementById('toast'); if(!el)return;el.textContent=msg;el.classList.remove('hidden');clearTimeout(window.__t);window.__t=setTimeout(()=>el.classList.add('hidden'),2600); }
window.addEventListener('storage',()=>window.dispatchEvent(new Event('mesaposUpdate')));


// Sincronización adicional entre paneles.
// El evento storage funciona entre pestañas del mismo dominio.
// El polling sirve como respaldo para navegadores móviles.
let __lastOrdersSnapshot = localStorage.getItem('mesapos_orders') || '[]';
let __lastProductsSnapshot = localStorage.getItem('mesapos_products') || '[]';
let __lastConfigSnapshot = localStorage.getItem('mesapos_config') || '{}';

setInterval(() => {
  const currentOrders = localStorage.getItem('mesapos_orders') || '[]';
  const currentProducts = localStorage.getItem('mesapos_products') || '[]';
  const currentConfig = localStorage.getItem('mesapos_config') || '{}';

  if (
    currentOrders !== __lastOrdersSnapshot ||
    currentProducts !== __lastProductsSnapshot ||
    currentConfig !== __lastConfigSnapshot
  ) {
    __lastOrdersSnapshot = currentOrders;
    __lastProductsSnapshot = currentProducts;
    __lastConfigSnapshot = currentConfig;
    window.dispatchEvent(new Event('mesaposUpdate'));
  }
}, 1200);

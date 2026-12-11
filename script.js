// LETHABONG TRADING — edit the products and WhatsApp number below before launch.
const WHATSAPP_NUMBER = " /const WHATSAPP_NUMBER = "27608239361" Replace with your WhatsApp number, digits only, e.g. 27821234567.
const products = [
  {id:1,name:"Signature Fragrance",category:"Fragrance",price:299,image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80",tag:"Bestseller"},
  {id:2,name:"Everyday Glow Palette",category:"Makeup",price:189,image:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80",tag:"Glow pick"},
  {id:3,name:"Nourishing Hair Care",category:"Hair Care",price:159,image:"https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=700&q=80",tag:"Care"},
  {id:4,name:"Soft Glam Essentials",category:"Makeup",price:220,image:"https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=80",tag:"Popular"},
  {id:5,name:"Elegant Eau de Parfum",category:"Fragrance",price:349,image:"https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80",tag:"New"},
  {id:6,name:"Hair Ritual Set",category:"Hair Care",price:245,image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",tag:"Self care"},
  {id:7,name:"Beauty Brush Set",category:"Makeup",price:129,image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",tag:"Everyday"},
  {id:8,name:"Fresh Signature Scent",category:"Fragrance",price:279,image:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80",tag:"Favourite"}
];
let activeFilter="All", query="", cart=JSON.parse(localStorage.getItem("lethabong-cart")||"[]");
const money=n=>"R"+Number(n).toFixed(2);
const grid=document.getElementById("productGrid");
function renderProducts(){
 let list=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&(`${p.name} ${p.category}`.toLowerCase().includes(query)));
 const sort=document.getElementById("sortSelect").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price); if(sort==="high")list.sort((a,b)=>b.price-a.price);
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="add-button" data-add="${p.id}">Add to bag +</button></div><div class="product-info"><div class="product-category">${p.category}</div><h3 class="product-name">${p.name}</h3><div class="product-price">${money(p.price)}</div></div></article>`).join(""):`<div class="no-results">No products found. Try another search.</div>`;
}
function save(){localStorage.setItem("lethabong-cart",JSON.stringify(cart));renderCart()}
function add(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save();openCart()}
function renderCart(){
 const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
 document.getElementById("cartCount").textContent=count;document.getElementById("drawerCount").textContent=`(${count})`;document.getElementById("cartSubtotal").textContent=money(total);
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>${money(p.price)} each</small><div class="qty"><button data-qty="${p.id}" data-change="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><button class="remove" data-remove="${p.id}">Remove</button></div>`}).join(""):`<div class="empty-cart">Your bag is waiting for something lovely.</div>`;
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(Number(b.dataset.add))});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("cartItems").addEventListener("click",e=>{const q=e.target.closest("[data-qty]"),r=e.target.closest("[data-remove]");if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x!==item);save()}if(r){cart=cart.filter(x=>x.id!==Number(r.dataset.remove));save()}});
document.getElementById("openCart").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{if(!cart.length){alert("Your bag is empty.");return}if(WHATSAPP_NUMBER.includes("X")){alert("Please add your WhatsApp number in script.js before accepting orders.");return}const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.name} x ${x.qty} — ${money(p.price*x.qty)}`});const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);const msg=`Hello Lethabong Trading! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\nPlease confirm availability and delivery details.`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank")});
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchBar").classList.toggle("show");document.getElementById("searchInput").focus()});
document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value.toLowerCase();renderProducts()});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mobileNav").classList.toggle("show"));
document.querySelectorAll(".collection-card").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderProducts();document.getElementById("shop").scrollIntoView()}));
document.getElementById("contactWhatsApp").addEventListener("click",e=>{if(WHATSAPP_NUMBER.includes("X")){e.preventDefault();alert("Please add your WhatsApp number in script.js first.");}else e.currentTarget.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Lethabong Trading, I'd like to enquire about your products.")}`});
document.getElementById("year").textContent=new Date().getFullYear();renderProducts();renderCart();

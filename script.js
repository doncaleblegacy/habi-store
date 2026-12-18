const products=[
{id:1,name:"Stainless Savings Box",price:299,category:"Savings",shape:"",description:"A clean, minimalist savings box concept. Final material, dimensions and product specifications will be confirmed before launch."},
{id:2,name:"Everyday Storage Canister",price:249,category:"Home",shape:"round",description:"A simple storage concept designed for everyday organization. Demo listing — replace with a confirmed product."},
{id:3,name:"Minimal Desk Organizer",price:199,category:"Lifestyle",shape:"flat",description:"A practical desk organization concept with a restrained, modern look. Demo listing — replace with a confirmed product."}
];
let cart=JSON.parse(localStorage.getItem("habiCart")||"[]");
const money=n=>"₱"+Number(n).toLocaleString("en-PH");
function art(shape=""){return `<div class="mock-item ${shape}">HABI</div>`}
function renderProducts(filter=""){const grid=document.getElementById("productGrid");const list=products.filter(p=>p.name.toLowerCase().includes(filter.toLowerCase())||p.category.toLowerCase().includes(filter.toLowerCase()));grid.innerHTML=list.map(p=>`<article class="card"><div class="product-image">${art(p.shape)}</div><div class="card-meta"><h3>${p.name}</h3><span class="price">${money(p.price)}</span></div><div class="sub">${p.category} · Sample listing</div><div class="card-actions"><button onclick="details(${p.id})">View details</button><button class="add" onclick="add(${p.id})">Add to cart</button></div></article>`).join("")||'<p style="color:#85857e">No products match your search.</p>'}
function save(){localStorage.setItem("habiCart",JSON.stringify(cart));renderCart();document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0)}
function add(id){let item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save()}
function change(id,delta){let item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);save()}
function removeItem(id){cart=cart.filter(x=>x.id!==id);save()}
function renderCart(){let box=document.getElementById("cartItems"),bottom=document.getElementById("cartBottom");if(!cart.length){box.innerHTML='<div class="empty">Your cart is empty.<br><small>Explore the collection to add an item.</small></div>';bottom.innerHTML="";return}box.innerHTML=cart.map(x=>{let p=products.find(y=>y.id===x.id);return `<div class="cart-row"><div class="thumb">H</div><div><strong>${p.name}</strong><small>${money(p.price)} each</small><div class="qty"><button onclick="change(${p.id},-1)">−</button><span>${x.qty}</span><button onclick="change(${p.id},1)">+</button></div></div><button class="remove" onclick="removeItem(${p.id})">Remove</button></div>`}).join("");let total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);bottom.innerHTML=`<div class="total"><span>Subtotal</span><span>${money(total)}</span></div><button class="btn primary" style="width:100%" onclick="alert('Checkout will be implemented in Phase 2 after the backend and database are configured.')">Continue to checkout</button>`}
function details(id){let p=products.find(x=>x.id===id);document.getElementById("modalContent").innerHTML=`<div class="modal-art">${art(p.shape)}</div><div><div style="display:flex;justify-content:flex-end"><button class="close" onclick="closeDetails()">×</button></div><div class="eyebrow">${p.category}</div><h2>${p.name}</h2><div class="price">${money(p.price)}</div><p>${p.description}</p><button class="btn primary" onclick="add(${p.id});closeDetails()">Add to cart</button></div>`;document.getElementById("productModal").classList.add("show")}
function closeDetails(){document.getElementById("productModal").classList.remove("show")}
document.getElementById("search").addEventListener("input",e=>renderProducts(e.target.value));
document.getElementById("cartOpen").onclick=()=>document.getElementById("cartOverlay").classList.add("show");
document.getElementById("cartClose").onclick=()=>document.getElementById("cartOverlay").classList.remove("show");
document.getElementById("cartOverlay").addEventListener("click",e=>{if(e.target.id==="cartOverlay")e.currentTarget.classList.remove("show")});
document.getElementById("productModal").addEventListener("click",e=>{if(e.target.id==="productModal")closeDetails()});
renderProducts();save();

// HABI FLOATING ADMIN LOGIN

const adminOverlay = document.getElementById("adminOverlay");
const adminOpen = document.getElementById("adminOpen");
const adminClose = document.getElementById("adminClose");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminMessage = document.getElementById("adminMessage");

function openAdminLogin() {
  adminOverlay.classList.add("show");
  adminOverlay.setAttribute("aria-hidden", "false");
  document.getElementById("adminEmail").focus();
}

function closeAdminLogin() {
  adminOverlay.classList.remove("show");
  adminOverlay.setAttribute("aria-hidden", "true");
  adminLoginForm.reset();
  adminMessage.textContent = "";
}

adminOpen.addEventListener("click", openAdminLogin);
adminClose.addEventListener("click", closeAdminLogin);

adminOverlay.addEventListener("click", function(event) {
  if (event.target === adminOverlay) {
    closeAdminLogin();
  }
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape" && adminOverlay.classList.contains("show")) {
    closeAdminLogin();
  }
});

adminLoginForm.addEventListener("submit", function(event) {
  event.preventDefault();
  adminMessage.textContent =
    "Admin authentication is not connected yet.";
});

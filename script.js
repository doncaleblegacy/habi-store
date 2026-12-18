const products = [
  {
    id:1,
    name:"Stainless Savings Box",
    price:299,
    category:"Savings",
    shape:"",
    description:"A clean, minimalist savings box concept. Final material, dimensions and product specifications will be confirmed before launch."
  },
  {
    id:2,
    name:"Everyday Storage Canister",
    price:249,
    category:"Home",
    shape:"round",
    description:"A simple storage concept designed for everyday organization. Demo listing — replace with a confirmed product."
  },
  {
    id:3,
    name:"Minimal Desk Organizer",
    price:199,
    category:"Lifestyle",
    shape:"flat",
    description:"A practical desk organization concept with a restrained, modern look. Demo listing — replace with a confirmed product."
  }
];

let cart = JSON.parse(localStorage.getItem("habiCart") || "[]");
let selectedQuantity = 1;

const money = n => "₱" + Number(n).toLocaleString("en-PH");

function art(shape=""){
  return `<div class="mock-item ${shape}">HABI</div>`;
}

function renderProducts(filter=""){
  const grid = document.getElementById("productGrid");

  const list = products.filter(p =>
    p.name.toLowerCase().includes(filter.toLowerCase()) ||
    p.category.toLowerCase().includes(filter.toLowerCase())
  );

  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="product-image">${art(p.shape)}</div>

      <div class="card-meta">
        <h3>${p.name}</h3>
        <span class="price">${money(p.price)}</span>
      </div>

      <div class="sub">${p.category} · Sample listing</div>

      <div class="card-actions">
        <button onclick="details(${p.id})">View details</button>
        <button class="add" onclick="add(${p.id})">Add to cart</button>
      </div>
    </article>
  `).join("") || '<p style="color:#85857e">No products match your search.</p>';
}

function save(){
  localStorage.setItem("habiCart", JSON.stringify(cart));
  renderCart();

  document.getElementById("cartCount").textContent =
    cart.reduce((sum,item) => sum + item.qty, 0);
}

function add(id, quantity=1){
  const product = products.find(p => p.id === id);
  if(!product) return;

  const amount = Math.max(1, Math.floor(Number(quantity) || 1));
  const item = cart.find(x => x.id === id);

  if(item){
    item.qty += amount;
  }else{
    cart.push({id, qty:amount});
  }

  save();
}

function change(id, delta){
  const item = cart.find(x => x.id === id);
  if(!item) return;

  item.qty += delta;

  if(item.qty <= 0){
    cart = cart.filter(x => x.id !== id);
  }

  save();
}

function removeItem(id){
  cart = cart.filter(x => x.id !== id);
  save();
}

function renderCart(){
  const box = document.getElementById("cartItems");
  const bottom = document.getElementById("cartBottom");

  if(!cart.length){
    box.innerHTML = `
      <div class="empty">
        Your cart is empty.<br>
        <small>Explore the collection to add an item.</small>
      </div>
    `;
    bottom.innerHTML = "";
    return;
  }

  box.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if(!product) return "";

    return `
      <div class="cart-row">
        <div class="thumb">H</div>

        <div>
          <strong>${product.name}</strong>
          <small>${money(product.price)} each</small>

          <div class="qty">
            <button onclick="change(${product.id},-1)">−</button>
            <span>${item.qty}</span>
            <button onclick="change(${product.id},1)">+</button>
          </div>
        </div>

        <button class="remove" onclick="removeItem(${product.id})">
          Remove
        </button>
      </div>
    `;
  }).join("");

  const total = cart.reduce((sum,item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  bottom.innerHTML = `
    <div class="total">
      <span>Subtotal</span>
      <span>${money(total)}</span>
    </div>

    <button class="btn primary" style="width:100%"
      onclick="openCheckout()">
      Continue to checkout
    </button>
  `;
}

/* CHECKOUT */

const checkoutOverlay = document.getElementById("checkoutOverlay");
const checkoutClose = document.getElementById("checkoutClose");
const checkoutForm = document.getElementById("checkoutForm");
const confirmationOverlay = document.getElementById("confirmationOverlay");
const confirmationClose = document.getElementById("confirmationClose");


function renderCheckout(){
  const itemsBox = document.getElementById("checkoutItems");
  const subtotalBox = document.getElementById("checkoutSubtotal");

  const validItems = cart.filter(item =>
    products.some(product => product.id === item.id)
  );

  itemsBox.innerHTML = validItems.map(item => {
    const product = products.find(p => p.id === item.id);
    const lineTotal = product.price * item.qty;

    return `
      <div class="checkout-total">
        <span>${product.name} × ${item.qty}</span>
        <strong>${money(lineTotal)}</strong>
      </div>
    `;
  }).join("");

  const subtotal = validItems.reduce((sum,item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product.price * item.qty);
  }, 0);

  subtotalBox.textContent = money(subtotal);
}

function openCheckout(){
  if(!cart.length){
    alert("Your cart is empty. Please add a product first.");
    return;
  }

  renderCheckout();

  document.getElementById("cartOverlay").classList.remove("show");

  checkoutOverlay.classList.add("show");
  checkoutOverlay.setAttribute("aria-hidden", "false");

  window.scrollTo({top:0, behavior:"smooth"});
}

function closeCheckout(){
  checkoutOverlay.classList.remove("show");
  checkoutOverlay.setAttribute("aria-hidden", "true");
}

checkoutClose.addEventListener("click", closeCheckout);

checkoutOverlay.addEventListener("click", event => {
  if(event.target === checkoutOverlay){
    closeCheckout();
  }
});


function showOrderConfirmation(){
  const validItems = cart.filter(item =>
    products.some(product => product.id === item.id)
  );

  if(!validItems.length) return;

  const itemsBox = document.getElementById("confirmationItems");

  itemsBox.innerHTML = validItems.map(item => {
    const product = products.find(p => p.id === item.id);

    return `
      <div class="checkout-total">
        <span>${product.name} × ${item.qty}</span>
        <strong>${money(product.price * item.qty)}</strong>
      </div>
    `;
  }).join("");

  const subtotal = validItems.reduce((sum,item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.qty;
  }, 0);

  document.getElementById("confirmationSubtotal").textContent =
    money(subtotal);

  document.getElementById("confirmationReference").textContent =
    "HABI-PREVIEW-" + Date.now().toString().slice(-6);

  closeCheckout();

  confirmationOverlay.classList.add("show");
  confirmationOverlay.setAttribute("aria-hidden", "false");

  window.scrollTo({top:0, behavior:"smooth"});
}

checkoutForm.addEventListener("submit", event => {
  event.preventDefault();

  if(!checkoutForm.reportValidity()) return;

  showOrderConfirmation();
});

function closeConfirmation(){
  confirmationOverlay.classList.remove("show");
  confirmationOverlay.setAttribute("aria-hidden", "true");

  checkoutForm.reset();

  cart = [];
  save();

  window.scrollTo({top:0, behavior:"smooth"});
}

confirmationClose.addEventListener("click", closeConfirmation);

/* PRODUCT DETAILS POPUP */

function details(id){
  const product = products.find(p => p.id === id);
  if(!product) return;

  selectedQuantity = 1;

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-art">
      ${art(product.shape)}
    </div>

    <div class="modal-info">

      <div class="modal-top">
        <span class="eyebrow">${product.category}</span>
        <button class="close" onclick="closeDetails()" aria-label="Close product details">×</button>
      </div>

      <h2>${product.name}</h2>

      <div class="price">${money(product.price)}</div>

      <p>${product.description}</p>

      <div class="availability">
        <span class="availability-dot"></span>
        Availability to be confirmed
      </div>

      <div class="modal-quantity">
        <span>Quantity</span>

        <div class="quantity-control">
          <button type="button" onclick="changeModalQuantity(-1)">−</button>
          <span id="modalQuantity">1</span>
          <button type="button" onclick="changeModalQuantity(1)">+</button>
        </div>
      </div>

      <button class="btn primary modal-add"
        onclick="addFromDetails(${product.id})">
        Add to cart
      </button>

    </div>
  `;

  document.getElementById("productModal").classList.add("show");
}

function changeModalQuantity(delta){
  selectedQuantity = Math.max(1, selectedQuantity + delta);

  const display = document.getElementById("modalQuantity");
  if(display){
    display.textContent = selectedQuantity;
  }
}

function addFromDetails(id){
  add(id, selectedQuantity);
  closeDetails();
}

function closeDetails(){
  document.getElementById("productModal").classList.remove("show");
}

/* SEARCH */

document.getElementById("search").addEventListener("input", event => {
  renderProducts(event.target.value);
});

/* CART DRAWER */

document.getElementById("cartOpen").onclick = () => {
  document.getElementById("cartOverlay").classList.add("show");
};

document.getElementById("cartClose").onclick = () => {
  document.getElementById("cartOverlay").classList.remove("show");
};

document.getElementById("cartOverlay").addEventListener("click", event => {
  if(event.target.id === "cartOverlay"){
    event.currentTarget.classList.remove("show");
  }
});

/* PRODUCT MODAL */

document.getElementById("productModal").addEventListener("click", event => {
  if(event.target.id === "productModal"){
    closeDetails();
  }
});

/* INITIAL RENDER */

renderProducts();
save();

/* FLOATING ADMIN LOGIN */

const adminOverlay = document.getElementById("adminOverlay");
const adminOpen = document.getElementById("adminOpen");
const adminClose = document.getElementById("adminClose");
const adminLoginForm = document.getElementById("adminLoginForm");
const adminMessage = document.getElementById("adminMessage");

function openAdminLogin(){
  adminOverlay.classList.add("show");
  adminOverlay.setAttribute("aria-hidden", "false");
  document.getElementById("adminEmail").focus();
}

function closeAdminLogin(){
  adminOverlay.classList.remove("show");
  adminOverlay.setAttribute("aria-hidden", "true");
  adminLoginForm.reset();
  adminMessage.textContent = "";
}

adminOpen.addEventListener("click", openAdminLogin);
adminClose.addEventListener("click", closeAdminLogin);

adminOverlay.addEventListener("click", event => {
  if(event.target === adminOverlay){
    closeAdminLogin();
  }
});

document.addEventListener("keydown", event => {
  if(event.key === "Escape"){

    if(confirmationOverlay.classList.contains("show")){
      closeConfirmation();
    }

    if(document.getElementById("productModal").classList.contains("show")){
      closeDetails();
    }

    if(document.getElementById("cartOverlay").classList.contains("show")){
      document.getElementById("cartOverlay").classList.remove("show");
    }

    if(checkoutOverlay.classList.contains("show")){
      closeCheckout();
    }

    if(adminOverlay.classList.contains("show")){
      closeAdminLogin();
    }
  }
});


adminLoginForm.addEventListener("submit", event => {
  event.preventDefault();
  adminMessage.textContent =
    "Admin authentication is not connected yet.";
});

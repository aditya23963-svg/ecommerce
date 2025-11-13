// ===========================
// 🛍️ Product Data
// ===========================
const products = [
  { id: 1, name: "Wireless Headphones", price: 1200, img: "wireless.jpg" },
  { id: 2, name: "Smart Watch", price: 2500, img: "smartwatch.jpg" },
  { id: 3, name: "Bluetooth Speaker", price: 1800, img: "blue.webp" },
  { id: 4, name: "Gaming Mouse", price: 950, img: "gaming.jpg" },
  { id: 5, name: "Laptop Stand", price: 1200, img: "laptopstand.webp" },
  { id: 6, name: "Portable Charger", price: 800, img: "portable_Charger.jpg" },
  { id: 7, name: "LED Desk Lamp", price: 1500, img: "LED_Desk_Lamp.webp" },
  { id: 8, name: "Wireless Keyboard", price: 1300, img: "keyboard.jpg" },
  { id: 9, name: "Smartphone Holder", price: 500, img: "laptopstand.webp" },
  { id: 10, name: "USB Hub", price: 600, img: "blue.webp" },
];

// ===========================
// 🛒 Cart Setup
// ===========================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===========================
// 🧩 Display Products (Shop Page)
// ===========================
function displayProducts() {
  const list = document.getElementById("shop-product-list") || document.getElementById("product-list");
  if (!list) return;
  list.innerHTML = "";
  products.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    list.appendChild(div);
  });
}

// ===========================
// 🛒 Add to Cart
// ===========================
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
  displayCart();
}

// ===========================
// 💰 Display Cart Items
// ===========================
function displayCart() {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <p>${item.name} - ₹${item.price}</p>
      <button onclick="removeFromCart(${i})">Remove</button>
    `;
    cartItems.appendChild(div);
  });
  const totalEl = document.getElementById("total");
  if (totalEl) totalEl.textContent = `Total: ₹${total}`;
}

// ===========================
// ❌ Remove Item from Cart
// ===========================
function removeFromCart(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// ===========================
// 🛍️ Checkout
// ===========================
const checkoutBtn = document.getElementById("checkout-btn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    alert("Checkout Successful! 🎉");
    cart = [];
    localStorage.removeItem("cart");
    displayCart();
  });
}

// ===========================
// 🔐 Login Modal
// ===========================
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  const modal = document.getElementById("loginModal");
  const close = document.querySelector(".close");
  loginBtn.onclick = () => (modal.style.display = "block");
  close.onclick = () => (modal.style.display = "none");
  window.onclick = e => { if (e.target == modal) modal.style.display = "none"; };
  document.getElementById("loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const user = document.getElementById("username").value;
    alert(`Welcome ${user}! (Demo Login)`);
    modal.style.display = "none";
  });
}

// ===========================
// 🏠 Home Page Featured Products & Deals
// ===========================
const homeProducts = products.slice(0, 4); // First 4 products as featured
const deals = products.slice(4, 7); // Next 3 products as deals

function displayHomeProducts() {
  const list = document.getElementById("home-product-list");
  if (!list) return;
  homeProducts.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    list.appendChild(div);
  });
}

function displayDeals() {
  const list = document.getElementById("deals-list");
  if (!list) return;
  deals.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    list.appendChild(div);
  });
}

// ===========================
// Run Display Functions
// ===========================
displayProducts();
displayCart();
displayHomeProducts();
displayDeals();

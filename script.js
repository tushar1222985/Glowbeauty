const products = [
  {id:1,name:"Dew Drop Face Serum",category:"Skincare",price:699,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",desc:"A lightweight daily glow serum."},
  {id:2,name:"Rose Petal Cleanser",category:"Skincare",price:449,tag:"GENTLE",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80",desc:"A fresh, soft-feel face wash."},
  {id:3,name:"Everyday Nude Lipstick",category:"Makeup",price:599,tag:"NEW",image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80",desc:"A creamy, comfortable colour."},
  {id:4,name:"Velvet Glow Blush",category:"Makeup",price:549,tag:"LOVED",image:"https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=700&q=80",desc:"A soft wash of natural colour."},
  {id:5,name:"Cloud Soft Moisturiser",category:"Skincare",price:799,tag:"DAILY CARE",image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80",desc:"Comforting hydration for every day."},
  {id:6,name:"Nourish Body Butter",category:"Body Care",price:649,tag:"NOURISH",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",desc:"A rich, silky body-care treat."},
  {id:7,name:"Daily SPF 50 Sunscreen",category:"Skincare",price:499,tag:"EVERYDAY",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",desc:"Lightweight sun care for daily use."},
  {id:8,name:"Silky Hand Cream",category:"Body Care",price:299,tag:"POCKET SIZE",image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80",desc:"A little moisture wherever you go."}
];

let activeFilter = "All";
let cart = [];
const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function renderProducts() {
  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const filtered = products.filter(p =>
    (activeFilter === "All" || p.category === activeFilter) &&
    (p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search))
  );
  grid.innerHTML = filtered.length ? filtered.map(p => `
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span>
        <button class="add-button" data-add="${p.id}">＋ Add to bag</button></div>
      <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3>
        <p>${p.desc}</p><p class="price">₹${p.price.toLocaleString("en-IN")}</p></div>
    </article>`).join("") : '<p>No products found. Try another search.</p>';
}

function renderCart() {
  document.getElementById("cartCount").textContent = cart.reduce((sum,item) => sum + item.qty, 0);
  document.getElementById("cartTotal").textContent = "₹" + cart.reduce((sum,item) => sum + item.price * item.qty, 0).toLocaleString("en-IN");
  const cartItems = document.getElementById("cartItems");
  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your bag is waiting for something lovely.</p>';
    return;
  }
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item"><img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><p>₹${item.price.toLocaleString("en-IN")} × ${item.qty}</p></div>
      <button class="remove-item" data-remove="${item.id}">Remove</button></div>`).join("");
}

function openCart() { cartDrawer.classList.add("open"); overlay.classList.add("open"); }
function closeCart() { cartDrawer.classList.remove("open"); overlay.classList.remove("open"); }

document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === activeFilter));
  renderProducts();
});
document.querySelectorAll(".category-card").forEach(card => card.addEventListener("click", () => {
  activeFilter = card.dataset.filter;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === activeFilter));
  renderProducts();
}));
document.getElementById("searchInput").addEventListener("input", renderProducts);
grid.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(p => p.id === Number(button.dataset.add));
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.qty++; else cart.push({...product,qty:1});
  renderCart();
  button.textContent = "✓ Added";
  setTimeout(() => button.textContent = "＋ Add to bag", 900);
});
document.getElementById("cartItems").addEventListener("click", e => {
  const button = e.target.closest("[data-remove]");
  if (!button) return;
  cart = cart.filter(item => item.id !== Number(button.dataset.remove));
  renderCart();
});
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", () => {
  alert(cart.length ? "Thanks for trying GlowBeauty! This is a demo store, so checkout and payment are not connected." : "Your bag is empty.");
});
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("nav").classList.toggle("show"));
document.querySelectorAll("#nav a").forEach(link => link.addEventListener("click", () => document.getElementById("nav").classList.remove("show")));
document.getElementById("newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("formMessage").textContent = "Thanks for joining the GlowBeauty list!";
  document.getElementById("emailInput").value = "";
});
renderProducts();
renderCart();

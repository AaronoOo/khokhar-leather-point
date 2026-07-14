/* ===== CART SYSTEM ===== */
const CART_KEY = "khokhar_cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  let cart = getCart();
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }

  saveCart(cart);
  alert(product.name + " added to cart!");
}

function removeFromCart(id) {
  let cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
  renderCart();
}

function renderCart() {
  const cart = getCart();
  const tbody = document.getElementById("cart-body");
  const totalEl = document.getElementById("cart-total");

  if (!tbody) return;

  tbody.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const row = document.createElement("tr");
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>$${item.price}</td>
      <td>$${itemTotal}</td>
      <td><button onclick="removeFromCart('${item.id}')">Remove</button></td>
    `;
    tbody.appendChild(row);
  });

  totalEl.textContent = "$" + total;
}

/* ===== SEARCH SYSTEM ===== */
function searchProducts(query) {
  query = query.toLowerCase();
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );

  localStorage.setItem("search_results", JSON.stringify(results));
  window.location.href = "search.html";
}

/* ===== FILTER SYSTEM ===== */
function filterProducts(category) {
  const results = PRODUCTS.filter(p => p.category === category);
  localStorage.setItem("search_results", JSON.stringify(results));
  window.location.href = "search.html";
}

/* ===== MOBILE MENU ===== */
function toggleMenu() {
  document.querySelector("nav").classList.toggle("active");
}

const products = [
  {id:1, name:"Nike Air Max", price:120, img:"https://via.placeholder.com/200", category:"sneakers", gender:"men",link:"https://..."},
  {id:2, name:"Adidas Superstar", price:85, img:"https://via.placeholder.com/200", category:"sneakers", gender:"women",link:"https://..."},
  {id:3, name:"Birkenstock Slippers", price:60, img:"https://via.placeholder.com/200", category:"slippers", gender:"unisex",link:"https://..."},
  {id:4, name:"Reebok Classic", price:95, img:"https://via.placeholder.com/200", category:"plan", gender:"kids",link:"https://..."},
  // …add more shoe entries with correct img & link
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  document.getElementById("cart-count")?.innerText = cart.length;
}
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id) {
  const prod = products.find(p => p.id === id);
  if (prod) {
    cart.push(prod);
    saveCart();
    alert(`${prod.name} added to cart!`);
  }
}

function renderProducts(filterFn = () => true) {
  const container = document.getElementById("product-container");
  if (!container) return;
  container.innerHTML = "";
  products.filter(filterFn).forEach(p => {
    const d = document.createElement("div");
    d.className = "product-card";
    d.innerHTML = `
      <a href="${p.link}" target="_blank"><img src="${p.img}" alt="${p.name}"></a>
      <div class="card-name">${p.name}</div>
      <div class="card-price">$${p.price}</div>
      <button class="add-to-cart">Add to Cart</button>`;
    d.querySelector(".add-to-cart").onclick = () => addToCart(p.id);
    container.appendChild(d);
  });
}

updateCartCount();
renderProducts();

document.getElementById("global-search")?.addEventListener("input", e => {
  const term = e.target.value.toLowerCase();
  renderProducts(p => p.name.toLowerCase().includes(term));
});




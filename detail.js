
// product-detail.js

// Sample product data (normally this would come from backend or passed via localStorage)
const productData = JSON.parse(localStorage.getItem("selectedProduct"));

// DOM Elements
const imgEl = document.getElementById("product-img");
const nameEl = document.getElementById("product-name");
const priceEl = document.getElementById("product-price");
const sizeOptionsEl = document.getElementById("size-options");
const quantityInput = document.getElementById("quantity");
const buyBtn = document.getElementById("buy-it-btn");

// Display product data
if (productData) {
  imgEl.src = productData.image;
  nameEl.textContent = productData.name;
  priceEl.textContent = `Price: $${productData.price}`;

  // Sizes (example sizes)
  const sizes = [6, 7, 8, 9, 10, 11];
  sizes.forEach(size => {
    const btn = document.createElement("button");
    btn.className = "size-btn";
    btn.textContent = size;
    btn.onclick = () => {
      document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
    };
    sizeOptionsEl.appendChild(btn);
  });
}

buyBtn.addEventListener("click", () => {
  const selectedSize = document.querySelector(".size-btn.selected")?.textContent;
  const quantity = parseInt(quantityInput.value);

  if (!selectedSize) {
    alert("Please select a size.");
    return;
  }

  const checkoutData = {
    ...productData,
    size: selectedSize,
    quantity
  };

  localStorage.setItem("checkoutData", JSON.stringify(checkoutData));
  window.location.href = "checkout.html";
});

document.addEventListener("DOMContentLoaded", () => {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));
  if (product) {
    document.getElementById("product-img").src = product.img;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-price").textContent = "Rs. " + product.price;
  }
});

function goToCheckout() {
  const size = document.getElementById("size").value;
  const quantity = document.getElementById("quantity").value;
  const product = JSON.parse(localStorage.getItem("selectedProduct"));

  const checkoutProduct = {
    ...product,
    size,
    quantity
  };

  localStorage.setItem("checkoutProduct", JSON.stringify(checkoutProduct));
  window.location.href = "checkout.html";
}

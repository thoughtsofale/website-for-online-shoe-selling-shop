// product-detail.js
document.addEventListener("DOMContentLoaded", () => {
  const product = JSON.parse(localStorage.getItem("selectedProduct"));

  if (product) {
    document.getElementById("product-img").src = product.img;
    document.getElementById("product-name").textContent = product.name;
    document.getElementById("product-price").textContent = `$${product.price}`;
  }

  document.getElementById("buy-now-btn").addEventListener("click", () => {
    const size = document.getElementById("product-size").value;
    const quantity = document.getElementById("product-quantity").value;

    if (!size) {
      alert("Please select a size.");
      return;
    }

    product.size = size;
    product.quantity = quantity;

    localStorage.setItem("checkoutProduct", JSON.stringify(product));
    window.location.href = "checkout.html";
  });
});

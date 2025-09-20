
// checkout.js

// This script pulls product details from localStorage and displays them on the checkout page.
document.addEventListener("DOMContentLoaded", () => {
  const product = JSON.parse(localStorage.getItem("checkoutProduct"));

  if (product) {
    document.getElementById("checkout-img").src = product.img;
    document.getElementById("checkout-name").textContent = product.name;
    document.getElementById("checkout-price").textContent = `$${product.price}`;
    document.getElementById("checkout-size").textContent = product.size;
    document.getElementById("checkout-quantity").textContent = product.quantity;
  }

  // Optional: You can handle form submission here if needed
  const form = document.getElementById("checkout-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Order placed successfully!");
    // Optionally clear cart or redirect to thank you page
  });
});

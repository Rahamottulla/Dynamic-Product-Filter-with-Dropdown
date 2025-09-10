document.addEventListener("DOMContentLoaded", () => {
  const dropdown = document.getElementById("category");
  const products = document.querySelectorAll("#product-list li");

  dropdown.addEventListener("change", () => {
    const selectedCategory = dropdown.value;

    products.forEach(product => {
      if (selectedCategory === "all" || product.dataset.category === selectedCategory) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });
  });
});

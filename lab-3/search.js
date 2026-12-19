// Drill 2: filter a hardcoded list of 10 product names while the user types (no page reload).

const productNames = [
  "Wooden Multi-Layer Trouser Hanger",
  "Personal Care Essentials Kit",
  "Home Office Desk & Accent Chair",
  "Android Smartphone with Stylus",
  "Makeup Brush & Cosmetics Set",
  "Pet Care Starter Bundle",
  "Toy Airplane & Car Playset",
  "Women's Two-Piece Summer Outfit",
  "Wireless Bluetooth Headphones",
  "Stainless Steel Water Bottle",
];

const searchInput = document.getElementById("search");
const productList = document.getElementById("product-list");
const noResults = document.getElementById("no-results");

function showProducts(names) {
  productList.innerHTML = names.map((name) => `<li>${name}</li>`).join("");
  noResults.hidden = names.length > 0;
}

// "input" fires on every keystroke (and on paste or delete)
searchInput.addEventListener("input", () => {
  const text = searchInput.value.trim().toLowerCase();
  const matches = productNames.filter((name) => name.toLowerCase().includes(text));
  showProducts(matches);
});

showProducts(productNames); // show all 10 at the start

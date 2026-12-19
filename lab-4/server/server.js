const path = require("path");
const express = require("express");

const app = express();
const PORT = 3000;

// A hardcoded array of products (no database needed for this lab)
const products = [
  { id: 1, name: "Wooden Multi-Layer Trouser Hanger", price: 24.99 },
  { id: 2, name: "Personal Care Essentials Kit", price: 32.5 },
  { id: 3, name: "Home Office Desk & Accent Chair", price: 249.0 },
  { id: 4, name: "Android Smartphone with Stylus, 256GB", price: 899.99 },
  { id: 5, name: "Makeup Brush & Cosmetics Set", price: 29.95 },
  { id: 6, name: "Pet Care Starter Bundle", price: 39.99 },
];

// Serve the HTML page from the "frontend" folder (middleware, not a route)
app.use(express.static(path.join(__dirname, "..", "frontend")));

// The one and only route
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  { name: "Wooden Multi-Layer Trouser Hanger", price: 24.99, image: "images/products/box1_image.jpg",
    description: "A sturdy wooden hanger with several layers, so you can hang many pairs of trousers in the space of one. Smooth finish that will not snag your clothes." },
  { name: "Personal Care Essentials Kit", price: 32.5, image: "images/products/box2_image.jpg",
    description: "Everyday personal care items in one kit: the basics you need for a daily routine at home or while travelling." },
  { name: "Home Office Desk & Accent Chair", price: 249.0, image: "images/products/box3_image.jpg",
    description: "A compact work desk paired with a comfortable accent chair. Easy to assemble and a good fit for a small home office." },
  { name: "Android Smartphone with Stylus, 256GB", price: 899.99, image: "images/products/box4_image.jpg",
    description: "A large 6.8-inch display, 256GB of storage, a quad-camera system and a built-in stylus for notes and sketches. All-day battery life with fast USB-C charging. Charging cable included in the box." },
  { name: "Makeup Brush & Cosmetics Set", price: 29.95, image: "images/products/box5_image.jpg",
    description: "A set of soft makeup brushes with a selection of cosmetics, packed together for everyday use or as a gift." },
  { name: "Pet Care Starter Bundle", price: 39.99, image: "images/products/box6_image.jpg",
    description: "Everything a new pet owner needs to get started, for both cats and dogs: feeding, grooming and play basics in one bundle." },
  { name: "Toy Airplane & Car Playset", price: 19.99, image: "images/products/box7_image.jpg",
    description: "A toy airplane and car playset with colored pencils to keep children busy. Made from child-safe materials." },
  { name: "Women's Two-Piece Summer Outfit", price: 44.99, image: "images/products/box8_image.jpg",
    description: "A light, modest two-piece outfit with long sleeves. Soft, breathable fabric that is comfortable in summer weather." }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({}); // clear old products first
  await Product.insertMany(products);
  console.log(`Added ${products.length} products`);
  await mongoose.disconnect();
}
seed();

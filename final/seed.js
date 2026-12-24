require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// [name, price, category, image, stock, description]
const items = [
  ['Wooden Multi-Layer Trouser Hanger', 24.99, 'Home', 'box1', 15, 'Space-saving wooden hanger that holds several pairs of trousers.'],
  ['Personal Care Essentials Kit', 32.5, 'Beauty', 'box2', 12, 'Everyday grooming and hygiene items in one kit.'],
  ['Home Office Desk & Accent Chair', 249, 'Home', 'box3', 3, 'A compact desk with a comfortable accent chair.'],
  ['Android Smartphone with Stylus, 256GB', 899.99, 'Electronics', 'box4', 8, 'A 6.8-inch display, quad camera and built-in stylus.'],
  ['Makeup Brush & Cosmetics Set', 29.95, 'Beauty', 'box5', 0, 'Brushes and cosmetics for a complete everyday look.'],
  ['Pet Care Starter Bundle', 39.99, 'Toys & Pets', 'box6', 20, 'Basics for a new cat or dog.'],
  ['Toy Airplane & Car Playset', 19.99, 'Toys & Pets', 'box7', 2, 'A toy airplane, car and colored pencils.'],
  ["Women's Two-Piece Summer Outfit", 44.99, 'Fashion', 'box8', 10, 'A light long-sleeve two-piece outfit.'],
  ['Wireless Over-Ear Headphones', 59.99, 'Electronics', 'box9', 6, 'Cushioned wireless headphones with long battery life.'],
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(items.map(([name, price, category, image, stock, description]) =>
    ({ name, price, category, stock, description, image: `/images/${image}_image.jpg` })));
  console.log(`Seeded ${items.length} products`);
  await mongoose.disconnect();
}

seed().catch((err) => { console.error('Seeding failed:', err.message); process.exit(1); });

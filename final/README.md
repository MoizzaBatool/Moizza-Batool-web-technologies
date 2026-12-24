# Lab Final: E-commerce Site with Express and MongoDB

**Name:** Moizza Batool Khan
**Reg. No.:** FA24-BCS-056

**Personal numbers:** N = 56, P = 9 (seeded products), S = 4 (per page), L = 4 (low stock below this)

## How to run
1. Copy `.env.example` to `.env` and set `MONGO_URI`, `ADMIN_PASSWORD`, `SESSION_SECRET` (`PORT` is optional, default 3000).
2. `npm install`
3. `npm run seed`
4. `npm start`, then open http://localhost:3000

## Routes
- `GET /` home page with search, category, sort and pagination
- `GET /products/:id` product details
- `GET /admin/login` login form
- `POST /admin/login` check password and log in
- `POST /admin/logout` end the session
- `GET /admin/products` product table
- `GET /admin/products/new` new product form
- `POST /admin/products` create a product
- `GET /admin/products/:id/edit` edit form
- `POST /admin/products/:id` update a product
- `POST /admin/products/:id/delete` delete a product

## Files changed from the Assignment 2 baseline
- Moved to `public/`: `style.css`, `css/`, `images/`
- Added: `public/images/box9_image.jpg` (cropped from the hero image)
- `index.html` became `views/index.ejs`; `product.html` became `views/product.ejs`
- Added: `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/message.ejs`, `views/admin/login.ejs`, `views/admin/list.ejs`, `views/admin/form.ejs`
- Added: `app.js`, `config.js`, `seed.js`, `middleware.js`, `models/Product.js`, `routes/shop.js`, `routes/admin.js`
- Added: `package.json`, `package-lock.json`, `.env.example`, `.gitignore`; updated `README.md`

## AI tools used
Claude

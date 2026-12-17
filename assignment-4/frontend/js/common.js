// Shared by every page: header, cart storage
const getCart = () => JSON.parse(localStorage.getItem('cart')) || [];

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCount();
}

function updateCount() {
  document.querySelector('#cart-count').textContent =
    getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function addToCart(product, quantity = 1) {
  const cart = getCart();
  const found = cart.find((item) => item.id === product._id);
  if (found) found.quantity += quantity;
  else cart.push({ id: product._id, name: product.name, price: product.price, image: product.image, quantity });
  saveCart(cart);
}

// same header and footer on every page
document.querySelector('#header').outerHTML = `<header>
      <!-- Top bar: logo, search, cart (flexbox, wraps on phone) -->
      <div class="navbar amazon-nav">
        <div class="container-fluid top-bar">
          <a class="navbar-brand order-1" href="index.html">
            <img src="images/amazon_logo.png" alt="Amazon" class="nav-logo" />
          </a>

          <div class="nav-account order-2 order-md-3 ms-auto ms-md-0">
            <span id="account"></span>
          </div>

          <a
            class="nav-cart order-2 order-md-3"
            href="cart.html"
            aria-label="Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              fill="currentColor"
              viewBox="0 0 16 16"
              aria-hidden="true"
            >
              <path
                d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4"
              />
            </svg>
            <span>Cart</span>
            <span id="cart-count" class="cart-count" aria-live="polite">0</span>
          </a>

          <form class="search-form order-3 order-md-2" role="search">
            <input
              type="search"
              class="search-input"
              placeholder="Search Amazon"
              aria-label="Search Amazon"
            />
            <button type="button" class="search-btn" aria-label="Search">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"
                />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <!-- Menu bar: hamburger below 768px, inline links from 768px up -->
      <nav class="navbar navbar-expand-md sub-nav" data-bs-theme="dark">
        <div class="container-fluid">
          <!-- Menu toggle -->
          <input type="checkbox" id="menu-toggle" class="menu-toggle" />

          <label
            for="menu-toggle"
            class="navbar-toggler"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </label>

          <div class="menu-content" id="mainMenu">
            <ul class="navbar-nav">
              <li class="nav-item">
                <a class="nav-link" href="#">Today's Deals</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Customer Service</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Registry</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Gift Cards</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Sell</a>
              </li>
            </ul>

            <a class="deals-link ms-lg-auto" href="#">
              Shop deals in Electronics
            </a>
          </div>
        </div>
      </nav>
    </header>`;
document.querySelector('#footer').outerHTML = `<footer>
      <a class="foot-top" href="#top">Back to top</a>

      <div class="foot-links">
        <div class="container">
          <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
            <div class="col">
              <h2 class="h6">Get to Know Us</h2>
              <ul class="list-unstyled">
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">About Amazon</a></li>
                <li><a href="#">Investor Relations</a></li>
              </ul>
            </div>
            <div class="col">
              <h2 class="h6">Make Money with Us</h2>
              <ul class="list-unstyled">
                <li><a href="#">Sell on Amazon</a></li>
                <li><a href="#">Become an Affiliate</a></li>
                <li><a href="#">Advertise Your Products</a></li>
              </ul>
            </div>
            <div class="col">
              <h2 class="h6">Amazon Payment Products</h2>
              <ul class="list-unstyled">
                <li><a href="#">Business Card</a></li>
                <li><a href="#">Shop with Points</a></li>
                <li><a href="#">Reload Your Balance</a></li>
              </ul>
            </div>
            <div class="col">
              <h2 class="h6">Let Us Help You</h2>
              <ul class="list-unstyled">
                <li><a href="#">Your Account</a></li>
                <li><a href="#">Your Orders</a></li>
                <li><a href="#">Returns &amp; Replacements</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="foot-logo">
        <img src="images/amazon_logo.png" alt="Amazon" class="nav-logo" />
      </div>

      <div class="foot-legal">
        <a href="#">Conditions of Use</a>
        <a href="#">Privacy Notice</a>
        <a href="#">Your Ads Privacy Choices</a>
        <p>&copy; 1996-2026, Amazon.com, Inc. or its affiliates</p>
      </div>
    </footer>`;
updateCount();

// show Login or Logout
async function showAccount() {
  const res = await fetch('/api/auth/me');
  const { data } = await res.json();
  const box = document.querySelector('#account');
  box.innerHTML = data.loggedIn
    ? '<a class="nav-auth" href="#" id="logout">Logout</a>'
    : '<a class="nav-auth" href="login.html">Login</a>';
  document.querySelector('#logout')?.addEventListener('click', async (e) => {
    e.preventDefault();
    await fetch('/api/auth/logout', { method: 'POST' });
    location.reload();
  });
}
showAccount();

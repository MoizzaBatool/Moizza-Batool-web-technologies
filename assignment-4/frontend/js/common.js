// Shared by every page: header, footer, cart storage
const getCart = () => JSON.parse(localStorage.getItem('cart')) || [];

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCount();
}

function updateCount() {
  const count = document.querySelector('#cart-count');
  if (count) {
    count.textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
  }
}

function addToCart(product, quantity = 1) {
  const cart = getCart();
  const found = cart.find((item) => item.id === product._id);
  if (found) found.quantity += quantity;
  else cart.push({ id: product._id, name: product.name, price: product.price, image: product.image, quantity });
  saveCart(cart);
}

// show Login or Logout (both links are written in partials/header.html)
async function showAccount() {
  const res = await fetch('/api/auth/me');
  const { data } = await res.json();
  document.querySelector(data.loggedIn ? '#logout' : '#login-link').hidden = false;
  document.querySelector('#logout').addEventListener('click', async (e) => {
    e.preventDefault();
    await fetch('/api/auth/logout', { method: 'POST' });
    location.reload();
  });
}

// same header and footer on every page, loaded from the partials folder
async function loadPart(selector, file) {
  const res = await fetch(file);
  if (!res.ok) throw new Error(`Could not load ${file}`);
  document.querySelector(selector).outerHTML = await res.text();
}

async function loadLayout() {
  try {
    await Promise.all([
      loadPart('#header', 'partials/header.html'),
      loadPart('#footer', 'partials/footer.html')
    ]);
    updateCount(); // only after the header exists
    showAccount(); // #account is inside the header
  } catch (error) {
    console.error(error.message);
  }
}

loadLayout();

const list = document.querySelector('#cart-list');
const form = document.querySelector('#checkout-form');
const message = document.querySelector('#message');

function renderCart() {
  const cart = getCart();
  list.innerHTML = cart.length === 0 ? '<li>Your cart is empty.</li>' : cart.map((item) => `
    <li class="cart-item">
      <img src="${item.image}" class="cart-item-img" alt="${item.name}">
      <div class="cart-item-info">
        <p>${item.name} ($${item.price.toFixed(2)})</p>
        <input type="number" min="1" value="${item.quantity}" data-id="${item.id}" aria-label="Quantity">
        <button class="btn btn-link remove-btn" data-remove="${item.id}">Remove</button>
      </div>
    </li>`).join('');
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  document.querySelector('#total').textContent = `$${total.toFixed(2)}`;
}

list.addEventListener('change', (e) => {
  const quantity = Math.max(parseInt(e.target.value) || 1, 1);
  saveCart(getCart().map((i) => (i.id === e.target.dataset.id ? { ...i, quantity } : i)));
  renderCart();
});

list.addEventListener('click', (e) => {
  if (!e.target.dataset.remove) return;
  saveCart(getCart().filter((i) => i.id !== e.target.dataset.remove));
  renderCart();
});

// Regular expressions for validation
const rules = {
  name: [/^[A-Za-z ]{3,}$/, 'Enter your name (letters only, 3 or more).'],
  email: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email.'],
  phone: [/^03\d{9}$/, 'Phone must be 11 digits starting with 03.'],
  address: [/^.{10,}$/, 'Address must be at least 10 characters.']
};

form.addEventListener('submit', async (e) => {
  e.preventDefault(); // stop page reload
  message.className = 'text-danger';
  const customer = Object.fromEntries(new FormData(form));
  const bad = Object.keys(rules).find((field) => !rules[field][0].test(customer[field].trim()));
  if (bad) return (message.textContent = rules[bad][1]);
  if (getCart().length === 0) return (message.textContent = 'Your cart is empty.');
  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: getCart(), customer })
  });
  const body = await res.json();
  if (res.status === 401) return (location.href = 'login.html');
  if (!res.ok) return (message.textContent = body.error);
  saveCart([]);
  form.reset();
  renderCart();
  message.className = 'text-success';
  message.textContent = 'Order placed!';
});

renderCart();

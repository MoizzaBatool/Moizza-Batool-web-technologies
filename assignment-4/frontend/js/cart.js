const list = document.querySelector('#cart-list');
const form = document.querySelector('#checkout-form');
const message = document.querySelector('#message');

// copy one row from the <template> in cart.html and fill in the item
function createCartRow(item) {
  const row = document.querySelector('#cart-item-template').content.cloneNode(true);
  const img = row.querySelector('[data-field="image"]');
  img.src = item.image;
  img.alt = item.name;
  row.querySelector('[data-field="label"]').textContent = `${item.name} ($${item.price.toFixed(2)})`;
  const qty = row.querySelector('input');
  qty.value = item.quantity;
  qty.dataset.id = item.id;
  row.querySelector('button').dataset.remove = item.id;
  return row;
}

function renderCart() {
  const cart = getCart();
  if (cart.length === 0) {
    list.replaceChildren(document.querySelector('#cart-empty-template').content.cloneNode(true));
  } else {
    list.replaceChildren(...cart.map(createCartRow));
  }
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

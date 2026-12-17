// Used by login.html and register.html
const form = document.querySelector('#auth-form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const res = await fetch(`/api/auth/${form.dataset.type}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(new FormData(form)))
  });
  const body = await res.json();
  if (!res.ok) return (document.querySelector('#message').textContent = body.error);
  location.href = 'index.html';
});

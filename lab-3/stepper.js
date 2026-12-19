// Drill 1: + and - buttons that change a number. It never goes below 1.

const decreaseButton = document.getElementById("decrease");
const increaseButton = document.getElementById("increase");
const quantityDisplay = document.getElementById("quantity");

let quantity = 1;

function updateDisplay() {
  quantityDisplay.textContent = quantity;
  decreaseButton.disabled = quantity === 1; // grey out "-" at the minimum
}

increaseButton.addEventListener("click", () => {
  quantity++;
  updateDisplay();
});

decreaseButton.addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    updateDisplay();
  }
});

updateDisplay();

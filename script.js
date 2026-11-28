// ===== Explore button =====
// Find the "Explore Our Bakery" button on the page
const exploreButton = document.getElementById("explore-btn");

// When the button is clicked, jump to the About section
exploreButton.addEventListener("click", function () {
  document.getElementById("about").scrollIntoView();
});

// ===== Order form =====
const orderForm = document.getElementById("order-form");
const nameInput = document.getElementById("customer-name");
const productSelect = document.getElementById("product");
const quantityInput = document.getElementById("quantity");
const totalPriceText = document.getElementById("total-price");
const nameError = document.getElementById("name-error");
const quantityError = document.getElementById("quantity-error");
const orderSummary = document.getElementById("order-summary");

// Get the price of the currently selected product
function getSelectedPrice() {
  const selectedOption = productSelect.options[productSelect.selectedIndex];
  return Number(selectedOption.dataset.price);
}

// Get the quantity as a number (0 if empty or not a number)
function getQuantity() {
  const quantity = Number(quantityInput.value);
  return Number.isNaN(quantity) ? 0 : quantity;
}

// Check that the quantity is a whole number of at least 1
function isValidQuantity(quantity) {
  return Number.isInteger(quantity) && quantity >= 1;
}

// Calculate the total and show it on the page
function updateTotal() {
  const quantity = getQuantity();
  const total = isValidQuantity(quantity) ? getSelectedPrice() * quantity : 0;
  totalPriceText.textContent = "₹" + total;
  return total;
}

// Show or clear an error message under a field
function showError(input, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    input.classList.add("invalid");
  } else {
    input.classList.remove("invalid");
  }
}

// Recalculate whenever the product or quantity changes
productSelect.addEventListener("change", updateTotal);
quantityInput.addEventListener("input", updateTotal);

// Clear the name error as soon as the user starts typing
nameInput.addEventListener("input", function () {
  showError(nameInput, nameError, "");
});

// Clear the quantity error once the quantity becomes valid again
quantityInput.addEventListener("input", function () {
  if (isValidQuantity(getQuantity())) {
    showError(quantityInput, quantityError, "");
  }
});

// Handle the "Place Order" button
orderForm.addEventListener("submit", function (event) {
  // Stop the page from reloading
  event.preventDefault();

  const name = nameInput.value.trim();
  const quantity = getQuantity();
  let isValid = true;

  // Validate the name
  if (name === "") {
    showError(nameInput, nameError, "Please enter your name.");
    isValid = false;
  } else {
    showError(nameInput, nameError, "");
  }

  // Validate the quantity
  if (!isValidQuantity(quantity)) {
    showError(quantityInput, quantityError, "Please enter a quantity of at least 1.");
    isValid = false;
  } else {
    showError(quantityInput, quantityError, "");
  }

  if (!isValid) {
    orderSummary.hidden = true;
    return;
  }

  // Fill in and show the order summary
  const total = updateTotal();
  document.getElementById("summary-name").textContent = name;
  document.getElementById("summary-product").textContent = productSelect.value;
  document.getElementById("summary-quantity").textContent = quantity;
  document.getElementById("summary-total").textContent = "₹" + total;

  orderSummary.hidden = false;
  orderSummary.scrollIntoView({ block: "nearest" });
});

// ===== Contact form (demo only: nothing is sent anywhere) =====
const contactForm = document.getElementById("contact-form");
const contactName = document.getElementById("contact-name");
const contactEmail = document.getElementById("contact-email");
const contactMessage = document.getElementById("contact-message");
const contactNameError = document.getElementById("contact-name-error");
const contactEmailError = document.getElementById("contact-email-error");
const contactMessageError = document.getElementById("contact-message-error");
const contactConfirmation = document.getElementById("contact-confirmation");

// Simple email check: something@something.something with no spaces
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Clear a field's error as soon as the user edits it
contactName.addEventListener("input", function () {
  showError(contactName, contactNameError, "");
});
contactEmail.addEventListener("input", function () {
  showError(contactEmail, contactEmailError, "");
});
contactMessage.addEventListener("input", function () {
  showError(contactMessage, contactMessageError, "");
});

contactForm.addEventListener("submit", function (event) {
  // Stop the page from reloading
  event.preventDefault();

  const name = contactName.value.trim();
  const email = contactEmail.value.trim();
  const message = contactMessage.value.trim();
  let isValid = true;

  if (name === "") {
    showError(contactName, contactNameError, "Please enter your name.");
    isValid = false;
  } else {
    showError(contactName, contactNameError, "");
  }

  if (email === "") {
    showError(contactEmail, contactEmailError, "Please enter your email.");
    isValid = false;
  } else if (!isValidEmail(email)) {
    showError(contactEmail, contactEmailError, "Please enter a valid email, like you@example.com.");
    isValid = false;
  } else {
    showError(contactEmail, contactEmailError, "");
  }

  if (message === "") {
    showError(contactMessage, contactMessageError, "Please write a message.");
    isValid = false;
  } else {
    showError(contactMessage, contactMessageError, "");
  }

  if (!isValid) {
    contactConfirmation.hidden = true;
    return;
  }

  // Show the friendly confirmation and clear the form
  document.getElementById("contact-confirm-name").textContent = name;
  contactConfirmation.hidden = false;
  contactForm.reset();
  contactConfirmation.scrollIntoView({ block: "nearest" });
});

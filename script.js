// ===== ELEMENTOS DEL DOM =====
const cardNumberDisplay = document.getElementById('card-number-display');
const cardNameDisplay = document.getElementById('card-name-display');
const cardExpiryDisplay = document.getElementById('card-expiry-display');
const cardCvcDisplay = document.getElementById('card-cvc-display');

const inputName = document.getElementById('cardholder-name');
const inputNumber = document.getElementById('card-number');
const inputMonth = document.getElementById('exp-month');
const inputYear = document.getElementById('exp-year');
const inputCvc = document.getElementById('cvc');

const form = document.getElementById('card-form');
const completedState = document.getElementById('completed-state');
const continueBtn = document.getElementById('continue-btn');

// ===== ACTUALIZACIÓN EN TIEMPO REAL =====

// Nombre
inputName.addEventListener('input', () => {
  cardNameDisplay.textContent = inputName.value || 'Jane Appleseed';
});

// Número de tarjeta
inputNumber.addEventListener('input', () => {
  // Solo permite números
  let value = inputNumber.value.replace(/\D/g, '');

  // Agrega espacios cada 4 dígitos
  value = value.match(/.{1,4}/g)?.join(' ') || '';
  inputNumber.value = value;

  // Muestra en la tarjeta (rellena con 0000 si faltan grupos)
  const parts = value.split(' ');
  while (parts.length < 4) parts.push('0000');
  cardNumberDisplay.textContent = parts.slice(0, 4).map(p => p.padEnd(4, '0')).join(' ');
});

// Mes de expiración
inputMonth.addEventListener('input', () => {
  inputMonth.value = inputMonth.value.replace(/\D/g, '');
  updateExpiry();
});

// Año de expiración
inputYear.addEventListener('input', () => {
  inputYear.value = inputYear.value.replace(/\D/g, '');
  updateExpiry();
});

function updateExpiry() {
  const month = inputMonth.value || '00';
  const year = inputYear.value || '00';
  cardExpiryDisplay.textContent = `${month.padStart(2, '0')}/${year.padStart(2, '0')}`;
}

// CVC
inputCvc.addEventListener('input', () => {
  inputCvc.value = inputCvc.value.replace(/\D/g, '');
  cardCvcDisplay.textContent = inputCvc.value || '000';
});

// ===== VALIDACIÓN =====

function showError(inputEl, errorId, message) {
  inputEl.classList.add('error');
  document.getElementById(errorId).textContent = message;
}

function clearError(inputEl, errorId) {
  inputEl.classList.remove('error');
  document.getElementById(errorId).textContent = '';
}

function validateForm() {
  let isValid = true;

  // Validar nombre
  if (!inputName.value.trim()) {
    showError(inputName, 'error-name', "Can't be blank");
    isValid = false;
  } else {
    clearError(inputName, 'error-name');
  }

  // Validar número
  const cleanNumber = inputNumber.value.replace(/\s/g, '');
  if (!cleanNumber) {
    showError(inputNumber, 'error-number', "Can't be blank");
    isValid = false;
  } else if (cleanNumber.length < 16 || isNaN(cleanNumber)) {
    showError(inputNumber, 'error-number', 'Wrong format, numbers only');
    isValid = false;
  } else {
    clearError(inputNumber, 'error-number');
  }

  // Validar mes y año
  if (!inputMonth.value || !inputYear.value) {
    showError(inputMonth, 'error-exp', "Can't be blank");
    isValid = false;
  } else if (inputMonth.value < 1 || inputMonth.value > 12) {
    showError(inputMonth, 'error-exp', 'Invalid month');
    isValid = false;
  } else {
    clearError(inputMonth, 'error-exp');
  }

  // Validar CVC
  if (!inputCvc.value) {
    showError(inputCvc, 'error-cvc', "Can't be blank");
    isValid = false;
  } else if (inputCvc.value.length < 3) {
    showError(inputCvc, 'error-cvc', 'Must be 3 digits');
    isValid = false;
  } else {
    clearError(inputCvc, 'error-cvc');
  }

  return isValid;
}

// ===== SUBMIT DEL FORMULARIO =====

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (validateForm()) {
    // Ocultar formulario y mostrar pantalla de éxito
    form.hidden = true;
    completedState.hidden = false;
  }
});

// ===== BOTÓN CONTINUE =====

continueBtn.addEventListener('click', () => {
  // Resetear formulario
  form.reset();
  cardNumberDisplay.textContent = '0000 0000 0000 0000';
  cardNameDisplay.textContent = 'Jane Appleseed';
  cardExpiryDisplay.textContent = '00/00';
  cardCvcDisplay.textContent = '000';

  // Volver al formulario
  completedState.hidden = true;
  form.hidden = false;
});
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const consent = document.getElementById('consent');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const consentError = document.getElementById('consentError');

  function setError(el, msg, field) {
    if (el) el.textContent = msg || '';
    if (field) {
      if (msg) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }
  }

  function validateName() {
    const v = nameInput.value.trim();
    if (!v) {
      setError(nameError, 'Name is required.', nameInput);
      return false;
    }
    setError(nameError, '', nameInput);
    return true;
  }

  function validateEmail() {
    const v = emailInput.value.trim();
    if (!v) {
      setError(emailError, 'Email is required.', emailInput);
      return false;
    }
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (!ok) {
      setError(emailError, 'Please enter a valid email address.', emailInput);
      return false;
    }
    setError(emailError, '', emailInput);
    return true;
  }

  nameInput.addEventListener('blur', validateName);
  nameInput.addEventListener('input', validateName);
  emailInput.addEventListener('blur', validateEmail);
  emailInput.addEventListener('input', validateEmail);
  consent.addEventListener('change', validateConsent);

  form.addEventListener('submit', (e) => {
    const ok = [validateName(), validateEmail(), validateConsent()].every(Boolean);
    if (!ok) {
      e.preventDefault();
      return;
    }
    e.preventDefault(); // remove when connecting to a backend
    alert('Form submitted successfully (demo).');
    form.reset();
  });
})();

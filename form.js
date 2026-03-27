const form = document.getElementById('contactForm');

function validate(id, errorId, condition) {
  const field = document.getElementById(id);
  const error = document.getElementById(errorId);
  const valid = condition(field.value.trim());
  field.classList.toggle('error', !valid);
  error.style.display = valid ? 'none' : 'block';
  return valid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const isValid = [
    validate('name', 'nameError', v => v.length > 0),
    validate('email', 'emailError', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)),
    validate('message', 'messageError', v => v.length > 0)
  ].every(Boolean);

  document.getElementById('successMsg').style.display = isValid ? 'block' : 'none';
  if (isValid) form.reset();
});

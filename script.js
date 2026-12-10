document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.site-footer p').forEach(function (footerText) {
    footerText.textContent = footerText.textContent.replace('2025', '2026');
  });
  const form = document.querySelector('#programare');
  const message = document.querySelector('#form-message');
  if (!form || !message) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.querySelector('#nume').value.trim();
    message.textContent = `Mulțumim, ${name}! Cererea ta a fost înregistrată.`;
    form.reset();
  });
});

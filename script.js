document.getElementById("submit-button").addEventListener("click", () => {
  const form = document.getElementById("signup-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Aquí sí funciona
    // Tu lógica de envío
  });

  if (form.checkValidity()) {
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true })
    );
    form.reset();
  } else {
    form.reportValidity(); // Muestra errores nativos del navegador
  }
});

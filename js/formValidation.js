// Validação de formulário
function validarFormulario(form) {
  const nome = form.querySelector("#nome");
  const email = form.querySelector("#email");
  const confirmarEmail = form.querySelector("#confirmarEmail");
  const mensagem = form.querySelector("#mensagem");
  const msgDiv = form.querySelector("#mensagemForm");

  msgDiv.innerHTML = "";

  if (!nome.value.trim() || !email.value.trim() || !confirmarEmail.value.trim() || !mensagem.value.trim()) {
    mostrarMensagem("Preencha todos os campos!", "error", msgDiv);
    return false;
  }

  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRegex.test(email.value)) {
    mostrarMensagem("E-mail inválido!", "error", msgDiv);
    return false;
  }

  if (email.value !== confirmarEmail.value) {
    mostrarMensagem("Os e-mails não coincidem!", "error", msgDiv);
    return false;
  }

  mostrarMensagem("Mensagem enviada com sucesso!", "success", msgDiv);
  form.reset();
  return true;
}

function mostrarMensagem(texto, tipo, container) {
  const alerta = document.createElement("div");
  alerta.classList.add("alert", tipo === "error" ? "error" : "success");
  alerta.textContent = texto;
  container.appendChild(alerta);
}

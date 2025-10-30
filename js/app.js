// Controla a navegação SPA
document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("#conteudo");

  function carregarPagina(hash) {
    const pagina = hash.replace("#", "") || "home";
    main.innerHTML = templates[pagina] || "<p>Página não encontrada.</p>";

    // Se for a página de contato, ativar validação
    if (pagina === "contato") {
      const form = document.querySelector("#contatoForm");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        validarFormulario(form);
      });
    }
  }

  // Carrega a página inicial
  carregarPagina(location.hash);

  // Atualiza o conteúdo ao mudar o hash
  window.addEventListener("hashchange", () => carregarPagina(location.hash));

  // Links da navegação
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const destino = link.getAttribute("href");
      location.hash = destino;
    });
  });
});

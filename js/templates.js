// Contém o HTML de cada "página" da SPA
const templates = {
  home: `
    <section>
      <h2>Bem-vindo à Home</h2>
      <p>Este é o conteúdo inicial da aplicação SPA.</p>
    </section>
  `,

  sobre: `
    <section>
      <h2>Sobre Nós</h2>
      <p>Somos uma equipe dedicada à criação de aplicações web modernas e acessíveis.</p>
    </section>
  `,

  contato: `
    <section>
      <h2>Contato</h2>
      <form id="contatoForm" novalidate>
        <div id="mensagemForm"></div>
        <label for="nome">Nome:</label>
        <input type="text" id="nome" name="nome" required />

        <label for="email">E-mail:</label>
        <input type="email" id="email" name="email" required />

        <label for="confirmarEmail">Confirmar E-mail:</label>
        <input type="email" id="confirmarEmail" name="confirmarEmail" required />

        <label for="mensagem">Mensagem:</label>
        <textarea id="mensagem" name="mensagem" rows="5" required></textarea>

        <button type="submit">Enviar</button>
      </form>
    </section>
  `
};

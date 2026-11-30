// Caso de Teste 248 – Excluir Artigo com Sucesso (UC21 – Excluir Artigo)
// Responsável: Leticia Rosa
//
// Pré-condição: pesquisadora cadastrada e logada, com um artigo publicado
//               (criado pela API com data/hora no título para ser único).
//
// Passos:
//   1. Acessar a listagem dos próprios artigos (perfil.html, aba "Projetos")
//   2. Localizar o artigo publicado
//   3. Abrir o menu de opções do artigo e clicar em "Excluir"
//   4. Confirmar em "Excluir artigo"
// Resultado esperado:
//   O sistema exclui o artigo, exibe "Artigo excluído com sucesso."
//   e o artigo não aparece mais na lista
//   (mantido mesmo após recarregar a página).

import { meusArtigos, mensagens, paginas, perfil } from '../../support/selectors';

describe('Caso 21 – Excluir Artigo com Sucesso', () => {
  let usuario;
  let novoArtigo;

  // Hook: executado antes de cada Caso de Teste
  beforeEach(() => {
    cy.fixture('usuarioGabriel').then(({ pesquisadora, artigo }) => {
      const id = Date.now();
      usuario = {
        ...pesquisadora,
        email: `${pesquisadora.emailBase}.${id}${pesquisadora.dominio}`,
        tipo: 'P',
      };
      novoArtigo = {
        ...artigo,
        titulo: `${artigo.tituloBase} ${id}`,
        autoras: usuario.nome,
      };

      // Pré-condição: pesquisadora cadastrada e logada
      cy.criarUsuarioViaApi(usuario);
      cy.intercept('POST', '**/api/auth/login').as('login');
      cy.visit(paginas.login);
      cy.fazerLogin(usuario.email, usuario.senha);
      cy.wait('@login').then(({ response }) => {
        expect(response.statusCode).to.eq(200);

        // Pré-condição: artigo publicado pela pesquisadora logada
        cy.criarArtigoViaApi(novoArtigo, response.body.dados.id);
      });
      // espera o redirecionamento automático do login terminar
      cy.location('pathname').should('eq', perfil.pagina);

      cy.visit(perfil.pagina); // Passo 1
    });
  });

  it('Deve excluir o artigo e removê-lo da lista', () => {
    cy.intercept('DELETE', '**/api/artigos/*').as('excluirArtigo');

    // Passo 2
    cy.contains(meusArtigos.card, novoArtigo.titulo)
      .should('be.visible')
      .invoke('attr', 'data-artigo-id')
      .as('artigoId');
    cy.get(meusArtigos.quantidade).should('have.text', '1');

    // Passo 3
    cy.abrirExclusaoArtigo(novoArtigo.titulo);
    cy.get(meusArtigos.modalExcluir).should('be.visible');
    cy.get(meusArtigos.tituloConfirmacao).should('have.text', `"${novoArtigo.titulo}"`);

    // Passo 4
    cy.get(meusArtigos.botaoConfirmarExclusao).click();

    // Assertions (resultado esperado)
    cy.wait('@excluirArtigo').then(function ({ request, response }) {
      expect(response.statusCode).to.eq(200);
      expect(response.body.mensagem).to.eq(mensagens.artigoExcluido);
      expect(request.url).to.match(new RegExp(`/artigos/${this.artigoId}$`));
    });
    cy.get(meusArtigos.toast).should('be.visible');
    cy.get(perfil.toast).should('have.text', mensagens.artigoExcluido);
    cy.get(meusArtigos.modalExcluir).should('not.be.visible');
    cy.contains(meusArtigos.card, novoArtigo.titulo).should('not.exist');
    cy.get(meusArtigos.quantidade).should('have.text', '0');

    // O artigo continua fora da lista depois de recarregar a página
    cy.reload();
    cy.get(perfil.nomePerfil).should('have.text', usuario.nome);
    cy.get(meusArtigos.lista).should('contain', mensagens.nenhumArtigo);
    cy.contains(meusArtigos.card, novoArtigo.titulo).should('not.exist');
  });
});

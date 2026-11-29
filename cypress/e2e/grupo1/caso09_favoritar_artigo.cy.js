// Caso de Teste 09 – Favoritar Artigo (UC09 – Favoritar Artigo)
// Responsável: Rebeca Laia
//
// Pré-condição: leitora cadastrada e logada, que ainda não favoritou o artigo

// Passos:
//   1. Fazer login e acessar a página de um artigo publicado (artigo.html?id=3)
//   2. Clicar no botão "Favoritar"
// Resultado esperado:
//   O sistema adiciona o artigo aos favoritos, exibe
//   "Artigo adicionado aos favoritos." e o botão passa a mostrar "Favoritado"
//   (mantido mesmo após recarregar a página).

import { artigo, paginas, perfil } from '../../support/selectors';

describe('Caso 09 – Favoritar Artigo', () => {
  let leitora;

  // Hook: executado antes de cada Caso de Teste
  beforeEach(() => {
    cy.fixture('usuarioRebecaLaia').then(({ favoritar }) => {
      leitora = {
        ...favoritar,
        email: `${favoritar.emailBase}.${Date.now()}${favoritar.dominio}`,
        tipo: 'C',
      };

      // Pré-condição: leitora cadastrada e logada
      cy.criarUsuarioViaApi(leitora);
      cy.intercept('POST', '**/api/auth/login').as('login');
      cy.visit(paginas.login);
      cy.fazerLogin(leitora.email, leitora.senha);
      cy.wait('@login').its('response.statusCode').should('eq', 200);
      // espera o redirecionamento automático do login terminar
      cy.location('pathname').should('eq', perfil.pagina);

      cy.visit(artigo.pagina(leitora.artigoId)); // Passo 1
    });
  });

  it('Deve adicionar o artigo aos favoritos', () => {
    cy.intercept('POST', '**/api/artigos/*/favoritar').as('favoritar');
    cy.get(artigo.textoFavoritar).should('have.text', 'Favoritar');

    // Passo 2
    cy.get(artigo.botaoFavoritar).click();

    // Assertions (resultado esperado)
    cy.wait('@favoritar').then(({ request, response }) => {
      expect(response.statusCode).to.eq(200);
      expect(response.body.mensagem).to.eq('Artigo adicionado aos favoritos.');
      expect(response.body.dados.favoritado).to.eq(true);
      expect(request.url).to.include(`/artigos/${leitora.artigoId}/favoritar`);
    });
    cy.get(artigo.toast).should('have.text', 'Artigo adicionado aos favoritos.');
    cy.get(artigo.textoFavoritar).should('have.text', 'Favoritado');

    // O favorito continua salvo depois de recarregar a página
    cy.reload();
    cy.get(artigo.textoFavoritar).should('have.text', 'Favoritado');
  });
});
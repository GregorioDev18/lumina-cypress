// Caso de Teste 349 – Recuperar Senha: Campos Obrigatórios Não Preenchidos
// Responsável: Mel
//
// Pré-condição: nenhuma (usuário não autenticado).
// Passos:
//   1. Acessar a tela "Recuperar senha" (recuperar-senha.html)
//   2. Deixar o campo E-mail em branco
//   3. Clicar em "Enviar" / "Recuperar senha"
// Resultado esperado:
//   O sistema não envia a solicitação, permanece na tela de recuperação
//   e exibe a mensagem de campo obrigatório.

import { feedback, mensagens, paginas } from '../../support/selectors';

describe('Caso 349 – Recuperar Senha: Campos Obrigatórios Não Preenchidos', () => {
  // Hook: executado antes de cada Caso de Teste
  beforeEach(() => {
    cy.visit(paginas.recuperarSenha); // Passo 1 (TODO: criar em selectors)
  });

  it('Não deve enviar a recuperação com o e-mail em branco', () => {
    cy.intercept('POST', '**/api/auth/recuperar-senha').as('recuperarSenha'); // TODO: confirmar rota
    cy.contains('h1', 'Recuperar senha').should('be.visible'); // TODO: título real

    // Passos 2 e 3
    cy.get('#email').clear(); // TODO: seletor real do campo
    cy.contains('button', 'Enviar').click(); // TODO: texto real do botão

    // Assertions (resultado esperado)
    cy.get('@recuperarSenha.all').should('have.length', 0); // nenhuma requisição enviada
    cy.location('pathname').should('eq', paginas.recuperarSenha);
    cy.get(feedback)
      .should('be.visible')
      .and('have.text', mensagens.camposObrigatorios); // TODO: criar em selectors
  });
});
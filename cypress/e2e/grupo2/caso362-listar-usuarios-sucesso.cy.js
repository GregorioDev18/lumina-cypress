// Caso de Teste 362 – Listar Usuários com Sucesso (UC – Listar Usuários)
// Responsável: Mel
//
// Pré-condição: existe ao menos um usuário cadastrado e o usuário de teste
//               está autenticado (e-mail gerado com data/hora para ser único).
// Passos:
//   1. Cadastrar e autenticar o usuário de teste
//   2. Acessar a tela de listagem de usuários (usuarios.html)
//   3. Aguardar o carregamento da lista
// Resultado esperado:
//   O sistema exibe a lista de usuários cadastrados (status 200),
//   contendo ao menos o usuário criado no teste.

import { paginas } from '../../support/selectors';

describe('Caso 362 – Listar Usuários com Sucesso', () => {
  let usuario;

  // Hook: executado antes de cada Caso de Teste
  beforeEach(() => {
    cy.fixture('usuarioMel').then(({ listar: dados }) => {
      usuario = {
        ...dados,
        email: `${dados.emailBase}.${Date.now()}${dados.dominio}`,
      };
    });
  });

  it('Deve listar os usuários cadastrados', () => {
    // Passo 1 (TODO: ajustar se o comando de login tiver outro nome)
    cy.cadastrarPesquisadora(usuario);
    cy.login(usuario.email, usuario.senha);

    cy.intercept('GET', '**/api/usuarios*').as('listarUsuarios'); // TODO: confirmar rota
    cy.visit(paginas.usuarios); // Passo 2 (TODO: criar em selectors)

    // Passo 3 + Assertions (resultado esperado)
    cy.wait('@listarUsuarios').its('response.statusCode').should('eq', 200);
    cy.location('pathname').should('eq', paginas.usuarios);
    cy.get('[data-cy="lista-usuarios"]').should('be.visible'); // TODO: seletor real
    cy.get('[data-cy="lista-usuarios"] [data-cy="usuario-item"]')
      .should('have.length.greaterThan', 0);
    cy.contains('[data-cy="usuario-item"]', usuario.nome).should('be.visible');
  });
});
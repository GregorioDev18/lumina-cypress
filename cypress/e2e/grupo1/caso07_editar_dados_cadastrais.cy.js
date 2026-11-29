// Caso de Teste 07 – Editar Dados Cadastrais (UC – Editar Perfil)
// Responsável: Rebeca Laia
//
// Pré-condição: usuária pesquisadora cadastrada e logada no sistema

// Passos:
//   1. Fazer login e acessar a página de perfil (perfil.html)
//   2. Clicar em "Editar perfil"
//   3. Alterar Nome de exibição, Biografia e E-mail de contato
//   4. Clicar em "Salvar alterações"
// Resultado esperado:
//   O sistema salva os novos dados, exibe "Perfil atualizado com sucesso!"
//   e o perfil passa a mostrar o novo nome e a nova biografia
//   (mantidos mesmo após recarregar a página).

import { paginas, perfil } from '../../support/selectors';

describe('Caso 07 – Editar Dados Cadastrais', () => {
  let usuario;
  let novosDados;

  // Hook: executado antes de cada Caso de Teste
  beforeEach(() => {
    cy.fixture('usuarioRebecaLaia').then(({ edicao }) => {
      const id = Date.now();
      usuario = {
        nome: edicao.nomeOriginal,
        email: `${edicao.emailBase}.${id}${edicao.dominio}`,
        senha: edicao.senha,
        area: edicao.area,
        instituicao: edicao.instituicao,
        lattes: edicao.lattes,
        tipo: 'P',
      };
      novosDados = {
        nome: edicao.nomeNovo,
        bio: edicao.bio,
        email: `${edicao.emailContatoBase}.${id}${edicao.dominio}`,
      };

      // Pré-condição: usuária cadastrada e logada
      cy.criarUsuarioViaApi(usuario);
      cy.visit(paginas.login);
      cy.fazerLogin(usuario.email, usuario.senha);
      cy.location('pathname').should('eq', perfil.pagina); // Passo 1
    });
  });

  it('Deve editar nome, biografia e e-mail da pesquisadora', () => {
    cy.intercept('PUT', '**/api/usuarios/*').as('editarPerfil');
    cy.get(perfil.nomePerfil).should('have.text', usuario.nome);

    // Passos 2 a 4
    cy.editarPerfil(novosDados);

    // Assertions (resultado esperado)
    cy.wait('@editarPerfil').then(({ request, response }) => {
      expect(response.statusCode).to.eq(200);
      expect(response.body.mensagem).to.eq('Perfil atualizado com sucesso!');
      expect(request.body.nome).to.eq(novosDados.nome);
      expect(response.body.dados.nome).to.eq(novosDados.nome);
      expect(response.body.dados.email).to.eq(novosDados.email);
    });
    cy.get(perfil.toast).should('have.text', 'Perfil atualizado com sucesso!');
    cy.get(perfil.modalEditar).should('not.have.class', 'open');
    cy.get(perfil.nomePerfil).should('have.text', novosDados.nome);
    cy.get(perfil.bio).should('have.text', novosDados.bio);

    // Os dados continuam alterados depois de recarregar a página
    cy.reload();
    cy.get(perfil.nomePerfil).should('have.text', novosDados.nome);
  });
});
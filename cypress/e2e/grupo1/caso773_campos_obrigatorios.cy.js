// Caso de Teste 773 – Título Vazio (UC20 – Upload/Publicar Artigo)
// Responsável: Leticia Rosa 
//
// Pré-condição: pesquisadora cadastrada e logada no sistema
//
// Passos:
//   1. Acessar a página de perfil (perfil.html) e clicar em "Novo artigo"
//   2. Preencher Arquivo PDF, Autoras, Resumo, Área de atuação e Palavras-chave,
//      deixando em branco o campo obrigatório Título
//   3. Clicar em "Publicar artigo"
// Resultado esperado:
//   O sistema não envia o artigo, exibe "Preencha todos os campos obrigatórios."
//   e continua na mesma página, com o formulário de publicação aberto.

import { mensagens, paginas, perfil, publicacao } from '../../support/selectors';

describe('Caso 20 – Campos Obrigatórios Não Preenchidos', () => {
  let usuario;
  let dadosArtigo;

  // Hook: executado antes de cada Caso de Teste
  beforeEach(() => {
    cy.fixture('usuarioGabriel').then(({ pesquisadora, publicacaoSemTitulo }) => {
      usuario = {
        ...pesquisadora,
        email: `${pesquisadora.emailBase}.${Date.now()}${pesquisadora.dominio}`,
        tipo: 'P',
      };
      dadosArtigo = { ...publicacaoSemTitulo, autoras: usuario.nome };

      // Pré-condição: pesquisadora cadastrada e logada
      cy.criarUsuarioViaApi(usuario);
      cy.visit(paginas.login);
      cy.fazerLogin(usuario.email, usuario.senha);
      cy.location('pathname').should('eq', perfil.pagina);
      // espera o perfil da pesquisadora terminar de carregar
      cy.get(perfil.nomePerfil).should('have.text', usuario.nome);
    });
  });

  it('Não deve publicar o artigo com o Título em branco', () => {
    cy.intercept('POST', '**/api/artigos').as('publicarArtigo');

    // Passo 1
    cy.abrirNovoArtigo();
    cy.get(publicacao.modal).should('be.visible');

    // Passo 2
    cy.preencherArtigoSemTitulo(dadosArtigo);
    cy.get(publicacao.titulo).should('have.value', '');

    // Passo 3
    cy.get(publicacao.botaoPublicar).click();

    // Assertions (resultado esperado)
    cy.get(publicacao.toast).should('be.visible');
    cy.get(perfil.toast).should('have.text', mensagens.camposObrigatoriosArtigo);
    cy.location('pathname').should('eq', perfil.pagina);
    cy.get(publicacao.modal).should('be.visible');

    // A requisição de publicação não foi feita
    cy.get('@publicarArtigo.all').should('have.length', 0);
  });
});

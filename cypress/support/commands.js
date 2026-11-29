// Funções reutilizáveis (Custom Commands) para os Casos de Teste do Lumina.
// Seguindo o padrão da Aula 09: a função só executa as ações;
// as Assertions ficam no próprio Caso de Teste.

import { adminTags, api, cadastro, login, perfil } from './selectors';

// Preenche e envia o formulário de cadastro (perfil Pesquisadora)
Cypress.Commands.add('cadastrarPesquisadora', (usuario) => {
  cy.get(cadastro.perfilPesquisadora).first().click();
  cy.get(cadastro.nome).type(usuario.nome);
  cy.get(cadastro.email).type(usuario.email);
  cy.get(cadastro.area).select(usuario.area);
  cy.get(cadastro.instituicao).type(usuario.instituicao);
  cy.get(cadastro.lattes).type(usuario.lattes);
  cy.get(cadastro.senha).type(usuario.senha, { log: false });
  cy.get(cadastro.confirmarSenha).type(usuario.senha, { log: false });
  cy.get(cadastro.termos).check();
  cy.get(cadastro.botaoCadastrar).click();
});

// Preenche e envia o formulário de login
Cypress.Commands.add('fazerLogin', (email, senha) => {
  cy.get(login.email).type(email);
  cy.get(login.senha).type(senha, { log: false });
  cy.get(login.botaoEntrar).click();
});

// Abre a aba "Tags de atuação" no painel do administrador
Cypress.Commands.add('abrirTagsDeAtuacao', () => {
  cy.contains(adminTags.menu, 'Tags de atuação').click();
});

// Preenche o nome da nova tag e clica em "Adicionar"
Cypress.Commands.add('adicionarTag', (nome) => {
  cy.get(adminTags.campoNovaTag).clear().type(nome);
  cy.contains(adminTags.botaoAdicionar, 'Adicionar').click();
});

// Cria um usuário direto pela API (pré-condição dos casos 07 e 09)
// tipo 'P' = Pesquisadora, 'C' = Leitor(a)
Cypress.Commands.add('criarUsuarioViaApi', (usuario) => {
  cy.request('POST', api.cadastro, {
    nome: usuario.nome,
    email: usuario.email,
    senha: usuario.senha,
    confirmarSenha: usuario.senha,
    tipo: usuario.tipo,
    area: usuario.area,
    instituicao: usuario.instituicao,
    lattes: usuario.lattes,
  }).its('status').should('eq', 201);
});

// Abre o modal "Editar perfil", altera os campos e salva (caso 07)
Cypress.Commands.add('editarPerfil', (dados) => {
  cy.get(perfil.botaoEditar).first().click();
  cy.get(perfil.editNome).clear().type(dados.nome);
  cy.get(perfil.editBio).clear().type(dados.bio);
  cy.get(perfil.editContato).clear().type(dados.email);
  cy.get(perfil.botaoSalvar).click();
});
// =====================================================================
// Seletores e URLs das telas do Lumina
// (cadastro.html, login.html, painel-admin.html, perfil.html e artigo.html)
// =====================================================================

export const paginas = {
  cadastro: '/LuminaBackend/cadastro.html',
  login: '/LuminaBackend/login.html',
  painelAdmin: '/LuminaBackend/painel-admin.html',
};

export const cadastro = {
  form: '#registerForm',
  perfilPesquisadora: '.profile-btn', // 1º botão = Pesquisadora, 2º = Leitor(a)
  nome: '#name',
  email: '#email',
  area: '#field',
  instituicao: '#institution',
  lattes: '#lattes',
  senha: '#password',
  confirmarSenha: '#confirm-password',
  termos: '#terms',
  botaoCadastrar: '#registerForm button[type="submit"]',
};

export const login = {
  form: '#loginForm',
  email: '#email',
  senha: '#senha',
  botaoEntrar: '#loginForm button[type="submit"]',
};

// Caixa de mensagem que o auth.js insere no topo do formulário
export const feedback = '.form-feedback-msg';

export const mensagens = {
  cadastroSucesso: 'Cadastro realizado com sucesso! Faça login para continuar.',
  tagDuplicada: 'Esta tag já existe.',
  camposObrigatoriosArtigo: 'Preencha todos os campos obrigatórios.',
  artigoExcluido: 'Artigo excluído com sucesso.',
  nenhumArtigo: 'Nenhum artigo publicado ainda.',
};

// Painel do Administrador – aba "Tags de atuação" (frontend/painel-admin.html)
export const adminTags = {
  menu: '.nav-item',
  aba: '#tab-tags',
  tags: '#tagsGrid .tag-pill',
  campoNovaTag: '#newTagInput',
  botaoAdicionar: '#tab-tags button',
  toast: '#toast',
  toastMsg: '#toastMsg',
};

// ---------- Caso 07 – Editar Dados Cadastrais (frontend/perfil.html) ----------
export const perfil = {
  pagina: '/LuminaBackend/perfil.html',
  nomePerfil: '#profileName',
  bio: '#bioText',
  botaoEditar: '.btn-edit',
  modalEditar: '#editModal',
  editNome: '#editName',
  editBio: '#editBio',
  editContato: '#editContact',
  botaoSalvar: '#editModal .btn-modal-primary',
  toast: '#toastMsg',
};

// ---------- Caso 09 – Favoritar Artigo (frontend/artigo.html) ----------
export const artigo = {
  pagina: (id) => `/LuminaBackend/artigo.html?id=${id}`,
  botaoFavoritar: '#favBtn',
  textoFavoritar: '#favBtn span',
  toast: '#toastText',
};

// ---------- Caso 20 – Campos Obrigatórios Não Preenchidos (frontend/perfil.html) ----------
export const publicacao = {
  botaoNovoArtigo: '.btn-upload',
  modal: '#uploadModal',
  arquivo: '#fileInput',
  titulo: '#uploadTitle',
  autoras: '#uploadModal input[placeholder*="Ana Costa"]',
  resumo: '#uploadResumo',
  area: '#uploadModal select', // 1º select = Área de atuação, 2º = Status
  palavrasChave: '#uploadModal input[placeholder*="gênero"]',
  botaoPublicar: '#uploadBtn',
  toast: '#toast',
};

// ---------- Caso 21 – Excluir Artigo com Sucesso (frontend/perfil.html) ----------
export const meusArtigos = {
  lista: '#projGrid',
  card: '#projGrid .project-card',
  quantidade: '#tabProjCount',
  botaoMenu: '.btn-menu',
  opcaoExcluir: '.dd-item.danger',
  modalExcluir: '#deleteModal',
  tituloConfirmacao: '#deletePreview',
  botaoConfirmarExclusao: '#deleteModal .btn-modal-danger',
  toast: '#toast',
};
// Endpoints da API usados nas pré-condições (cy.request)
export const api = {
  cadastro: '/LuminaBackend/api/auth/cadastro',
  artigos: '/LuminaBackend/api/artigos',
};
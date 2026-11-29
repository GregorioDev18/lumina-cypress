describe("Visualizar e interagir com perfil - Cenário Principal", () => {
  it("Deve visualizar o perfil, editar os dados e publicar um artigo", () => {
    cy.visit("http://localhost:8080/LuminaBackend/perfil.html");

    cy.get("#profileName").should("be.visible");

    cy.get(".btn-edit").click();

    cy.get("#editName").clear().type("João Vitor Gregorio");

    cy.get("#editName").should("have.value", "João Vitor Gregorio");

    cy.get("#editBio")
      .clear()
      .type(
        "Pesquisador em Bioinformática com foco em genômica computacional.",
      );

    cy.get("#editBio").should(
      "have.value",
      "Pesquisador em Bioinformática com foco em genômica computacional.",
    );

    cy.get("#photoInput").selectFile("cypress/fixtures/foto_perfil.jpg", {
      force: true,
    });

    const tags = ["genetica", "bioinformatica", "python", "pesquisa"];

    tags.forEach((tag) => {
      cy.get("#newTagInput").clear().type(tag);

      cy.get(".btn-add-tag").click();
    });

    cy.get("#editModal .btn-modal-primary").click();

    cy.get("#profileName").should("contain", "João Vitor Gregorio");

    cy.get("#bioText").should(
      "contain",
      "Pesquisador em Bioinformática com foco em genômica computacional.",
    );

    cy.get("#avatarWrap").should("be.visible");

    cy.get(".btn-upload").click();

    cy.get("#uploadModal").should("be.visible");

    cy.get("#fileInput").selectFile("cypress/fixtures/artigo.pdf", {
      force: true,
    });

    cy.get("#uploadTitle").type(
      "ANÁLISE DAS TECNOLOGIAS UTILIZADAS NA ÁREA DE EDUCAÇÃO DURANTE A PANDEMIA DA GRIPE ESPANHOLA EM 1918 E DA COVID-19 EM 2021.",
    );

    cy.get("#uploadResumo").type(
      "Estudo sobre a aplicação de algoritmos em grafos biológicos para análise de dados genômicos.",
    );

    cy.get("#uploadModal select").eq(0).select("Biologia");

    cy.get("#uploadModal select").eq(1).select("Em andamento");

    cy.get("#uploadBtn").click();

    cy.get("#projGrid").should(
      "contain",
      "ANÁLISE DAS TECNOLOGIAS UTILIZADAS NA ÁREA DE EDUCAÇÃO DURANTE A PANDEMIA DA GRIPE ESPANHOLA EM 1918 E DA COVID-19 EM 2021.",
    );
  });
});

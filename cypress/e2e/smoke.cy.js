describe("Smoke test", () => {
    it("opens the QAuto home page", () => {
        cy.env(["authUsername", "authPassword"]).then(({ authUsername, authPassword }) => {
            cy.visit("/", {
                auth: {
                    username: authUsername,
                    password: authPassword,
                },
            });
        });

        cy.url().should("include", "qauto.forstudy.space");
        cy.get("header").should("be.visible");
    });
});
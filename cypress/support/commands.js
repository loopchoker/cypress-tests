// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

Cypress.Commands.add("visitWithAuth", (path = "/") => {
    cy.env(["authUsername", "authPassword"]).then(({ authUsername, authPassword }) => {
        cy.visit(path, {
            auth: {
                username: authUsername,
                password: authPassword,
            },
        });
    });
});

// pass hide
Cypress.Commands.overwrite("type", (originalFn, element, text, options) => {
    if (options && options.sensitive) {
        options.log = false;

        Cypress.log({
            $el: element,
            name: "type",
            message: "*".repeat(text.length),
        });
    }

    return originalFn(element, text, options);
});

// custom login via visitWithAuth
Cypress.Commands.add("login", (email, password) => {
    cy.visitWithAuth("/");

    cy.contains("button", "Sign In").click();
    cy.contains(".modal-title", "Log in").should("be.visible");

    cy.get("#signinEmail").clear().type(email);
    cy.get("#signinPassword").clear().type(password, { sensitive: true });

    cy.get(".modal-footer button.btn-primary").contains("Login").click();
    cy.url().should("include", "/panel/garage");
});
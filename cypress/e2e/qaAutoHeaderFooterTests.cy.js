describe("QAuto home page: header and footer elements", () => {
    beforeEach(() => {
        cy.visitWithAuth("/");
    });

    describe("Header", () => {
        const navButtons = ["Home", "About", "Contacts"];

        navButtons.forEach((name) => {
            it(`shows the "${name}" navigation button`, () => {
                cy.get("header").contains(name).should("be.visible");
            });
        });

        it('shows the "Guest log in" button', () => {
            cy.get("header").contains("button", "Guest log in").should("be.visible");
        });

        it('shows the "Sign In" button', () => {
            cy.get("header").contains("button", "Sign In").should("be.visible");
        });
    });

    describe("Footer", () => {
        const socialLinks = [
            { name: "Facebook", href: "facebook.com" },
            { name: "Telegram", href: "t.me" },
            { name: "YouTube", href: "youtube.com" },
            { name: "Instagram", href: "instagram.com" },
            { name: "LinkedIn", href: "linkedin.com" },
        ];

        socialLinks.forEach(({ name, href }) => {
            it(`shows the ${name} link`, () => {
                cy.get(`a[href*="${href}"]`).should("be.visible");
            });
        });

        it("shows the ithillel.ua website link", () => {
            cy.contains("a", "ithillel.ua")
                .should("be.visible")
                .and("have.attr", "href")
                .and("include", "ithillel.ua");
        });

        it("shows the support email link", () => {
            cy.contains("a", "support@ithillel.ua")
                .should("be.visible")
                .and("have.attr", "href")
                .and("match", /^mailto:.+@ithillel\.ua$/);
        });
    });
});
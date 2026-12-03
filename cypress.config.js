const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        baseUrl: "https://qauto.forstudy.space",
        specPattern: "cypress/e2e/**/*.cy.js",
        viewportWidth: 1440,
        viewportHeight: 900,
        defaultCommandTimeout: 8000,
        pageLoadTimeout: 30000,
        retries: {
            runMode: 2,
            openMode: 0,
        },
        video: false,
        screenshotOnRunFailure: true,
        env: {
            authUsername: "guest",
            authPassword: "welcome2qauto",
        },
    },
});
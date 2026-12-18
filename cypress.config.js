const { defineConfig } = require("cypress");

module.exports = defineConfig({
    allowCypressEnv: false,
    e2e: {
        baseUrl: process.env.CYPRESS_BASE_URL || "http://localhost:3000",
        supportFile: "cypress/support/e2e.js",
        specPattern: "cypress/e2e/**/*.cy.js",
        video: false,
        viewportWidth: 1280,
        viewportHeight: 720,
    },
});

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "nnyzve",

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});

const nextJest = require("next/jest");

const createJestConfig = nextJest({ dir: "./" });

const config = {
    coverageProvider: "v8",
    testEnvironment: "jsdom",
    setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
        // HeroUI es ESM puro — lo mockeamos para evitar problemas en Jest
        "^@heroui/react(/.*)?$": "<rootDir>/__mocks__/heroui.js",
    },
    testPathIgnorePatterns: [
        "<rootDir>/node_modules/",
        "<rootDir>/.next/",
        "<rootDir>/src/__tests__/test-utils\\.jsx",
    ],
};

module.exports = createJestConfig(config);

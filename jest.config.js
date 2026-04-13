module.exports = {
    bail: 1,
    clearMocks: true,
    collectCoverage: true,
    setupFiles: ["dotenv/config"],
    roots: ["<rootDir>/src"],
    testMatch: ["**/*.spec.ts", "**/*.test.ts"],
    transform: {
        "^.+\\.ts$": "ts-jest",
    },
    collectCoverageFrom: [
        "<rootDir>/src/**/*.ts",
        "!**/test/**",
        "!**/*spec.ts",
        "!**/*test.ts",
        "!**/index.ts",
        "!**/*specdb.ts"
    ],
    coverageDirectory: "coverage",
    testEnvironment: "node",
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
        "^@slices/(.*)$": "<rootDir>/src/slices/$1"
    },
}
module.exports = {
    bail: 1,
    clearMocks: true,
    collectCoverage: true,
    setupFiles: ["dotenv/config"],
    roots: ["<rootDir>/src"],
    testMatch: ["**/*.spect.ts"],
    transform: {
        "^.+\\.ts$": "ts-jest",
    },
    collectCoverageFrom: ["src/**/*.ts", "!src/**/*.d.ts"],
    coverageDirectory: "coverage",
    testEnvironment: "node",
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/src/$1",
    },
}

module.exports = {
  testEnvironment: "jsdom",

  transform: {
    "^.+\\.[jt]sx?$": "babel-jest"
  },

  setupFilesAfterEnv: [
    "<rootDir>/src/tests/setup.js"
  ],

  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/src/tests/styleMock.js"
  },

  testMatch: [
    "**/src/tests/**/*.test.[jt]s?(x)"
  ]
};

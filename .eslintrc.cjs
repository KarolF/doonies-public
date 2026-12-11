module.exports = {
  root: true,

  env: {
    browser: true,
    es2022: true,
  },

  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },

  extends: ["eslint:recommended", "prettier"],

  ignorePatterns: [
    "node_modules/",
    "dist/",
    ".cache/",
    "coverage/",
    "typings/",
    "assets/",
    "src/assets/",
  ],

  overrides: [
    {
      files: ["**/*.ts"],

      parser: "@typescript-eslint/parser",

      plugins: ["@typescript-eslint"],

      extends: ["plugin:@typescript-eslint/recommended", "prettier"],

      rules: {
        "no-undef": "off",
        "no-unused-vars": "off",

        "@typescript-eslint/no-unused-vars": [
          "error",
          {
            argsIgnorePattern: "^_",
            varsIgnorePattern: "^_",
            ignoreRestSiblings: true,
          },
        ],

        "@typescript-eslint/no-explicit-any": "off",
        "@typescript-eslint/ban-ts-comment": "off",
        "@typescript-eslint/no-inferrable-types": "off",
        "@typescript-eslint/no-empty-function": "off",
      },
    },

    {
      files: [
        "webpack/**/*.js",
        "*.config.js",
        "*.config.cjs",
        ".eslintrc.cjs",
      ],

      env: {
        browser: false,
        node: true,
      },

      parserOptions: {
        sourceType: "script",
      },
    },    
  ],
};
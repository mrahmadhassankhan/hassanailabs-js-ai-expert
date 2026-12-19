import js from "@eslint/js";

export default [
  js.configs.recommended, // the rules almost everyone uses
  {
    languageOptions: { globals: { console: "readonly" } },
    rules: { eqeqeq: "error" }, // always === and !==
  },
];

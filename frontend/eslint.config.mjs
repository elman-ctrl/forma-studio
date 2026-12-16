import parser from "@typescript-eslint/parser";
export default [
  {
    files: ["**/*.{ts,tsx,js}"],
    languageOptions: { parser },
    rules: {
      "no-debugger": "error",
      "no-dupe-keys": "error",
      "no-unreachable": "error",
    },
  },
];

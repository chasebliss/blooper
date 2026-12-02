import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";
import { house, houseTs, allowDefault } from "../house-lint.mjs";

export default [
  { ignores: ["dist/**", ".astro/**", ".vercel/**", "node_modules/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  {
    files: ["**/*.{ts,js,mjs,astro}"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: globals.browser,
    },
  },
  {
    files: ["*.config.mjs", "*.config.ts"],
    languageOptions: { globals: globals.node },
  },
  ...house,
  ...houseTs,
  ...allowDefault(),
];

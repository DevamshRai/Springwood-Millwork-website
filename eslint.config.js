import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["build/**", ".react-router/**", ".worktrees/**"] },
  ...tseslint.configs.recommended,
);

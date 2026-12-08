import js from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import typescriptEslint from 'typescript-eslint';
import arch from 'eslint-plugin-arch';

export default typescriptEslint.config(
  { ignores: ['build/**', '.react-router/**', 'node_modules/**'] },
  {
    extends: [js.configs.recommended, ...typescriptEslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks, arch: arch },
    rules: { ...reactHooks.configs.recommended.rules, ...arch.configs.recommended.rules },
  },
  prettierConfig,
);

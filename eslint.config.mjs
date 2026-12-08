import js from '@eslint/js';

export default [
  { ignores: ['**/node_modules/**', '**/dist/**', '**/build/**', 'templates/**', 'packages/**'] },
  {
    ...js.configs.recommended,
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { process: 'readonly', console: 'readonly' },
    },
  },
];

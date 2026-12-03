import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
export default [
 {ignores:['node_modules/**','dist/**','work/**','public/audio/**','docs/**']},
 js.configs.recommended,
 ...tseslint.configs.recommended,
 {languageOptions:{globals:{...globals.browser,...globals.node}}},
 {files:['src/**/*.{ts,tsx}'],plugins:{'react-hooks':reactHooks},rules:{'react-hooks/rules-of-hooks':'error','react-hooks/exhaustive-deps':'warn'}},
];

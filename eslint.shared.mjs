// Shared by every ArcheryHub project. Edit the master in archery-event-bmad/lint/shared, then run
// `node lint/sync.mjs`. Rules only, no imports: each project supplies its own plugins.

export const languageRules = {
  curly: ['error', 'multi-line'],
  eqeqeq: ['error', 'always', { null: 'ignore' }],
  'max-depth': ['error', 4],
  'max-params': ['error', 5],
  complexity: ['error', 15],
  'max-lines': ['error', { max: 500, skipBlankLines: true, skipComments: true }],
  'no-alert': 'error',
  'no-console': 'error',
  'no-debugger': 'error',
  'no-else-return': 'error',
  'no-implicit-coercion': 'error',
  'no-nested-ternary': 'error',
  'no-param-reassign': 'error',
  'no-useless-return': 'error',
  'no-var': 'error',
  'object-shorthand': 'error',
  'prefer-const': 'error',
  'prefer-template': 'error',
}

export const typescriptRules = {
  '@typescript-eslint/consistent-type-imports': 'error',
  '@typescript-eslint/explicit-module-boundary-types': 'error',
  '@typescript-eslint/no-explicit-any': 'error',
  '@typescript-eslint/no-non-null-assertion': 'error',
}

export const vueRules = {
  'vue/block-lang': ['error', { script: { lang: 'ts' } }],
  'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
  'vue/component-api-style': ['error', ['script-setup']],
  'vue/define-emits-declaration': ['error', 'type-literal'],
  'vue/define-props-declaration': ['error', 'type-based'],
  'vue/no-empty-component-block': 'error',
  'vue/no-ref-object-reactivity-loss': 'error',
  'vue/no-unused-emit-declarations': 'error',
  'vue/no-unused-refs': 'error',
  'vue/no-useless-v-bind': 'error',
  'vue/no-v-html': 'error',
  // Optional props are typed `prop?: T`; undefined is a value the type already declares.
  'vue/require-default-prop': 'off',
}

// A test may state what it knows (`rows[0]!`) and may be as long as the behaviour it lists.
export const testRules = {
  '@typescript-eslint/explicit-module-boundary-types': 'off',
  '@typescript-eslint/no-non-null-assertion': 'off',
  'max-lines': 'off',
  'max-params': 'off',
  'no-console': 'off',
  'vue/one-component-per-file': 'off',
  'vue/require-prop-types': 'off',
}

// A translation file is one long list of texts; splitting it would only hide missing keys.
export const translationRules = {
  'max-lines': 'off',
}

// Command-line scripts talk to a person through the console; the logger is what everything else calls.
export const scriptRules = {
  'no-console': 'off',
}

export const testFiles = [
  '**/__tests__/**',
  '**/tests/**',
  '**/e2e/**',
  '**/*.{spec,test}.{js,mjs,ts,mts}',
]
export const translationFiles = ['**/locales/**', '**/i18n/{de,en,vi}.ts']
export const scriptFiles = [
  '**/scripts/**',
  '**/tools/**',
  '**/*.config.{js,mjs,ts,mts}',
  '**/utils/logger.ts',
]

import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import { languageRules } from './eslint.shared.mjs'

export default defineConfig(
  { ignores: ['docs/.vitepress/cache/**', 'docs/.vitepress/dist/**'] },
  { linterOptions: { reportUnusedDisableDirectives: 'error' } },
  js.configs.recommended,
  { languageOptions: { globals: globals.node }, rules: languageRules },
  prettier,
)

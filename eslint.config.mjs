// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import prettierConfig from 'eslint-config-prettier'

export default withNuxt(
  // Your custom configs here
  {
    rules: {}
  },
  // Ensure eslint-config-prettier is loaded last, overriding previous formatting rules
  prettierConfig
)

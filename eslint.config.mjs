import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import pluginNext from '@next/eslint-plugin-next'
import eslintPluginPrettier from 'eslint-plugin-prettier'

const eslintConfig = [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: {
      '@next/next': pluginNext,
      prettier: eslintPluginPrettier,
    },
    rules: {
      ...pluginNext.configs.recommended.rules,
      ...pluginNext.configs['core-web-vitals'].rules,
      'prettier/prettier': 'error',
    },
  },
  {
    ignores: [
      '.next/*',
      'node_modules/*',
      'public/*',
      'dist/*',
      // Motor gráfico copiado tal cual de la fuente.
      'components/horizon/engine/*.js',
    ],
  },
]

export default eslintConfig

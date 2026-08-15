import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    // وحدات الـContext تصدّر المزوِّد وخطّافاته معاً — نمط React المعتاد. تقسيمها
    // إلى ملفّين لإرضاء Fast Refresh وحده يفصل الحالة عن مستهلكيها بلا مقابل،
    // فنسمح بأسماء التصدير هذه بعينها ويبقى الفحص قائماً في بقيّة الملفّات.
    files: ['src/lib/i18n.tsx', 'src/lib/navigation.tsx'],
    rules: {
      'react-refresh/only-export-components': [
        'error',
        { allowExportNames: ['useLang', 'useT', 'loc', 'useNavigation'] },
      ],
    },
  },
])

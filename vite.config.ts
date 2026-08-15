import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        // مكتبات الطرف الثالث في chunks ثابتة: تُخزَّن في كاش المتصفّح ولا يبطلها
        // أي تعديل على كود الموقع. gsap منفصلة عن react لأنها الأثقل.
        codeSplitting: {
          groups: [
            { name: 'gsap',   test: /[\\/]node_modules[\\/](gsap|@gsap|lenis)[\\/]/ },
            { name: 'react',  test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            { name: 'vendor', test: /[\\/]node_modules[\\/]/ },
          ],
        },
      },
    },
  },
})

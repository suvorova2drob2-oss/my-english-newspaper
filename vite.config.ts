import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    /**
     * Собираем один `dist/index.html` со встроенными JS/CSS — его можно открыть
     * двойным щелчком из папки (file://) без `npm run dev` / `preview`.
     */
    viteSingleFile({
      useRecommendedBuildConfig: true,
      removeViteModuleLoader: true,
      deleteInlinedFiles: true,
    }),
  ],
  /** Относительные пути + совместимость со статическим хостингом */
  base: './',
  server: {
    /** В деве фронт (:5173) и бэкенд (server/) — разные процессы; проксируем как в проде за Nginx. */
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
})

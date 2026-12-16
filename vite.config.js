import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const backend = env.BACKEND_URL || 'http://localhost:8082'

  return {
    plugins: [react()],
    server: {
      proxy: {
        // "/api/users/authenticate-user" -> "http://localhost:8082/users/authenticate-user"
        // Match "/api/" only (a key starting with ^ is a regex), so page routes
        // like "/apirunner" are still served by the app and not sent to the backend.
        '^/api/': {
          target: backend,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
  }
})

import { defineConfig ,loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//    define: {
//     'process.env': {}
//   }
// })
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  console.log('Loaded backend URL:', env.VITE_BACKEND_URL)

  return {
    plugins: [react()]
    // No need to define anything — Vite will expose all VITE_* vars
  }
})

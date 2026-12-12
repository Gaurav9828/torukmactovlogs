import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps every link relative, so the built site works at
// gaurav9828.github.io/torukmactovlogs/ or any other folder.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})

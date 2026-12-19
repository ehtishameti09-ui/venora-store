import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Vite config: React (JSX + fast refresh) and Tailwind CSS v4 via its official Vite plugin.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})

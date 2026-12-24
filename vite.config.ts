import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ['defraud-tummy-spiritual.ngrok-free.dev', '.ngrok-free.dev', '.ngrok.io'],
  },
  preview: {
    allowedHosts: ['defraud-tummy-spiritual.ngrok-free.dev', '.ngrok-free.dev', '.ngrok.io'],
  },
})

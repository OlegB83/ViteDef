import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 3000,
    open: true, // Automatically open the app in browser
    host: true, // Allow access from network
    allowedHosts: true
  }
})

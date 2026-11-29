import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import { createEnquiryHandler } from './server/enquiries.js'

function attachEnquiries(server) {
  const { handle, close } = createEnquiryHandler()
  server.middlewares.use(handle)
  server.httpServer?.once('close', close)
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'techdwar-enquiries',
      configureServer: attachEnquiries,
      configurePreviewServer: attachEnquiries,
    },
  ],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  server: {
    port: 3000,
    open: true,
    fs: {
      // Vite replaces the default list when deny is specified.
      deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml',
        '**/.git/**', '**/.techdwar-private/**', '**/enquiries.sqlite*'],
    },
  },
})

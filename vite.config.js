import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// Vite only serves admin/index.html for "/admin/" (with the slash); "/admin" would fall back
// to the home page. Redirect it in dev and preview, the way Apache does on the live site.
const adminSlash = (req, res, next) => {
  const [path, query] = req.url.split('?')
  if (path === '/admin') {
    res.statusCode = 301
    res.setHeader('Location', '/admin/' + (query ? '?' + query : ''))
    return res.end()
  }
  next()
}
const adminRedirect = {
  name: 'admin-trailing-slash',
  configureServer: (server) => { server.middlewares.use(adminSlash) },
  configurePreviewServer: (server) => { server.middlewares.use(adminSlash) },
}

// base './' lets the built site work in public_html or any subfolder on cPanel.
// Two pages: the website (index.html) and the editor (admin/index.html -> yoursite/admin/).
export default defineConfig({
  plugins: [react(), adminRedirect],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        admin: resolve(__dirname, 'admin/index.html'),
      },
    },
  },
})

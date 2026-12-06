import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The base path must match the GitHub repository name for GitHub Pages:
// https://<username>.github.io/wedding-invitation-simple/
export default defineConfig({
  plugins: [react()],
  base: '/wedding-invitation-simple/',
})

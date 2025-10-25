import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/hospital-git-actions/', // ✅ use '/' if deploying to your username.github.io
  // or '/hospital-frontend/' if deploying as a project under your repo
})

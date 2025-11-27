import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
  theme: {
    extend: {
      colors: {
        primary: '#17f700'
      },
      fontFamily: {
        sans: ['Helvetica', 'Arial', 'sans-serif'],
        itc: ['itc'],
      },
    },
  },
  
})

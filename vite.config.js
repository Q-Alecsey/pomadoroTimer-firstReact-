
import { defineConfig } from 'vite'
import path from 'path'
import react from '@vitejs/plugin-react'

export default defineConfig({
  resolve:{
      alias:{
          '@':path.resolve(__dirname, './src/utils/scss'),
          'layout':path.resolve(__dirname, 'src/layout')
      }
  },

  plugins: [react()],
})

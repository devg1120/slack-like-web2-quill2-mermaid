import  path  from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    lib: {
      entry: path.join(__dirname, '/src/lib/index.ts'),
      name: 'index',
      fileName: 'index',
    },
  },
   alias: {
      '@': path.join(__dirname, 'src/lib') 
    } 
})

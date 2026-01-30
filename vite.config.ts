
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // 使用相对路径，确保在 github.io/repo-name/ 下正常运行
  base: './',
  build: {
    outDir: 'dist',
  },
  define: {
    // 注入 API Key 环境变变
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  }
});

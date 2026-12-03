import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      'mvogus.com',
      'www.mvogus.com'
    ]
  }
});

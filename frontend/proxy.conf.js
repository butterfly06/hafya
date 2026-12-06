module.exports = {
  '/api': {
    target: process.env.API_TARGET || 'http://127.0.0.1:5002',
    secure: false,
    changeOrigin: true,
    logLevel: 'debug'
  }
};
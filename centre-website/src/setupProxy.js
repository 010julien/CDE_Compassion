const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  const proxyOptions = {
    target: 'http://localhost:3003',
    changeOrigin: true,
    secure: false,
    logLevel: 'debug',
    onProxyReq: (proxyReq, req, res) => {
      console.log(`Proxying: ${req.method} ${req.path} -> ${proxyOptions.target}${req.path}`);
    },
    onError: (err, req, res) => {
      console.error('Proxy error:', err);
      res.status(500).json({ error: 'Proxy error', details: err.message });
    }
  };

  // Proxy pour toutes les routes API
  app.use(
    [
      '/api',
      '/auth',
      '/centers',
      '/projects',
      '/donations',
      '/analytics',
      '/users',
      '/profile',
      '/settings'
    ],
    createProxyMiddleware(proxyOptions)
  );
};

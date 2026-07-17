module.exports = {
  apps: [
    {
      name: 'rekaan-app',
      script: 'server.js',
      cwd: '/home/mirno/apps/rekaan', // Assuming application directory
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      env: {
        NODE_ENV: 'production',
        PORT: 3002
      }
    }
  ]
};

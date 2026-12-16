module.exports = {
  apps: [
    {
      name: "saran-portfolio",
      script: "/home/saranobyl/server.mjs",
      interpreter: "/home/saranobyl/.nvm/versions/node/v26.15.0/bin/node",
      cwd: "/home/saranobyl/websites/saran_portfolio",
      env: {
        PORT: 3000,
        NODE_ENV: "production"
      },
      autorestart: true,
      max_restarts: 10,
      log_file: "./logs/combined.log",
      out_file: "./logs/out.log",
      error_file: "./logs/error.log"
    }
  ]
};
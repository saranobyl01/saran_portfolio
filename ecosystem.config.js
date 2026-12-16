module.exports = {
  apps: [
    {
      name: "saran-portfolio",
      script: "npx",
      args: "srvx --static .vercel/output/static .vercel/output/functions/__server.func/index.mjs",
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
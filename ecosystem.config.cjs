module.exports = {
  apps: [
    {
      name: 'bombastic',
      script: './node_modules/tsx/dist/cli.mjs',
      args: 'server/index.ts',
      interpreter: 'node',
      cwd: 'C:/xampp/htdocs/TICS/2026/6to 2da/Bombastic',
      env: {
        NODE_ENV: 'production',
        PORT: 8123,
        JWT_SECRET: 'bombastic-et20-prod-secret-2026-x9k2m8p4q7',
        DB_PATH: 'data/bomberman.db',
        ADMIN_USER: 'admin',
        ADMIN_PASS: 'Bombastic2026!',
        ADMIN_EMAIL: 'admin@bombastic.local',
      },
    },
  ],
};

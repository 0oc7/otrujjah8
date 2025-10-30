// Environment configuration for the Otrujjah application

const config = {
  development: {
    port: 3000,
    db: {
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'As120340560',
      database: process.env.DB_NAME || 'perfume_store_db'
    },
    jwtSecret: process.env.JWT_SECRET || 'otrujjah_dev_secret_key_2025',
    logLevel: 'debug'
  },
  
  production: {
    port: process.env.PORT || 3000,
    db: {
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'As120340560',
      database: process.env.DB_NAME || 'perfume_store_db'
    },
    jwtSecret: process.env.JWT_SECRET || 'otrujjah_prod_secret_key_2025',
    logLevel: 'error'
  }
};

const env = process.env.NODE_ENV || 'development';
const currentConfig = config[env];

module.exports = currentConfig;
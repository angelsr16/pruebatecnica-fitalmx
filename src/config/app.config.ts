export default () => ({
  port: parseInt(process.env.PORT) || 3000,
  database: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT),
    name: process.env.DB_NAME,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
  },
  tatum: {
    api_url: process.env.TATUM_API_URL,
    api_key: process.env.TATUM_API_KEY,
    testnet_type: process.env.TATUM_TESTNET_TYPE,
  },
});

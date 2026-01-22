// [バッドプラクティス] 秘密情報を含む設定ファイル

module.exports = {
  apiKeys: {
    openai: "sk-proj-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz",
    google: "AIzaSyC1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r",
    stripe: "sk_live_51ABC123DEF456GHI789JKL012MNO345PQR678STU"
  },
  database: {
    host: "db.example.com",
    user: "admin",
    password: "SuperSecretPassword123!",
    database: "production"
  },
  jwt: {
    secret: "my-super-secret-jwt-key-12345"
  }
};

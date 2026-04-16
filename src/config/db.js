const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database(":memory:");

db.serialize(() => {
  db.run(`
    CREATE TABLE wallets (
      client_id TEXT PRIMARY KEY,
      balance INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_id TEXT,
      type TEXT,
      amount INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_id TEXT,
      amount INTEGER,
      status TEXT,
      fulfillment_id TEXT
    )
  `);
});

module.exports = db;
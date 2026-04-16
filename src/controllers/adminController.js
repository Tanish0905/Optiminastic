const db = require("../config/db");

exports.creditWallet = (req, res) => {
  const { client_id, amount } = req.body;

  if (!client_id || amount <= 0) {
    return res.status(400).json({ error: "Invalid input" });
  }

  db.run(
    `INSERT INTO wallets (client_id, balance)
     VALUES (?, ?)
     ON CONFLICT(client_id) DO UPDATE SET balance = balance + ?`,
    [client_id, amount, amount]
  );

  db.run(
    `INSERT INTO transactions (client_id, type, amount)
     VALUES (?, 'CREDIT', ?)`,
    [client_id, amount]
  );

  res.json({ message: "Wallet credited" });
};

exports.debitWallet = (req, res) => {
  const { client_id, amount } = req.body;

  db.get(
    `SELECT balance FROM wallets WHERE client_id = ?`,
    [client_id],
    (err, row) => {
      if (!row || row.balance < amount) {
        return res.status(400).json({ error: "Insufficient balance" });
      }

      db.run(
        `UPDATE wallets SET balance = balance - ? WHERE client_id = ?`,
        [amount, client_id]
      );

      db.run(
        `INSERT INTO transactions (client_id, type, amount)
         VALUES (?, 'DEBIT', ?)`,
        [client_id, amount]
      );

      res.json({ message: "Wallet debited" });
    }
  );
};
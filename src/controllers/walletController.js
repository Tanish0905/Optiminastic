const db = require("../config/db");

exports.getBalance = (req, res) => {
  const clientId = req.clientId;

  db.get(
    `SELECT balance FROM wallets WHERE client_id = ?`,
    [clientId],
    (err, row) => {
      res.json({ balance: row?.balance || 0 });
    }
  );
};
const db = require("../config/db");
const { callFulfillmentAPI } = require("../services/fulfillmentService");

// CREATE ORDER
exports.createOrder = async (req, res) => {
  const clientId = req.clientId;
  const { amount } = req.body;

  // Validate input
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: "Invalid amount" });
  }

  // Check wallet balance
  db.get(
    `SELECT balance FROM wallets WHERE client_id = ?`,
    [clientId],
    async (err, row) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }

      if (!row || row.balance < amount) {
        return res.status(400).json({ error: "Insufficient balance" });
      }

      // Deduct balance
      db.run(
        `UPDATE wallets SET balance = balance - ? WHERE client_id = ?`,
        [amount, clientId],
        function (err) {
          if (err) {
            return res.status(500).json({ error: "Failed to update wallet" });
          }

          // Create order
          db.run(
            `INSERT INTO orders (client_id, amount, status)
             VALUES (?, ?, 'PENDING')`,
            [clientId, amount],
            async function (err) {
              if (err) {
                return res.status(500).json({ error: "Order creation failed" });
              }

              const orderId = this.lastID;

              try {
                // Call fulfillment service
                const fulfillmentId = await callFulfillmentAPI(
                  clientId,
                  orderId
                );

                // Update order success
                db.run(
                  `UPDATE orders SET status = 'SUCCESS', fulfillment_id = ? WHERE id = ?`,
                  [fulfillmentId, orderId]
                );

                return res.json({
                  message: "Order created successfully",
                  orderId,
                  fulfillmentId,
                });
              } catch (error) {
                // Mark order failed
                db.run(
                  `UPDATE orders SET status = 'FAILED' WHERE id = ?`,
                  [orderId]
                );

                return res.status(500).json({
                  error: "Fulfillment API failed",
                });
              }
            }
          );
        }
      );
    }
  );
};

// GET ORDER DETAILS
exports.getOrder = (req, res) => {
  const orderId = req.params.id;
  const clientId = req.clientId;

  db.get(
    `SELECT * FROM orders WHERE id = ? AND client_id = ?`,
    [orderId, clientId],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: "Database error" });
      }

      if (!row) {
        return res.status(404).json({ error: "Order not found" });
      }

      return res.json(row);
    }
  );
};
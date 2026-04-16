const express = require("express");
const app = express();

app.use(express.json());

app.use("/admin", require("./routes/adminRoutes"));
app.use("/orders", require("./routes/orderRoutes"));
app.use("/wallet", require("./routes/walletRoutes"));
app.get("/", (req, res) => {
    res.send("Wallet API is running 🚀");
  });
app.listen(3000, () => console.log("Server running on port 3000"));
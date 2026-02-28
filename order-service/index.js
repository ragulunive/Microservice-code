const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const orders = [
  { id: 1, userId: 1, product: "Laptop" },
  { id: 2, userId: 2, product: "Phone" }
];

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.get("/orders/:id", async (req, res) => {
  const order = orders.find(o => o.id == req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  try {
    const userResponse = await axios.get(
      `http://localhost:3001/users/${order.userId}`
    );

    res.json({
      ...order,
      user: userResponse.data
    });
  } catch (error) {
    res.status(500).json({ message: "User service unavailable" });
  }
});

app.listen(3002, () => {
  console.log("Order Service running on port 3002");
});
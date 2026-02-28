const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");


const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));


app.get("/users", async (req, res) => {
  const response = await axios.get("http://localhost:3001/users");
  res.json(response.data);
});

app.get("/orders", async (req, res) => {
  const response = await axios.get("http://localhost:3002/orders");
  res.json(response.data);
});

app.get("/orders/:id", async (req, res) => {
  const response = await axios.get(
    `http://localhost:3002/orders/${req.params.id}`
  );
  res.json(response.data);
});



app.listen(3000, () => {
  console.log("API Gateway running on port 3000");
});
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/restaurantDB")
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

// Food model
const Food = mongoose.model("Food", new mongoose.Schema({
  name: String,
  price: Number
}));

// Order model
const Order = mongoose.model("Order", new mongoose.Schema({
  customerName: String,
  foodName: String,
  price: Number
}));

// Home route
app.get("/", (req, res) => {
  res.send("Restaurant API Running");
});

// Add food
app.post("/add-food", async (req, res) => {
  await new Food(req.body).save();
  res.send("Food Added");
});

// Place order
app.post("/place-order", async (req, res) => {
  await new Order(req.body).save();
  res.send("Order Placed");
});

// View orders
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// Server start
app.listen(3000, () => {
  console.log("Server running on port 3000");
});

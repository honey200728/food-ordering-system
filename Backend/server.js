const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

const readData = () => JSON.parse(fs.readFileSync("data.json"));
const writeData = (data) => fs.writeFileSync("data.json", JSON.stringify(data, null, 2));

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const data = readData();

  const user = data.users.find(u => u.username === username && u.password === password);
  if (!user) return res.json({ message: "Invalid credentials" });

  res.json({ message: "Login successful" });
});

// SIGNUP
app.post("/signup", (req, res) => {
  const { username, password } = req.body;
  let data = readData();

  if (data.users.find(u => u.username === username)) {
    return res.json({ message: "User already exists" });
  }

  data.users.push({ username, password });
  writeData(data);

  res.json({ message: "Signup successful" });
});

// GET CATEGORIES
app.get("/categories", (req, res) => {
  res.json(readData().categories);
});

// PLACE ORDER
app.post("/order", (req, res) => {
  let data = readData();

  data.orders.push({
    items: req.body,
    date: new Date().toLocaleString()
  });

  writeData(data);

  res.json({ message: "Order placed successfully" });
});

// GET ORDER HISTORY
app.get("/orders", (req, res) => {
  res.json(readData().orders);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
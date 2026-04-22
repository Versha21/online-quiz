const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const FILE = "./users.json";

// read users
function getUsers() {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE, "utf-8"));
}

// save users
function saveUsers(users) {
  fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
}

// SIGNUP
app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  let users = getUsers();

  const exists = users.find(u => u.username === username);
  if (exists) return res.json({ message: "User already exists ❌" });

  users.push({ username, password });
  saveUsers(users);

  res.json({ message: "Signup successful ✅" });
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  let users = getUsers();

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) return res.json({ message: "Invalid credentials ❌" });

  res.json({ message: "Login successful ✅" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();


app.use(express.json());
app.use(helmet());



app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

// DDoS protection
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// Simulated database (for assignment)
let users = [];
let transactions = [];

const SECRET = "super_secure_key";

// ========================
// INPUT VALIDATION (WHITELIST)
// ========================
function validateRegister(data) {
  const nameRegex = /^[A-Za-z ]{2,50}$/;
  const accountRegex = /^[0-9]{8,12}$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  return (
    nameRegex.test(data.name) &&
    accountRegex.test(data.account) &&
    passwordRegex.test(data.password)
  );
}

// ========================
// REGISTER
// ========================
app.post("/register", async (req, res) => {
  const { name, account, password } = req.body;

  if (!validateRegister(req.body)) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  users.push({
    name,
    account,
    password: hashedPassword
  });

  res.json({ message: "User registered securely" });
});

// ========================
// LOGIN
// ========================
app.post("/login", async (req, res) => {
  const { account, password } = req.body;

  const user = users.find(u => u.account === account);
  if (!user) return res.status(400).json({ message: "User not found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: "Invalid password" });

  const token = jwt.sign({ account }, SECRET, { expiresIn: "1h" });

  res.json({ token });
});

// ========================
// PAYMENT (SECURE ENDPOINT)
// ========================
app.post("/payment", (req, res) => {
  const { amount, currency, swift } = req.body;

  const amountRegex = /^\d+(\.\d{1,2})?$/;
  const swiftRegex = /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/

  if (!amountRegex.test(amount)) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  if (!swiftRegex.test(swift)) {
    return res.status(400).json({ message: "Invalid SWIFT code" });
  }

  transactions.push({
    amount,
    currency,
    swift,
    status: "PENDING"
  });

  res.json({ message: "Payment submitted securely" });
});

app.post("/verify/:index", (req, res) => {
  const index = req.params.index;

  if (!transactions[index]) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  transactions[index].status = "VERIFIED";

  res.json({ message: "Transaction verified" });
});

app.post("/send/:index", (req, res) => {
  const index = req.params.index;

  if (!transactions[index]) {
    return res.status(404).json({ message: "Transaction not found" });
  }

  transactions[index].status = "SENT TO SWIFT";

  res.json({ message: "Sent to SWIFT successfully" });
});

app.get("/transactions", (req, res) => {
  res.json(transactions);
});

// ========================
// START SERVER
// ========================
app.get("/transactions", (req, res) => {
  res.json(transactions);
});

app.listen(5000, () => {
  console.log("Secure backend running on port 5000");
});
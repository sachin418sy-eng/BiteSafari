const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;
const DB_PATH = path.join(__dirname, "db.json");

// ------------------
// Helpers
// ------------------
function readDB() {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function makeId(prefix = "ID") {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

// ------------------
// Health check
// ------------------
app.get("/", (req, res) => {
  res.json({ success: true, message: "✅ BiteSafari JSON Backend Running" });
});

// ======================================================
// ✅ ORDERS API
// ======================================================

// ✅ GET all orders
app.get("/api/orders", (req, res) => {
  const db = readDB();
  const orders = db.orders.sort((a, b) => b.createdAt - a.createdAt);
  res.json({ success: true, orders });
});

// ✅ POST create order (Customer app will call this)
app.post("/api/orders", (req, res) => {
  const { customerName, customerPhone, items, total } = req.body;

  if (!customerName || !customerPhone || !items || !total) {
    return res
      .status(400)
      .json({ success: false, message: "Missing fields" });
  }

  const db = readDB();

  const newOrder = {
    _id: makeId("MONGOLESS"), // fake mongo id
    orderId: makeId("ORD"),
    customerName,
    customerPhone,
    items,
    total,
    status: "New",
    createdAt: Date.now(),
  };

  db.orders.unshift(newOrder);
  writeDB(db);

  res.json({ success: true, order: newOrder });
});

// ✅ PATCH order status
app.patch("/api/orders/:id/status", (req, res) => {
  const { status } = req.body;

  const allowed = ["New", "Accepted", "Rejected", "Preparing", "Ready", "Picked"];
  if (!allowed.includes(status)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid status" });
  }

  const db = readDB();
  const idx = db.orders.findIndex((o) => o._id === req.params.id);

  if (idx === -1) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }

  db.orders[idx].status = status;
  writeDB(db);

  res.json({ success: true, order: db.orders[idx] });
});

// ======================================================
// ✅ MENU API
// ======================================================

// ✅ GET menu items
app.get("/api/menu", (req, res) => {
  const db = readDB();
  res.json({ success: true, items: db.menu });
});

// ✅ POST add menu item
app.post("/api/menu", (req, res) => {
  const { name, price, category } = req.body;

  if (!name || price === undefined) {
    return res
      .status(400)
      .json({ success: false, message: "Name & Price required" });
  }

  const db = readDB();

  const item = {
    _id: makeId("MENU"),
    name,
    price: Number(price),
    category: category || "General",
    isAvailable: true,
    createdAt: Date.now(),
  };

  db.menu.unshift(item);
  writeDB(db);

  res.json({ success: true, item });
});

// ✅ PUT edit menu item
app.put("/api/menu/:id", (req, res) => {
  const { name, price, category, isAvailable } = req.body;

  const db = readDB();
  const idx = db.menu.findIndex((m) => m._id === req.params.id);

  if (idx === -1) {
    return res.status(404).json({ success: false, message: "Item not found" });
  }

  db.menu[idx] = {
    ...db.menu[idx],
    name: name ?? db.menu[idx].name,
    price: price !== undefined ? Number(price) : db.menu[idx].price,
    category: category ?? db.menu[idx].category,
    isAvailable: isAvailable ?? db.menu[idx].isAvailable,
  };

  writeDB(db);
  res.json({ success: true, item: db.menu[idx] });
});

// ✅ DELETE menu item
app.delete("/api/menu/:id", (req, res) => {
  const db = readDB();
  const before = db.menu.length;
  db.menu = db.menu.filter((m) => m._id !== req.params.id);

  if (db.menu.length === before) {
    return res.status(404).json({ success: false, message: "Item not found" });
  }

  writeDB(db);
  res.json({ success: true, message: "Deleted" });
});

app.listen(PORT, () => {
  console.log(`✅ JSON Backend running on http://localhost:${PORT}`);
});

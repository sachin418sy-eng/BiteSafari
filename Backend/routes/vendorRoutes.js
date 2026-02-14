const express = require("express");
const jwt = require("jsonwebtoken");

const Vendor = require("../models/Vendor");
const Food = require("../models/Food");
const Order = require("../models/Order");
const vendorAuth = require("../middleware/vendorAuth");

const router = express.Router();

// ✅ TEMP OTP STORE (for demo)
const otpStore = new Map(); // phone -> otp

// ✅ Send OTP
router.post("/send-otp", async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone || phone.length !== 10) {
      return res.json({ success: false, message: "Invalid phone" });
    }

    // demo OTP
    const otp = "123456";
    otpStore.set(phone, otp);

    console.log("✅ Vendor OTP:", phone, otp);

    return res.json({ success: true, message: "OTP sent (demo = 123456)" });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});

// ✅ Verify OTP
router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, otp } = req.body;

    const savedOtp = otpStore.get(phone);

    if (!savedOtp || otp !== savedOtp) {
      return res.json({ success: false, message: "Invalid OTP" });
    }

    let vendor = await Vendor.findOne({ phone });

    const vendorExists = !!vendor;

    // ✅ token always created after otp verify
    const token = jwt.sign(
      { vendorId: vendor ? vendor._id : "NEW_VENDOR", phone },
      "VENDOR_SECRET_KEY",
      { expiresIn: "30d" }
    );

    return res.json({
      success: true,
      token,
      vendorExists,
      vendor,
    });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});

// ✅ Register Vendor (only after OTP verified)
router.post("/register", vendorAuth, async (req, res) => {
  try {
    const { phone, name, shopName, address } = req.body;

    let vendor = await Vendor.findOne({ phone });

    if (!vendor) {
      vendor = await Vendor.create({
        phone,
        name,
        shopName,
        address,
      });
    } else {
      vendor.name = name;
      vendor.shopName = shopName;
      vendor.address = address;
      await vendor.save();
    }

    return res.json({ success: true, vendor });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});

// ✅ GET Vendor Foods
router.get("/foods", vendorAuth, async (req, res) => {
  try {
    // vendorId may be NEW_VENDOR if not registered
    const vendor = await Vendor.findOne({ phone: req.phone });
    if (!vendor) return res.json({ success: true, foods: [] });

    const foods = await Food.find({ vendorId: vendor._id }).sort({ createdAt: -1 });
    return res.json({ success: true, foods });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});

// ✅ ADD Food
router.post("/foods", vendorAuth, async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ phone: req.phone });
    if (!vendor) return res.json({ success: false, message: "Vendor not registered" });

    const { name, price, category, image } = req.body;

    if (!name || !price) {
      return res.json({ success: false, message: "Name & price required" });
    }

    const food = await Food.create({
      vendorId: vendor._id,
      name,
      price,
      category,
      image,
    });

    return res.json({ success: true, food });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});

// ✅ UPDATE Food
router.put("/foods/:foodId", vendorAuth, async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ phone: req.phone });
    if (!vendor) return res.json({ success: false, message: "Vendor not registered" });

    const { foodId } = req.params;
    const { name, price, category, image } = req.body;

    const updated = await Food.findOneAndUpdate(
      { _id: foodId, vendorId: vendor._id },
      { name, price, category, image },
      { new: true }
    );

    if (!updated) return res.json({ success: false, message: "Food not found" });

    return res.json({ success: true, food: updated });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});

// ✅ DELETE Food
router.delete("/foods/:foodId", vendorAuth, async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ phone: req.phone });
    if (!vendor) return res.json({ success: false, message: "Vendor not registered" });

    const { foodId } = req.params;

    const deleted = await Food.findOneAndDelete({ _id: foodId, vendorId: vendor._id });

    if (!deleted) return res.json({ success: false, message: "Food not found" });

    return res.json({ success: true });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});

// ✅ GET Vendor Orders
router.get("/orders", vendorAuth, async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ phone: req.phone });
    if (!vendor) return res.json({ success: true, orders: [] });

    const orders = await Order.find({ vendorId: vendor._id }).sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});

// ✅ UPDATE order status
router.patch("/orders/:orderId/status", vendorAuth, async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ phone: req.phone });
    if (!vendor) return res.json({ success: false, message: "Vendor not registered" });

    const { orderId } = req.params;
    const { status } = req.body;

    const updated = await Order.findOneAndUpdate(
      { _id: orderId, vendorId: vendor._id },
      { status },
      { new: true }
    );

    if (!updated) return res.json({ success: false, message: "Order not found" });

    return res.json({ success: true, order: updated });
  } catch (err) {
    return res.json({ success: false, message: "Server error" });
  }
});
// ✅ CREATE DEMO ORDERS (for testing vendor app)
router.post("/demo-orders", vendorAuth, async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ phone: req.phone });
    if (!vendor) {
      return res.json({ success: false, message: "Vendor not registered" });
    }

    const demoOrders = [
      {
        vendorId: vendor._id,
        customerName: "Rahul",
        totalPrice: 180,
        status: "Pending",
        items: [
          { name: "Pani Puri", qty: 2, price: 40 },
          { name: "Samosa", qty: 3, price: 20 },
        ],
      },
      {
        vendorId: vendor._id,
        customerName: "Amit",
        totalPrice: 250,
        status: "Accepted",
        items: [{ name: "Chowmein", qty: 1, price: 120 }],
      },
      {
        vendorId: vendor._id,
        customerName: "Sneha",
        totalPrice: 320,
        status: "Preparing",
        items: [
          { name: "Burger", qty: 2, price: 80 },
          { name: "Cold Drink", qty: 2, price: 40 },
        ],
      },
    ];

    await Order.insertMany(demoOrders);

    return res.json({
      success: true,
      message: "✅ Demo orders created!",
    });
  } catch (err) {
    console.log("demo-orders error:", err.message);
    return res.json({ success: false, message: "Server error" });
  }
});

module.exports = router;

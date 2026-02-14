const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  try {
    const {
      items,
      address_id,
      payment_method,
      items_total,
      delivery_fee,
      tip,
      grand_total,
    } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ message: "No items in order" });
    }

    const order = await Order.create({
      user_id: req.user.id, // from auth middleware
      address_id,
      items,
      payment_method,
      payment_status: payment_method === "cod" ? "paid" : "pending",
      items_total,
      delivery_fee,
      tip: tip || 0,
      grand_total,
    });

    res.status(201).json({
      success: true,
      order_id: order._id,
      message: "Order placed successfully",
    });
  } catch (error) {
    console.error("Order error:", error);
    res.status(500).json({ message: "Order failed" });
  }
};

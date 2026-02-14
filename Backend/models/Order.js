const mongoose = require("mongoose");

const OrderItemSchema = new mongoose.Schema({
  food_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Food",
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
});

const OrderSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    address_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Address",
      required: true,
    },

    items: [OrderItemSchema],

    payment_method: {
      type: String,
      enum: ["cod", "upi", "online"],
      required: true,
    },

    payment_status: {
      type: String,
      enum: ["paid", "pending", "failed"],
      default: "pending",
    },

    order_status: {
      type: String,
      enum: ["placed", "accepted", "preparing", "picked", "delivered"],
      default: "placed",
    },

    items_total: Number,
    delivery_fee: Number,
    tip: Number,
    grand_total: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);

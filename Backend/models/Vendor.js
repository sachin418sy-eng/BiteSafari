const mongoose = require("mongoose");

const VendorSchema = new mongoose.Schema(
  {
    phone: { type: String, unique: true, required: true },
    name: { type: String, default: "" },
    shopName: { type: String, default: "" },
    address: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vendor", VendorSchema);

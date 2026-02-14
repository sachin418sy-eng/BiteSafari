const jwt = require("jsonwebtoken");

function vendorAuth(req, res, next) {
  try {
    const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.split(" ")[1] : null;

    if (!token) {
      return res.status(401).json({ success: false, message: "No token" });
    }

    const decoded = jwt.verify(token, "VENDOR_SECRET_KEY");
    req.vendorId = decoded.vendorId;
    req.phone = decoded.phone;

    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
}

module.exports = vendorAuth;

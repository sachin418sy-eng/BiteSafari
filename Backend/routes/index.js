const express = require("express");
const router = express.Router();

router.use(require("./orderRoutes"));

module.exports = router;

const express = require("express");
const router = express.Router();

router.get("/test", (req, res) => {
  res.send("TEST ROUTE OK");
});

module.exports = router;

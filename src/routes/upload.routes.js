const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload.middleware");
const authMiddleware = require("../middlewares/auth.middleware");

router.post(
  "/upload",
  authMiddleware,
  upload.single("image"),
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "File tidak terkirim" });
    }

    res.json({
      message: "Upload success",
      file: req.file.filename,
      url: `/uploads/${req.file.filename}`,
    });
  }
);

module.exports = router;

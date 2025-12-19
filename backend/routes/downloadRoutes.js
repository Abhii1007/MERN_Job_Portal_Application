const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

router.get("/resume/:file", (req, res) => {
  const address = path.join(__dirname, `../public/resume/${req.params.file}`);
  console.log("Download resume request for:", req.params.file);
  console.log("Full path:", address);
  fs.access(address, fs.F_OK, (err) => {
    if (err) {
      console.log("File not found:", address);
      res.status(404).json({
        message: "File not found",
      });
      return;
    }
    console.log("Sending file:", address);
    res.sendFile(address);
  });
});

router.get("/profile/:file", (req, res) => {
  const address = path.join(__dirname, `../public/profile/${req.params.file}`);
  fs.access(address, fs.F_OK, (err) => {
    if (err) {
      res.status(404).json({
        message: "File not found",
      });
      return;
    }
    res.sendFile(address);
  });
});

router.get("/logo/:file", (req, res) => {
  const address = path.join(__dirname, `../public/logo/${req.params.file}`);
  fs.access(address, fs.F_OK, (err) => {
    if (err) {
      res.status(404).json({
        message: "File not found",
      });
      return;
    }
    res.sendFile(address);
  });
});

module.exports = router;

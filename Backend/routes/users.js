const express = require("express");
const { User } = require("../models");
const router = express.Router();

router.get("/users", async (req, res) => {
  try {;

    const users = await User.findAll();

    res.json({
      messgae: "User Fetched successfully!",
      data:users,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;

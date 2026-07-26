const express = require("express");
const router = express.Router();
const verifyAdminToken = require("../middleware/verifyAdminToken");

const {
  registerUser,
  loginUser,
  loginAdmin,
  getAllUsers,
  getRecommendations,
  deleteUser,
} = require("./user.controller");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.post("/admin", loginAdmin);
router.post("/admin/register", registerUser);

router.get("/users", verifyAdminToken, getAllUsers);

router.delete("/users/:id", verifyAdminToken, deleteUser);

router.get("/:id/recommendations", getRecommendations);

module.exports = router;
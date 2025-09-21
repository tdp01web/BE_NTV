// routes/user/userRoutes.js
const express = require("express");
const router = express.Router();
const {
  createUser,
  loginUserCtrl,
  handleRefreshToken,
  logout,
  getAllUsers,
  getUser,
  updateUser,
  toggleBlockUser,
  updatePassword,
  forgotPasswordToken,
  resetPassword,
} = require("../../controller/user/userCtrl");

const {
  authMiddleware,
  isAdmin,
} = require("../../middlewares/authMiddlewares");

// Public routes
router.post("/register", createUser); // Đăng ký
router.post("/login", loginUserCtrl); // Đăng nhập
router.get("/refresh-token", handleRefreshToken); // Lấy access token mới
router.get("/logout", logout); // Đăng xuất
router.post("/forgot-password", forgotPasswordToken); // Quên mật khẩu
router.put("/reset-password/:token", resetPassword); // Đặt lại mật khẩu

// Protected routes
router.get("/all-users", authMiddleware, isAdmin, getAllUsers); // Lấy danh sách người dùng (chỉ admin)
router.get("/:id", authMiddleware, getUser); // Lấy thông tin người dùng
router.put("/update", authMiddleware, updateUser); // Cập nhật thông tin người dùng
router.put("/block/:id", authMiddleware, isAdmin, toggleBlockUser); // Khoá/mở khoá tài khoản
router.put("/password/update", authMiddleware, updatePassword); // Đổi mật khẩu

module.exports = router;

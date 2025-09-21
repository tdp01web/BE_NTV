// controllers/user.controller.js
const User = require("../../models/userModel");
const asyncHandler = require("express-async-handler");
const validateMongoDbId = require("../../utils/validateMongodbId");
const generateToken = require("../../config/jwtToken");
const { generateRefreshToken } = require("../../config/refreshtoken");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const sendEmail = require("../../utils/sendEmail");

// Register
const createUser = asyncHandler(async (req, res) => {
  const { email, mobile } = req.body;

  const existingEmail = await User.findOne({ email });
  if (existingEmail) throw new Error("Email đã tồn tại");

  const existingMobile = await User.findOne({ mobile });
  if (existingMobile) throw new Error("Số điện thoại đã tồn tại");

  const newUser = await User.create(req.body);
  res.json(newUser);
});

// Login
const loginUserCtrl = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) throw new Error("Tài khoản không tồn tại");

  if (user.isBlocked) throw new Error("Tài khoản đã bị khóa");

  if (await user.isPasswordMatched(password)) {
    const refreshToken = generateRefreshToken(user._id);
    await User.findByIdAndUpdate(user._id, { refreshToken });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 3 * 24 * 60 * 60 * 1000, // 3 ngày
    });

    res.json({
      _id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      mobile: user.mobile,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    throw new Error("Sai mật khẩu");
  }
});

// Refresh Token
const handleRefreshToken = asyncHandler(async (req, res) => {
  const cookie = req.cookies;
  if (!cookie?.refreshToken) throw new Error("Không có refresh token");

  const refreshToken = cookie.refreshToken;
  const user = await User.findOne({ refreshToken });
  if (!user) throw new Error("Refresh token không hợp lệ");

  jwt.verify(refreshToken, process.env.JWT_SECRET, (err, decoded) => {
    if (err || user._id.toString() !== decoded.id) {
      throw new Error("Token không hợp lệ");
    }
    const accessToken = generateToken(user._id);
    res.json({ accessToken });
  });
});

// Logout
const logout = asyncHandler(async (req, res) => {
  const cookie = req.cookies;
  const refreshToken = cookie?.refreshToken;
  if (!refreshToken) return res.sendStatus(204);

  await User.findOneAndUpdate({ refreshToken }, { refreshToken: "" });
  res.clearCookie("refreshToken", { httpOnly: true });
  return res.sendStatus(204);
});

// // Get all users
// const getAllUsers = asyncHandler(async (req, res) => {
//   const users = await User.find();
//   res.json(users);
// });

// Get a user
const getUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  validateMongoDbId(id);
  const user = await User.findById(id);
  res.json(user);
});

const getAllUsers = asyncHandler(async (req, res) => {
  try {
    const getUsers = await User.find();
    res.json(getUsers);
  } catch (error) {
    throw new Error(error);
  }
});

// Update user
const updateUser = asyncHandler(async (req, res) => {
  const { id } = req.user;
  validateMongoDbId(id);

  const updatedUser = await User.findByIdAndUpdate(
    id,
    { ...req.body },
    { new: true }
  );

  res.json(updatedUser);
});

// Toggle block
const toggleBlockUser = asyncHandler(async (req, res) => {
  const { id } = req.params;
  validateMongoDbId(id);

  const user = await User.findById(id);
  if (!user) throw new Error("Người dùng không tồn tại");

  user.isBlocked = !user.isBlocked;
  await user.save();

  res.json({
    message: user.isBlocked ? "Đã khóa tài khoản" : "Đã mở khóa tài khoản",
  });
});

// Update password
const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const { id } = req.user;
  validateMongoDbId(id);

  const user = await User.findById(id);
  if (!user) throw new Error("Không tìm thấy người dùng");

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) throw new Error("Mật khẩu hiện tại không đúng");

  user.password = newPassword;
  await user.save();
  res.json({ message: "Cập nhật mật khẩu thành công" });
});

// Forgot password
const forgotPasswordToken = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) throw new Error("Email không tồn tại");

  const token = await user.createPasswordResetToken();
  await user.save();

  const resetURL = `http://localhost:5173/forgot-password/${token}`;
  await sendEmail({
    to: email,
    subject: "Reset mật khẩu",
    text: `Truy cập link sau để đặt lại mật khẩu: ${resetURL}`,
  });

  res.json({ message: "Email đặt lại mật khẩu đã được gửi" });
});

// Reset password
const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  });

  if (!user) throw new Error("Token không hợp lệ hoặc đã hết hạn");

  user.password = password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  res.json({ message: "Đặt lại mật khẩu thành công" });
});

module.exports = {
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
};

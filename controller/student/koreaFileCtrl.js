const Student = require("../../models/studentModel");
const KoreaFileItem = require("../../models/koreaModel");
const asyncHandler = require("express-async-handler");

// Lấy tất cả giấy tờ theo studentId
exports.getFilesByStudent = asyncHandler(async (req, res) => {
  const files = await KoreaFileItem.find({ student: req.params.studentId });
  res.json(files);
});

// Cập nhật trạng thái, ghi chú hoặc file
exports.updateFileItem = asyncHandler(async (req, res) => {
  const fileItem = await KoreaFileItem.findById(req.params.id);
  if (!fileItem) {
    return res.status(404).json({ message: "Không tìm thấy giấy tờ" });
  }

  Object.assign(fileItem, req.body);
  await fileItem.save();

  res.json({ message: "Cập nhật giấy tờ thành công", data: fileItem });
});

// Xoá một giấy tờ (hiếm khi dùng)
exports.deleteFileItem = asyncHandler(async (req, res) => {
  const fileItem = await KoreaFileItem.findById(req.params.id);
  if (!fileItem) {
    return res.status(404).json({ message: "Không tìm thấy giấy tờ" });
  }

  await fileItem.deleteOne();
  res.json({ message: "Xoá giấy tờ thành công" });
});

const asyncHandler = require("express-async-handler");
const {
  cloudinaryUploadBuffer,
  cloudinaryDeleteImg,
} = require("../../utils/cloudinary");

// Upload ảnh
const uploadImagesToCloudinary = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0)
    throw new Error("Không có file nào được upload");

  const uploads = await Promise.all(
    req.files.map((file) =>
      cloudinaryUploadBuffer(file.buffer, "documents/images", "image")
    )
  );

  res.status(200).json({ images: uploads });
});

// Upload PDF
const uploadPdfsToCloudinary = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0)
    throw new Error("Không có file PDF nào được upload");

  const uploads = await Promise.all(
    req.files.map((file) =>
      cloudinaryUploadBuffer(file.buffer, "documents/pdfs", "auto")
    )
  );

  res.status(200).json({ pdfs: uploads });
});

// Xoá file
const deleteFileFromCloudinary = asyncHandler(async (req, res) => {
  const { publicId, type } = req.body; // type: 'image' | 'raw'
  if (!publicId) throw new Error("Thiếu public_id");

  const result = await cloudinaryDeleteImg(publicId, type || "auto");
  res.status(200).json({ deleted: result });
});

module.exports = {
  uploadImagesToCloudinary,
  uploadPdfsToCloudinary,
  deleteFileFromCloudinary,
};

const multer = require("multer");

const memoryStorage = multer.memoryStorage();

const uploadMemoryImages = multer({
  storage: memoryStorage,
  limits: { fileSize: 1 * 1024 * 1024 }, // 1MB cho ảnh
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image")) cb(null, true);
    else cb(new Error("Chỉ chấp nhận file ảnh"), false);
  },
});

const uploadMemoryPDFs = multer({
  storage: memoryStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB cho PDF
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") cb(null, true);
    else cb(new Error("Chỉ chấp nhận file PDF"), false);
  },
});

module.exports = {
  uploadMemoryImages,
  uploadMemoryPDFs,
};

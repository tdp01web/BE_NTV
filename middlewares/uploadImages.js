const multer = require("multer");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs").promises;

// Ensure directories exist (images & pdfs)
const ensureDirExists = async (dirPath) => {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (error) {
    console.error("Error creating directory:", error);
  }
};

// ==== IMAGE UPLOAD SETUP ====
const imageStoragePath = path.join(__dirname, "../public/images/");
ensureDirExists(imageStoragePath);

const imageStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, imageStoragePath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + ".jpeg");
  },
});

const imageFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image")) {
    cb(null, true);
  } else {
    cb({ message: "Chỉ hỗ trợ định dạng ảnh." }, false);
  }
};

const uploadDocumentImages = multer({
  storage: imageStorage,
  fileFilter: imageFilter,
  limits: { fileSize: 1 * 1024 * 1024 }, // 1MB
});

const resizeDocumentImages = async (req, res, next) => {
  if (!req.files) return next();

  try {
    await Promise.all(
      req.files.map(async (file) => {
        const newPath = `public/images/resized/${file.filename}`;

        await sharp(file.path)
          .resize(300, 300)
          .toFormat("jpeg")
          .jpeg({ quality: 90 })
          .toFile(newPath);

        // Delay 300ms rồi mới xóa file, bọc trong Promise riêng
        setTimeout(async () => {
          try {
            await fs.access(file.path); // Check if file exists
            await fs.unlink(file.path); // Delete file
          } catch (unlinkErr) {
            console.warn(
              `⚠️ Không thể xóa file ${file.path}:`,
              unlinkErr.message
            );
          }
        }, 300);
      })
    );
  } catch (err) {
    console.error("❌ Lỗi khi resize ảnh:", err.message);
  }

  next();
};

// ==== PDF UPLOAD SETUP ====
const pdfStoragePath = path.join(__dirname, "../public/documents/");
ensureDirExists(pdfStoragePath);

const pdfStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, pdfStoragePath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)
    );
  },
});

const pdfFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb({ message: "Chỉ chấp nhận file PDF." }, false);
  }
};

const uploadDocumentPdfs = multer({
  storage: pdfStorage,
  fileFilter: pdfFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
});

module.exports = {
  uploadDocumentImages,
  resizeDocumentImages,
  uploadDocumentPdfs,
};

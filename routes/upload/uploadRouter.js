const express = require("express");
const {
  uploadImagesToCloudinary,
  uploadPdfsToCloudinary,
  deleteFileFromCloudinary,
} = require("../../controller/upload/uploadCtl");

const {
  uploadMemoryImages,
  uploadMemoryPDFs,
} = require("../../middlewares/uploadMemory");
const {
  authMiddleware,
  isAdmin,
} = require("../../middlewares/authMiddlewares");

const router = express.Router();

router.post(
  "/upload-images",
  authMiddleware,
  uploadMemoryImages.array("images", 10),
  uploadImagesToCloudinary
);

router.post(
  "/upload-pdfs",
  authMiddleware,
  uploadMemoryPDFs.array("pdfs", 5),
  uploadPdfsToCloudinary
);

router.delete("/delete", authMiddleware, isAdmin, deleteFileFromCloudinary);

module.exports = router;

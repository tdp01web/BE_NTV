const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.SECRET_KEY,
});

// Upload từ Buffer (ảnh hoặc PDF)
const cloudinaryUploadBuffer = async (
  fileBuffer,
  folder = "uploads",
  resourceType = "auto" // để Cloudinary tự xác định loại file (PDF vẫn đúng)
) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve({
          url: result.secure_url,
          public_id: result.public_id,
          resource_type: result.resource_type, // thêm dòng này nếu muốn debug
          format: result.format,
        });
      }
    );
    stream.end(fileBuffer);
  });
};

// Xoá file
const cloudinaryDeleteImg = async (publicId, resourceType = "image") => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader.destroy(
      publicId,
      { resource_type: resourceType },
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

module.exports = {
  cloudinaryUploadBuffer,
  cloudinaryDeleteImg,
};

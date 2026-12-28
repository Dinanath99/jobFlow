// Multer already supplies the bytes and content type for Cloudinary.
module.exports = function getDataUri(file) {
  if (!file?.buffer || !/^[\w.+-]+\/[\w.+-]+$/.test(file.mimetype)) {
    throw new Error("Invalid upload");
  }
  return { content: `data:${file.mimetype};base64,${file.buffer.toString("base64")}` };
};

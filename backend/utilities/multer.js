import multer from "multer";

const storage = multer.memoryStorage();

const uploadEmployeeFiles = multer({ storage }).fields([
  { name: "photo", maxCount: 1 },
  { name: "document", maxCount: 1 },
]);

const uploadAdminPhoto = multer({ storage }).fields([
  { name: "photo", maxCount: 1 },
]);

const uploadEmployeePhoto = multer({ storage }).fields([
  { name: "photo", maxCount: 1 },
]);

export { uploadAdminPhoto };

export { uploadEmployeeFiles };
export {uploadEmployeePhoto}

const multer = require("multer");

const storage = multer.memoryStorage();

exports.singleUpload = multer({ storage }).single("file");
exports.multiUpload = multer({ storage }).array("file", 4);

// export default singleUpload;

const multer = require('multer');
const path = require('path');
const storage = multer.diskStorage({ destination: path.join(__dirname, '../uploads'), filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`) });
module.exports = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter: (req, file, cb) => cb(null, /^image\//.test(file.mimetype)) });

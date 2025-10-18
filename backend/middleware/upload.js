const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploaddir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploaddir)) fs.mkdirSync(uploaddir);

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploaddir);
    },
    filename: function (req, file, cb) {
        const ext = path.extname(file.originalname);
        const name = Date.now() + '-' + Math.round(Math.random * 1E9) + ext;
        cb(null, name);
    }
})

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('only images files are allowed'), false);
}

const upload = multer({ storage, fileFilter, limits: 2 * 1024 * 1024 })

module.exports = upload;
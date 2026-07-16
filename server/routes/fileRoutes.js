const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const multer = require("multer");

const {
    uploadFile,
    getFiles,
    downloadFile,
    deleteFile
} = require("../controllers/fileController");




const storage = multer.diskStorage({

    destination: function(req, file, cb){
        cb(null, "uploads/");
    },


    filename: function(req, file, cb){
        cb(null, Date.now() + "-" + file.originalname);
    }

});


const upload = multer({
    storage: storage
});


router.post(
    "/upload",
    authMiddleware,
    upload.single("file"),
    uploadFile
);

router.get(
    "/files",
    authMiddleware,
    getFiles
);

router.get(
    "/download/:id",
    authMiddleware,
    downloadFile
);

router.delete(
    "/delete/:id",
    authMiddleware,
    deleteFile
);

module.exports = router;
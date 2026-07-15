const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const multer = require("multer");

const { uploadFile } = require("../controllers/fileController");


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


module.exports = router;
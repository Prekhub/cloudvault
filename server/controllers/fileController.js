const db = require("../config/db");

const uploadFile = (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded"
        });
    }


    const user_id = req.user.id;

    const filename = req.file.originalname;
    const filepath = req.file.path;


    const query =
        "INSERT INTO files (user_id, filename, filepath) VALUES (?, ?, ?)";


    db.query(
        query,
        [user_id, filename, filepath],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });
            }


            res.json({
                message: "File uploaded successfully!",
                fileId: result.insertId
            });

        }
    );

};


module.exports = { uploadFile };
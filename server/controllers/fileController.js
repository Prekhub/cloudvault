const db = require("../config/db");
const fs = require("fs");
console.log("Server restarted!");

const uploadFile = (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded"
        });
    }

    const user_id = req.user.id;
    const filename = req.file.originalname;
    const filepath = req.file.path;
    const size = req.file.size;

    const query =
        "INSERT INTO files (user_id, filename, filepath, size) VALUES (?, ?, ?, ?)";

    db.query(
        query,
        [user_id, filename, filepath, size],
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

    });

};

const getFiles = (req, res) => {

    const user_id = req.user.id;

    const query =
        "SELECT * FROM files WHERE user_id = ? ORDER BY uploaded_at DESC";

    db.query(query, [user_id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err.message
            });
        }

        res.json(results);

    });

};

const downloadFile = (req, res) => {

    const user_id = req.user.id;
    const fileId = req.params.id;

    const query =
        "SELECT * FROM files WHERE id = ? AND user_id = ?";

    db.query(query, [fileId, user_id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        const file = results[0];

        res.download(file.filepath, file.filename);

    });

};

const deleteFile = (req, res) => {

    const user_id = req.user.id;
    const fileId = req.params.id;

    const query =
        "SELECT * FROM files WHERE id = ? AND user_id = ?";

    db.query(query, [fileId, user_id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "File not found"
            });
        }

        // Save the file information before deleting the database record
        const file = results[0];

        const deleteQuery =
            "DELETE FROM files WHERE id = ?";

        db.query(deleteQuery, [fileId], (err) => {

            if (err) {
                return res.status(500).json({
                    message: "Delete failed"
                });
            }

            fs.unlink(file.filepath, (unlinkErr) => {

                if (unlinkErr) {
                    console.log("Could not delete physical file:", unlinkErr.message);
                }

                res.json({
                    message: "File deleted successfully!"
                });

            });

        });

    });

};

module.exports = {
    uploadFile,
    getFiles,
    downloadFile,
    deleteFile
};
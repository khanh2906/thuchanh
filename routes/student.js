const express = require("express");
const router = express.Router();

const db = require("../db");
router.get("/", (req, res) => {

    db.query(
        "SELECT * FROM student",
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );

});
router.post("/", (req, res) => {

    const { student_id, student_name, email } = req.body;

    db.query(
        "INSERT INTO student VALUES (?, ?, ?)",
        [student_id, student_name, email],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Thêm sinh viên thành công"
            });

        }
    );

});
module.exports = router;

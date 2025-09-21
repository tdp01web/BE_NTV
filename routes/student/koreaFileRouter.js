const express = require("express");
const router = express.Router();
const fileController = require("../../controller/student/koreaFileCtrl");

router.get("/:studentId", fileController.getFilesByStudent);
router.put("/update/:id", fileController.updateFileItem);
router.delete("/:id", fileController.deleteFileItem);

module.exports = router;

const express = require("express");
const router = express.Router();
const studentController = require("../../controller/student/studentCtrl");

router.post("/", studentController.createStudent);
router.get("/", studentController.getAllStudents);
router.get("/:id", studentController.getStudentById);
router.get("/:id/full", studentController.getFullStudentById);
router.put("/:id", studentController.updateStudent);
router.delete("/:id", studentController.deleteStudent);

router.patch("/:id/personal", studentController.updatePersonal);
router.patch("/:id/idcard", studentController.updateIdCard);
router.patch("/:id/passport", studentController.updatePassport);
router.patch("/:id/education", studentController.updateEducation);
router.patch("/:id/study-plan", studentController.updateStudyPlan);
router.patch("/:id/finance", studentController.updateFinance);
router.patch("/:id/parents", studentController.updateParents);
router.patch("/:id/documents", studentController.updateDocuments);

module.exports = router;

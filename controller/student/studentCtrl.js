const Student = require("../../models/studentModel");
const KoreaFileItem = require("../../models/koreaModel");
const asyncHandler = require("express-async-handler");

// Tạo học sinh + sinh ra các KoreaFileItem mặc định
exports.createStudent = asyncHandler(async (req, res) => {
  const studentData = req.body;

  const existingEmail = await Student.findOne({ email: studentData.email });
  if (existingEmail) {
    return res.status(400).json({ message: "Email đã tồn tại" });
  }

  const existingPhone = await Student.findOne({ phone: studentData.phone });
  if (existingPhone) {
    return res.status(400).json({ message: "Số điện thoại đã tồn tại" });
  }

  const student = await Student.create(studentData);

  const KOREA_FILE_TYPES = [
    "photos_3x4",
    "photos_4x6",
    "passport",
    "highSchoolDiploma",
    "highSchoolTranscript",
    "collegeDiploma",
    "fatherID",
    "motherID",
    "studentID",
    "residenceConfirmation",
    "landCertificate",
    "birthCertificate",
    "phoneNumbers",
    "businessLicense",
    "carRegistration",
    "idVerificationFather",
    "idVerificationMother",
    "savingBook",
  ];

  const fileItems = KOREA_FILE_TYPES.map((type) => ({
    student: student._id,
    type,
    status: "chưa làm",
  }));

  await KoreaFileItem.insertMany(fileItems);

  res.status(201).json({ message: "Tạo học sinh thành công", data: student });
});

// Lấy tất cả học sinh
exports.getAllStudents = asyncHandler(async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

// Lấy chi tiết học sinh
exports.getStudentById = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ message: "Không tìm thấy học sinh" });
  }
  res.json(student);
});

// Cập nhật học sinh
exports.updateStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ message: "Không tìm thấy học sinh" });
  }

  Object.assign(student, req.body);
  await student.save();

  res.json({ message: "Cập nhật học sinh thành công", data: student });
});

// Xóa học sinh (và xóa luôn giấy tờ liên quan)
exports.deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    return res.status(404).json({ message: "Không tìm thấy học sinh" });
  }

  await KoreaFileItem.deleteMany({ student: student._id });
  await student.deleteOne();

  res.json({ message: "Xóa học sinh và giấy tờ thành công" });
});

// GET /api/students/:id/full
exports.getFullStudentById = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student)
    return res.status(404).json({ message: "Không tìm thấy học sinh" });

  const koreaFiles = await KoreaFileItem.find({ student: student._id });

  res.json({
    student,
    koreaFiles,
  });
});

exports.updatePersonal = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          name: req.body.name,
          dateOfBirth: req.body.dateOfBirth,
          gender: req.body.gender,
          phone: req.body.phone,
          email: req.body.email,
          address: req.body.address,
          driveLink: req.body.driveLink,
          notes: req.body.notes,
        },
      },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Lỗi cập nhật thông tin cá nhân", error: err });
  }
};

// 2. CMND/CCCD
exports.updateIdCard = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: { idCard: req.body } },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật CMND/CCCD", error: err });
  }
};

// 3. Hộ chiếu
exports.updatePassport = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: { passport: req.body } },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật hộ chiếu", error: err });
  }
};

// 4. Học vấn
exports.updateEducation = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: { education: req.body } },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật học vấn", error: err });
  }
};

// 5. Kế hoạch học tại Hàn Quốc
exports.updateStudyPlan = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: { studyPlan: req.body } },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật kế hoạch học", error: err });
  }
};

// 6. Tài chính
exports.updateFinance = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: { finance: req.body } },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật tài chính", error: err });
  }
};

// 7. Phụ huynh
exports.updateParents = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: { parents: req.body } },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật phụ huynh", error: err });
  }
};

// 8. Giấy tờ có sẵn
exports.updateDocuments = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: { documents: req.body } },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Lỗi cập nhật giấy tờ", error: err });
  }
};

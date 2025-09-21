const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    // 1. THÔNG TIN CÁ NHÂN
    name: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ["Nam", "Nữ", "Khác"], required: true },
    idCard: {
      number: String,
      issueDate: Date,
      issuePlace: String,
    },
    passport: {
      number: String,
      issueDate: Date,
      issuePlace: String,
    },
    phone: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    address: { type: String }, // xã - huyện - tỉnh

    // 2. THÔNG TIN HỌC VẤN
    education: {
      highestLevel: String,
      schoolName: String,
      major: String,
      studyDuration: {
        from: Date,
        to: Date,
      },
      educationType: {
        type: String,
        enum: ["Chính quy", "Liên thông", "Tại chức"],
      },
      academicPerformance: String,
      GPA: Number,
      graduationYear: Number,
    },

    // 3. THÔNG TIN GIA ĐÌNH
    parents: {
      father: {
        name: String,
        dateOfBirth: Date,
        occupation: String,
        workplace: String,
        phone: String,
      },
      mother: {
        name: String,
        dateOfBirth: Date,
        occupation: String,
        workplace: String,
        phone: String,
      },
      businessInfo: {
        hasBusiness: Boolean,
        transactionStatementsAvailable: Boolean,
      },
      sponsor: {
        relation: String,
        personalInfo: String,
      },
    },

    // 4. THÔNG TIN KẾ HOẠCH DU HỌC
    studyPlan: {
      targetSchool: String,
      desiredMajor: String,
      reasonForKorea: String,
      expectedStartDate: Date,
      travelHistory: [
        {
          country: String,
          from: Date,
          to: Date,
        },
      ],
      relativesInKorea: String,
    },

    // 5. THÔNG TIN TÀI CHÍNH
    finance: {
      sponsorName: String,
      savingBookNumber: String,
      bankName: String,
      openDate: Date,
      currentBalance: Number,
      hasOneOfBanks: {
        agribank: Boolean,
        mbbank: Boolean,
        vietcombank: Boolean,
      },
    },

    // 6. GIẤY TỜ HỌC SINH ĐÃ CÓ
    documents: {
      highSchoolTranscript: Boolean,
      highSchoolDiploma: Boolean,
      collegeTranscript: Boolean,
      residenceConfirmation: Boolean,
      idCard: Boolean,
      passport: Boolean,
      birthCertificate: Boolean,
      photos: Boolean,
      healthCertificate: Boolean,
      financialDocs: Boolean,
      koreanCertificate: Boolean,
      parentIDCards: Boolean,
    },

    // 👉 Link Google Drive chứa toàn bộ ảnh/tài liệu
    driveLink: {
      type: String,
      trim: true,
    },

    // 7. GHI CHÚ KHÁC
    notes: { type: String },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Student", studentSchema);

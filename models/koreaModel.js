const mongoose = require("mongoose");

const koreaSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: [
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
      ],
    },
    status: {
      type: String,
      enum: ["chưa làm", "đang làm", "đã làm"],
      default: "chưa làm",
    },
    files: [String],
    note: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("KoreaFileItem", koreaSchema);

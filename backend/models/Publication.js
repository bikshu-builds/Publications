const mongoose = require("mongoose");

const publicationSchema = new mongoose.Schema(
  {
    publicationTitle: { type: String, required: true },
    authors: { type: String, required: true },
    journalName: { type: String, required: true },
    journalIssue: { type: String },
    journalVolume: { type: String, required: true },
    startPage: { type: String, required: true },
    endPage: { type: String, required: true },
    year: { type: Number, required: true },
    impactFactor: { type: Number },
    doiNumber: { type: String, required: true, unique: true },
    isCorrespondingAuthor: { type: Boolean, default: false },
    IndexedBy: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // ✅ File storage path for uploaded PDF
    pdfPath: { type: String }, // e.g., "uploads/1693592712345-paper.pdf"

    // ✅ New fields
    department: { type: String, required: true },
    designation: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Publication", publicationSchema);

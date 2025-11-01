const express = require("express");
const multer = require("multer");
const path = require("path");
const auth = require("../middleware/authmiddleware");
const {
  createPublication,
  getPublicationById,
  getAllPublications,
  getMyPublications,
  updatePublication,
  deletePublication
} = require("../controller/publicationController");

const router = express.Router();

// Multer setup for PDF uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname) !== ".pdf") {
      return cb(new Error("Only PDF files are allowed"), false);
    }
    cb(null, true);
  },
});

// Routes
router.post("/", auth, upload.single("pdf"), createPublication);
router.get("/my", auth, getMyPublications);       // specific route first
router.get("/all", getAllPublications);          // public listing
router.get("/:id", auth, getPublicationById);    // dynamic route last
router.put("/:id", upload.single("pdf"), updatePublication);
router.delete("/:id", auth, deletePublication);

module.exports = router;

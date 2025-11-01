const Publication = require("../models/Publication");
const mongoose = require("mongoose");

// Upload a new publication
exports.createPublication = async (req, res) => {
  try {
    const {
      publicationTitle,
      authors,
      journalName,
      journalIssue,
      journalVolume,
      startPage,
      endPage,
      year,
      impactFactor,
      doiNumber,
      isCorrespondingAuthor,
      IndexedBy,
      department,
      designation,
    } = req.body;

    const pdfPath = req.file ? req.file.path : null;

    const publication = new Publication({
      publicationTitle,
      authors,
      journalName,
      journalIssue,
      journalVolume,
      startPage,
      endPage,
      year,
      impactFactor,
      doiNumber,
      isCorrespondingAuthor,
      IndexedBy,
      department,
      designation,
      user: req.user.id, // logged-in user
      pdfPath,
    });

    await publication.save();

    res.status(201).json({
      success: true,
      message: "Publication uploaded successfully",
      data: publication,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get publications of logged-in user
exports.getMyPublications = async (req, res) => {
  try {
    const publications = await Publication.find({ user: req.user.id }).populate(
      "user",
      "name email department designation"
    );
    res.json({ success: true, data: publications });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get publication by ID
exports.getPublicationById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid ID" });
    }
    const publication = await Publication.findById(req.params.id).populate(
      "user",
      "name email"
    );
    if (!publication)
      return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: publication });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all publications (public listing)
exports.getAllPublications = async (req, res) => {
  try {
    const publications = await Publication.find().populate(
      "user",
      "email department designation"
    );
    res.json({ success: true, data: publications });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
// Update Publication

// Update Publication WITHOUT auth
exports.updatePublication = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid publication ID" });
    }

    // Find the publication
    const publication = await Publication.findById(id);
    if (!publication) {
      return res.status(404).json({ success: false, message: "Publication not found" });
    }

    // Prepare updated fields
    const updateData = { ...req.body };
    if (req.file) {
      updateData.pdfPath = req.file.path; // handle PDF upload
    }

    // Update publication
    const updatedPublication = await Publication.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "Publication updated successfully",
      data: updatedPublication,
    });
  } catch (error) {
    console.error("Update Publication Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating publication",
    });
  }
};



// Delete Publication
// Delete Publication
exports.deletePublication = async (req, res) => {
  try {
    const publication = await Publication.findById(req.params.id);
    if (!publication) return res.status(404).json({ message: "Publication not found" });

    // Only owner can delete
    if (publication.user.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    // Delete directly
    await Publication.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Publication deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


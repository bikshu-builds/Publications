import React, { useState } from "react";
import axios from "axios";

export default function UploadPublication() {
  const [formData, setFormData] = useState({
    publicationTitle: "",
    authors: "",
    journalName: "",
    journalIssue: "",
    journalVolume: "",
    startPage: "",
    endPage: "",
    year: "",
    impactFactor: "",
    doiNumber: "",
    isCorrespondingAuthor: false,
    IndexedBy: "",
    department: "",
    designation: "",
  });
  const [pdf, setPdf] = useState(null);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    if (pdf) {
      data.append("pdf", pdf);
    }

    try {
      const token = localStorage.getItem("jwtToken"); // ✅ stored after OTP login
      const res = await axios.post("http://localhost:5000/pub/", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`, // ✅ attach token
        },
      });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error uploading publication");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-2xl space-y-4"
      >
        <h2 className="text-xl font-bold text-center mb-4">
          Upload Publication
        </h2>

        <input
          type="text"
          name="publicationTitle"
          placeholder="Publication Title"
          value={formData.publicationTitle}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="text"
          name="authors"
          placeholder="Authors"
          value={formData.authors}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="text"
          name="journalName"
          placeholder="Journal Name"
          value={formData.journalName}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="text"
          name="journalIssue"
          placeholder="Journal Issue"
          value={formData.journalIssue}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        />
        <input
          type="text"
          name="journalVolume"
          placeholder="Journal Volume"
          value={formData.journalVolume}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            name="startPage"
            placeholder="Start Page"
            value={formData.startPage}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
          <input
            type="text"
            name="endPage"
            placeholder="End Page"
            value={formData.endPage}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
            required
          />
          <input
            type="number"
            step="0.01"
            name="impactFactor"
            placeholder="Impact Factor"
            value={formData.impactFactor}
            onChange={handleChange}
            className="w-full border rounded-lg p-2"
          />
        </div>

        <input
          type="text"
          name="doiNumber"
          placeholder="DOI Number"
          value={formData.doiNumber}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="text"
          name="IndexedBy"
          placeholder="Indexed By"
          value={formData.IndexedBy}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="text"
          name="designation"
          placeholder="Designation"
          value={formData.designation}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="isCorrespondingAuthor"
            checked={formData.isCorrespondingAuthor}
            onChange={handleChange}
          />
          <label>Corresponding Author</label>
        </div>

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setPdf(e.target.files[0])}
          className="w-full border rounded-lg p-2"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Upload
        </button>

        {message && (
          <p className="text-center mt-3 text-gray-700">{message}</p>
        )}
      </form>
    </div>
  );
}

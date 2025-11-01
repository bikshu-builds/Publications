import React, { useState, useEffect } from "react";

export default function PublicationForm({
  formData,
  setFormData,
  handleChange,
  handleUpload,
  pdf,
  setPdf,
  doiMatch,
  setDoiMatch,
  myPublications,
  message,
}) {
  const [doiSearch, setDoiSearch] = useState(formData.doiNumber || "");

  useEffect(() => {
    if (!doiSearch.trim()) {
      setDoiMatch(null);
      setFormData(prev => ({ ...prev, doiNumber: "" }));
      return;
    }

    const match = myPublications.find(
      (pub) => pub.doiNumber.toLowerCase() === doiSearch.toLowerCase()
    );

    if (match) {
      setDoiMatch(match);
      setFormData({ ...match });
    } else {
      setDoiMatch(null);
      setFormData(prev => ({ ...prev, doiNumber: doiSearch }));
    }
  }, [doiSearch, myPublications, setFormData, setDoiMatch]);

  const clearAllFields = () => {
    setDoiSearch("");
    setDoiMatch(null);
    setFormData({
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
      _id: null,
    });
    setPdf(null);
  };

  const fieldLabels = {
    publicationTitle: "Publication Title",
    authors: "Authors",
    journalName: "Journal Name",
    journalIssue: "Journal Issue",
    journalVolume: "Journal Volume",
    startPage: "Start Page",
    endPage: "End Page",
    year: "Year",
    impactFactor: "Impact Factor",
    IndexedBy: "Indexed By",
    department: "Department",
    designation: "Designation",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleUpload(e);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 space-y-6"
    >
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">
        {doiMatch ? "Edit Publication" : "Upload Publication"}
      </h2>

      {/* DOI Section */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          DOI Number <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="doiNumber"
          placeholder="Enter DOI Number"
          value={formData.doiNumber}
          onChange={(e) => {
            setFormData(prev => ({
              ...prev,
              doiNumber: e.target.value,
            }));
            setDoiSearch(e.target.value);
          }}
          className="w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
          required
        />
        {doiMatch && (
          <p className="text-red-500 text-sm italic mt-1">
            ⚠️ This DOI already exists in the system. Fields are locked for
            editing.
          </p>
        )}
      </div>

      {/* Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.keys(formData)
          .filter(
            (key) =>
              key !== "doiNumber" &&
              key !== "_id" &&
              key !== "isCorrespondingAuthor"
          )
          .map((key) => (
            <div key={key}>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                {fieldLabels[key]}
              </label>
              <input
                type={key === "impactFactor" ? "number" : "text"}
                name={key}
                placeholder={`Enter ${fieldLabels[key]}`}
                value={formData[key]}
                onChange={handleChange}
                disabled={doiMatch ? true : false}
                className={`w-full border rounded-lg p-3 text-sm ${
                  doiMatch
                    ? "bg-gray-100 cursor-not-allowed"
                    : "focus:ring-2 focus:ring-blue-400 focus:outline-none"
                }`}
              />
            </div>
          ))}
      </div>

      {/* Checkbox */}
      <div className="flex items-center bg-gray-50 border rounded-lg p-3">
        <input
          type="checkbox"
          name="isCorrespondingAuthor"
          checked={formData.isCorrespondingAuthor}
          onChange={handleChange}
          disabled={doiMatch ? true : false}
          className="w-5 h-5 mr-3"
        />
        <span
          className={`text-sm font-medium ${
            doiMatch ? "text-gray-400" : "text-gray-800"
          }`}
        >
          I am the Corresponding Author
        </span>
      </div>

      {/* PDF Upload */}
      <div className="border-2 border-dashed rounded-lg p-6 text-center bg-gray-50">
        <label className="block mb-2 text-sm font-semibold text-gray-700">
          Upload PDF Document
        </label>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setPdf(e.target.files[0])}
          disabled={doiMatch ? true : false}
          className="mx-auto"
        />
        {pdf && (
          <p className="mt-2 text-green-600 text-sm">
            ✓ File selected: {pdf.name}
          </p>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row gap-4">
        <button
          type="submit"
          disabled={doiMatch ? true : false}
          className={`flex-1 py-3 rounded-lg text-white font-semibold uppercase tracking-wide ${
            doiMatch
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-700 hover:bg-blue-800"
          }`}
        >
          {doiMatch ? "DOI Already Exists" : "Upload Publication"}
        </button>

        <button
          type="button"
          onClick={clearAllFields}
          className="flex-1 py-3 rounded-lg bg-red-600 text-white font-semibold uppercase tracking-wide hover:bg-red-700"
        >
          Clear All Fields
        </button>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`mt-4 p-3 rounded-lg text-center text-sm ${
            message.includes("success")
              ? "bg-green-100 text-green-800 border border-green-300"
              : "bg-red-100 text-red-800 border border-red-300"
          }`}
        >
          {message}
        </div>
      )}
    </form>
  );
}

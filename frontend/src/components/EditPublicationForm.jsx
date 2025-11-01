import React, { useState, useEffect } from "react";
import { Edit3, Save, X, Book, Users, Calendar, Link, FileText } from "lucide-react";
import axios from "axios";

export default function EditPublicationForm({ publication, onSave, onCancel }) {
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
  const [pdfFile, setPdfFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (publication) {
      setFormData({
        publicationTitle: publication.publicationTitle ?? "",
        authors: publication.authors ?? "",
        journalName: publication.journalName ?? "",
        journalIssue: publication.journalIssue ?? "",
        journalVolume: publication.journalVolume ?? "",
        startPage: publication.startPage ?? "",
        endPage: publication.endPage ?? "",
        year: publication.year ?? "",
        impactFactor: publication.impactFactor ?? "",
        doiNumber: publication.doiNumber ?? "",
        isCorrespondingAuthor: publication.isCorrespondingAuthor ?? false,
        IndexedBy: publication.IndexedBy ?? "",
        department: publication.department ?? "",
        designation: publication.designation ?? "",
      });
      setPdfFile(null);
    }
  }, [publication]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => setPdfFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => data.append(key, value));
      if (pdfFile) data.append("pdf", pdfFile);

      const res = await axios.put(
        `http://localhost:5000/pub/${publication._id}`,
        data,
        { headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) onSave(res.data.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error updating publication");
    } finally {
      setIsLoading(false);
    }
  };

  if (!publication) return null;

  const fields = [
    { name: "publicationTitle", label: "Title", icon: Book },
    { name: "authors", label: "Authors", icon: Users },
    { name: "journalName", label: "Journal Name", icon: FileText },
    { name: "journalIssue", label: "Journal Issue" },
    { name: "journalVolume", label: "Journal Volume" },
    { name: "startPage", label: "Start Page" },
    { name: "endPage", label: "End Page" },
    { name: "year", label: "Year", icon: Calendar },
    { name: "impactFactor", label: "Impact Factor" },
    { name: "doiNumber", label: "DOI Number", icon: Link },
    { name: "IndexedBy", label: "Indexed By" },
    { name: "department", label: "Department" },
    { name: "designation", label: "Designation" },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold flex items-center space-x-2">
            <Edit3 className="w-6 h-6 text-blue-600" />
            <span>Edit Publication</span>
          </h2>
          <button onClick={onCancel} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fields.map(({ name, label, icon: Icon }) => (
              <div key={name}>
                <label className="block text-sm font-medium mb-2">{label}</label>
                <div className="relative">
                  {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />}
                  <input
                    type="text"
                    name={name}
                    value={formData[name] ?? ""}
                    onChange={handleChange}
                    className={`w-full border rounded-lg px-3 py-2 ${Icon ? "pl-10" : ""} focus:ring-2 focus:ring-blue-500`}
                  />
                </div>
              </div>
            ))}

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="isCorrespondingAuthor"
                checked={formData.isCorrespondingAuthor ?? false}
                onChange={handleChange}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded"
              />
              <label className="text-sm font-medium">Corresponding Author</label>
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2 text-sm font-medium">Upload PDF</label>
              <input type="file" accept="application/pdf" onChange={handleFileChange} />
              {pdfFile && <p className="mt-2 text-green-600">✓ File selected: {pdfFile.name}</p>}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t">
            <button type="button" onClick={onCancel} className="px-6 py-2 border rounded-lg">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="px-6 py-2 bg-blue-600 text-white rounded-lg flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>{isLoading ? "Saving..." : "Save Changes"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

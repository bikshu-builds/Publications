import React, { useState, useEffect } from "react";
import axios from "axios";
import PublicationForm from "../components/PublicationForm";
import MyPublications from "../components/MyPublications";
import AllPublications from "../components/AllPublication";

export default function Dashboard() {
  const [user, setUser] = useState({});
  const [myPublications, setMyPublications] = useState([]);
  const [allPublications, setAllPublications] = useState([]);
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
  const [doiMatch, setDoiMatch] = useState(null);
  const [visibleTable, setVisibleTable] = useState("all");

  const token = localStorage.getItem("jwtToken");

  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUser(payload);
      } catch (err) {
        console.error("Invalid token");
      }
    }
  }, [token]);

  const fetchMyPublications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/pub/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMyPublications(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAllPublications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/pub/all", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      setAllPublications(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user.id) {
      fetchMyPublications();
      fetchAllPublications();
    }
  }, [user]);

  const handleUpload = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (pdf && typeof pdf !== "string") data.append("pdf", pdf);

    try {
      let res;
      if (formData._id) {
        res = await axios.put(`http://localhost:5000/pub/${formData._id}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        res = await axios.post("http://localhost:5000/pub", data, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      setMessage(res.data.message);
      resetForm();
      fetchMyPublications();
      fetchAllPublications();
    } catch (err) {
      setMessage(err.response?.data?.message || "Error uploading publication");
    }
  };

  const resetForm = () => {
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
    });
    setPdf(null);
    setDoiMatch(null);
  };

  const handleEdit = (pub) => {
    setFormData({ ...pub });
    setDoiMatch(pub);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this publication?")) return;
    try {
      await axios.delete(`http://localhost:5000/pub/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchMyPublications();
    } catch (err) {
      console.error(err);
    }
  };

  const downloadCSV = (data, fields, filename) => {
    if (!data || data.length === 0 || !fields || fields.length === 0) return;
    const csvRows = [];
    csvRows.push(fields.join(","));
    data.forEach((row) => {
      const values = fields.map((field) => `"${row[field] || ""}"`);
      csvRows.push(values.join(","));
    });
    const csvData = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = window.URL.createObjectURL(csvData);
    const a = document.createElement("a");
    a.setAttribute("hidden", "");
    a.setAttribute("href", url);
    a.setAttribute("download", filename);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const logout = () => {
    localStorage.removeItem("jwtToken");
    window.location.href = "/send-otp";
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header */}
      <header className="bg-gray-800 text-white shadow-md border-b-4 border-gray-700">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-wide">
              Publications Management System
            </h1>
            <p className="text-sm opacity-80">
              Academic Research Publication Database
            </p>
          </div>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium text-sm"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Welcome */}
        <div className="bg-white border rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Dashboard Overview
          </h2>
          <p className="text-gray-600">
            Welcome back,{" "}
            <span className="font-medium text-gray-800">{user.email}</span>.
            Manage your research publications and explore the academic database.
          </p>
        </div>

        {/* Form */}
        <div className="bg-white border rounded-lg shadow-sm">
          <div className="bg-gray-50 border-b px-6 py-3 rounded-t-lg">
            <h3 className="text-gray-800 font-semibold">
              {formData._id ? "Edit Publication" : "Add New Publication"}
            </h3>
          </div>
          <div className="p-6">
            <PublicationForm
              formData={formData}
              setFormData={setFormData}
              handleChange={(e) =>
                setFormData({
                  ...formData,
                  [e.target.name]:
                    e.target.type === "checkbox"
                      ? e.target.checked
                      : e.target.value,
                })
              }
              handleUpload={handleUpload}
              pdf={pdf}
              setPdf={setPdf}
              doiMatch={doiMatch}
              setDoiMatch={setDoiMatch}
              myPublications={myPublications}
              message={message}
            />
          </div>
        </div>

        {/* Conditional Toggle Button */}
        <div className="flex gap-4 mt-6">
          {visibleTable === "all" && (
            <button
              onClick={() => setVisibleTable("my")}
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-medium"
            >
              Show My Publications
            </button>
          )}
          {visibleTable === "my" && (
            <button
              onClick={() => setVisibleTable("all")}
              className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition font-medium"
            >
              Show All Publications
            </button>
          )}
        </div>

        {/* Tables */}
        <div className="bg-white border rounded-lg shadow-sm">
          <div className="bg-gray-50 border-b px-6 py-3 rounded-t-lg">
            <h3 className="text-gray-800 font-semibold">
              {visibleTable === "my"
                ? "My Research Publications"
                : "All Publications Database"}
            </h3>
          </div>
          <div className="p-6">
            {visibleTable === "my" && (
<MyPublications
  myPublications={myPublications}
  token={user.token}  // <-- pass the JWT here
  downloadCSV={downloadCSV}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>

            )}
            {visibleTable === "all" && (
              <AllPublications
                allPublications={allPublications}
                downloadCSV={(fields, filename) =>
                  downloadCSV(allPublications, fields, filename)
                }
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center py-4 mt-8 border-t-4 border-gray-700">
        <p className="text-sm opacity-80">
          © 2024 Publications Management System. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

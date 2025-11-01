import React, { useState } from "react";
import { FileText, Download, Search, Edit3, Trash2, Eye } from "lucide-react";
import EditPublicationForm from "./EditPublicationForm";

export default function MyPublications({ myPublications, downloadCSV, onEdit, onDelete }) {
  const [editingPub, setEditingPub] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = myPublications.filter(pub =>
    Object.values(pub).some(val =>
      val?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const handleSave = updatedPub => {
    onEdit(updatedPub);
    setEditingPub(null);
  };

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold flex items-center space-x-2">
            <FileText className="w-7 h-7 text-blue-600" /> <span>My Publications</span>
          </h1>
          <button onClick={downloadCSV} className="px-4 py-2 bg-green-600 text-white rounded-lg flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="bg-white border rounded-xl overflow-x-auto shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["publicationTitle","authors","journalName","year","doiNumber"].map(field => (
                  <th key={field} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">{field}</th>
                ))}
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filtered.map(pub => (
                <tr key={pub._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{pub.publicationTitle || "-"}</td>
                  <td className="px-6 py-4">{pub.authors || "-"}</td>
                  <td className="px-6 py-4">{pub.journalName || "-"}</td>
                  <td className="px-6 py-4">{pub.year || "-"}</td>
                  <td className="px-6 py-4">{pub.doiNumber || "-"}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => setEditingPub(pub)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button onClick={() => onDelete(pub._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => window.open(pub.pdfLink, "_blank")} className="p-2 text-green-600 hover:bg-green-50 rounded-lg">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editingPub && <EditPublicationForm publication={editingPub} onSave={handleSave} onCancel={() => setEditingPub(null)} />}
    </div>
  );
}

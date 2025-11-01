import React, { useState } from "react";
import {
  Download,
  FileText,
  Eye,
  Filter,
  Grid,
  List,
  Search,
  CheckSquare,
  Square,
} from "lucide-react";

export default function AllPublications({ allPublications = [], downloadCSV }) {
  const [selectedFields, setSelectedFields] = useState([
    "publicationTitle",
    "authors",
    "journalName",
    "year",
    "doiNumber",
    "department",
    "designation",
  ]);
  const [viewMode, setViewMode] = useState("table"); // "table" or "grid"
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleFieldToggle = (field) => {
    if (selectedFields.includes(field)) {
      setSelectedFields(selectedFields.filter((f) => f !== field));
    } else {
      setSelectedFields([...selectedFields, field]);
    }
  };

  const headers = [
    "publicationTitle",
    "authors",
    "journalName",
    "journalIssue",
    "journalVolume",
    "startPage",
    "endPage",
    "year",
    "impactFactor",
    "doiNumber",
    "isCorrespondingAuthor",
    "IndexedBy",
    "department",
    "designation",
  ];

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
    doiNumber: "DOI Number",
    isCorrespondingAuthor: "Corresponding Author",
    IndexedBy: "Indexed By",
    department: "Department",
    designation: "Designation",
  };

  // Filter publications by search term
  const filteredPublications = allPublications.filter((pub) =>
    Object.values(pub).some((value) =>
      value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const GridCard = ({ pub }) => (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-100">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {pub.publicationTitle || "Untitled Publication"}
        </h3>
        <p className="text-sm text-gray-600 mb-2">
          <span className="font-medium">Authors:</span> {pub.authors || "N/A"}
        </p>
        <p className="text-sm text-gray-600 mb-2">
          <span className="font-medium">Journal:</span>{" "}
          {pub.journalName || "N/A"}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <span className="font-medium text-gray-700">Year:</span>
          <p className="text-gray-600">{pub.year || "N/A"}</p>
        </div>
        <div>
          <span className="font-medium text-gray-700">Department:</span>
          <p className="text-gray-600">{pub.department || "N/A"}</p>
        </div>
        <div>
          <span className="font-medium text-gray-700">Impact Factor:</span>
          <p className="text-gray-600">{pub.impactFactor || "N/A"}</p>
        </div>
        <div>
          <span className="font-medium text-gray-700">Indexed By:</span>
          <p className="text-gray-600">{pub.IndexedBy || "N/A"}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        {pub.pdfPath ? (
          <a
            href={`http://localhost:5000/${pub.pdfPath}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors duration-200 text-sm font-medium"
          >
            <Eye className="w-4 h-4" />
            <span>View PDF</span>
          </a>
        ) : (
          <span className="text-gray-400 text-sm">No PDF available</span>
        )}

        {pub.doiNumber && (
          <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
            DOI: {pub.doiNumber}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center space-x-3">
                <FileText className="w-8 h-8 text-blue-600" />
                <span>All Publications</span>
              </h1>
              <p className="text-gray-600">
                Manage and view all publications ({filteredPublications.length}{" "}
                total)
              </p>
            </div>

            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
              {/* View Toggle */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("table")}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors duration-200 ${
                    viewMode === "table"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <List className="w-4 h-4" />
                  <span className="text-sm font-medium">Table</span>
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors duration-200 ${
                    viewMode === "grid"
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Grid className="w-4 h-4" />
                  <span className="text-sm font-medium">Grid</span>
                </button>
              </div>

              {/* Download Button */}
              <button
                onClick={() =>
                  downloadCSV(
                    filteredPublications,
                    selectedFields,
                    "all_publications.csv"
                  )
                }
                className="flex items-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-2 rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span className="font-medium">Download CSV</span>
              </button>
            </div>
          </div>

          {/* Search and Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-4 lg:space-y-0">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search publications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <Filter className="w-4 h-4" />
              <span>CSV Fields</span>
            </button>
          </div>

          {/* Field Selection for CSV */}
          {showFilters && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Select fields to include in CSV download:
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {headers.map((field) => (
                  <label
                    key={field}
                    className="flex items-center space-x-2 text-sm cursor-pointer"
                  >
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={selectedFields.includes(field)}
                        onChange={() => handleFieldToggle(field)}
                        className="sr-only"
                      />
                      {selectedFields.includes(field) ? (
                        <CheckSquare className="w-4 h-4 text-blue-600" />
                      ) : (
                        <Square className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                    <span className="text-gray-700">
                      {fieldLabels[field] || field}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {viewMode === "grid" ? (
            // Grid View
            <div className="p-6">
              {filteredPublications.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredPublications.map((pub) => (
                    <GridCard key={pub._id} pub={pub} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No publications found
                  </h3>
                  <p className="text-gray-600">
                    Try adjusting your search criteria.
                  </p>
                </div>
              )}
            </div>
          ) : (
            // Table View
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                  <tr>
                    {headers.map((field) => (
                      <th
                        key={field}
                        className="px-4 py-3 text-left text-sm font-semibold text-gray-700 whitespace-nowrap"
                      >
                        {fieldLabels[field] || field}
                      </th>
                    ))}
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                      PDF
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredPublications.map((pub, index) => (
                    <tr
                      key={pub._id}
                      className={`hover:bg-gray-50 transition-colors duration-200 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-25"
                      }`}
                    >
                      {headers.map((field) => (
                        <td
                          key={field}
                          className="px-4 py-3 text-sm text-gray-900 max-w-xs truncate"
                        >
                          {typeof pub[field] === "boolean" ? (
                            <span
                              className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                                pub[field]
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {pub[field] ? "Yes" : "No"}
                            </span>
                          ) : (
                            <span title={pub[field]}>
                              {pub[field] || "N/A"}
                            </span>
                          )}
                        </td>
                      ))}
                      <td className="px-4 py-3 text-sm">
                        {pub.pdfPath ? (
                          <a
                            href={`http://localhost:5000/${pub.pdfPath}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-800 font-medium hover:underline"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View</span>
                          </a>
                        ) : (
                          <span className="text-gray-400 text-xs">No PDF</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {filteredPublications.length === 0 && (
                    <tr>
                      <td
                        colSpan={headers.length + 1}
                        className="text-center py-12"
                      >
                        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          No publications found
                        </h3>
                        <p className="text-gray-600">
                          Try adjusting your search criteria.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

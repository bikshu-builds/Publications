import React from "react";

export default function DOISearch({ searchDOI, setSearchDOI, allPublications, setDoiMatch }) {
  const handleSearch = (e) => setSearchDOI(e.target.value);

  const handleSelectDOI = (pub) => setDoiMatch(pub);

  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search by DOI"
        value={searchDOI}
        onChange={handleSearch}
        className="w-full border rounded-lg p-2"
      />
      {searchDOI && (
        <div className="border rounded bg-white mt-1 max-h-40 overflow-auto">
          {allPublications
            .filter((pub) => pub.doiNumber.toLowerCase().includes(searchDOI.toLowerCase()))
            .map((pub) => (
              <div
                key={pub._id}
                onClick={() => handleSelectDOI(pub)}
                className="p-2 hover:bg-gray-100 cursor-pointer"
              >
                {pub.doiNumber} - {pub.publicationTitle}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

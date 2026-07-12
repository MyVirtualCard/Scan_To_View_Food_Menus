import { useRef } from "react";
import { UploadCloud, FileJson, FileSpreadsheet, X } from "lucide-react";
import Papa from "papaparse";
export default function CategoryFileUploader({
  file,
  setFile,
  categories,
  setCategories,
  handleImport,
  setImportOpen,
  loading,
}) {
  const inputRef = useRef();

  const handleFile = (selectedFile) => {
    console.log(selectedFile)
    if (!selectedFile) return;

    const ext = selectedFile.name.split(".").pop().toLowerCase();
    if (!["json", "csv"].includes(ext)) {
      alert("Only JSON or CSV files are allowed.");
      return;
    }

    setFile(selectedFile);

    // Preview JSON
    if (ext === "json") {
      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);

          if (!Array.isArray(data)) {
            alert("JSON must contain an array.");
            return;
          }

          setCategories(data);
        } catch {
          alert("Invalid JSON file.");
        }
      };

      reader.readAsText(selectedFile);
    }

    // CSV preview (line count only)
  if (ext === "csv") {
  const reader = new FileReader();

  reader.onload = (e) => {
    const text = e.target.result;

    const rows = text
      .split(/\r?\n/)
      .filter((r) => r.trim());

    const headers = rows[0]
      .split(",")
      .map((h) =>
        h
          .trim()
          .toLowerCase()
          .replace(/\s+/g, "")
      );

    const data = rows.slice(1).map((row) => {
      const values = row.split(",");

      const obj = {};

      headers.forEach((header, index) => {
        obj[header] = values[index]?.trim();
      });

      return obj;
    });

    console.log(data);

    setCategories(data);
  };

  reader.readAsText(selectedFile);
}
  };

  return (
    <div className="space-y-5">
      {!file ? (
        <div
          onClick={() => inputRef.current.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();

            handleFile(e.dataTransfer.files[0]);
          }}
          className="
    group
    relative
    overflow-hidden
    rounded-md
    border-2
    border-dashed
    border-violet-300
    bg-gradient-to-br
    from-violet-50
    via-white
    to-indigo-50
    p-10
    text-center
    cursor-pointer
    transition-all
    duration-300
    hover:border-violet-500
    hover:shadow-xl
    hover:scale-[1.01]
  "
        >
          {/* Background Decoration */}
          <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-violet-100 blur-3xl opacity-60 group-hover:opacity-100 transition" />

          {/* Upload Icon */}
          <div
            className="
      relative
      mx-auto
      flex
      h-20
      w-20
      items-center
      justify-center
      rounded-2xl
      bg-white
      shadow-md
      group-hover:shadow-xl
      transition
    "
          >
            <UploadCloud
              size={40}
              className="text-violet-600 group-hover:-translate-y-1 transition"
            />
          </div>

          {/* Heading */}
          <h3 className="mt-6 text-xl font-bold text-gray-900">
            Import Categories
          </h3>

          {/* Description */}
          <p className="mt-2 text-sm text-gray-500 max-w-md mx-auto">
            Drag & drop your category export file here, or browse your computer
            to upload.
          </p>

          {/* Supported Formats */}
          <div className="mt-5 flex justify-center gap-3 flex-wrap">
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              JSON
            </span>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
              CSV
            </span>

            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
              Max 10 MB
            </span>
          </div>

          {/* Browse Button */}
          <button
            type="button"
            className="
      mt-8
      rounded-sm
      bg-violet-600
      px-8
      py-3
      text-sm
      font-semibold
      text-white
      shadow-lg
      transition-all
      hover:bg-violet-700
      hover:shadow-xl
      active:scale-95
    "
          >
            Browse Files
          </button>

          {/* Footer */}
          <p className="mt-5 text-xs text-gray-400">
            Supported formats: <b>.json</b> &nbsp;•&nbsp; <b>.csv</b>
          </p>

          <input
            ref={inputRef}
            type="file"
            hidden
            accept=".json,.csv"
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>
      ) : (
        <>
          <div className="rounded-sm border border-gray-400 bg-white shadow-sm">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center bg-green-50">
                  {file.name.endsWith(".json") ? (
                    <FileJson className="text-green-600" size={26} />
                  ) : (
                    <FileSpreadsheet className="text-blue-600" size={26} />
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 truncate max-w-xs">
                    {file.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setFile(null);
                  setCategories([]);
                }}
                className="rounded-lg p-2 hover:bg-red-50 transition"
              >
                <X className="text-red-500" size={20} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-5 mx-auto place-items-center">
            <div className="rounded-md bg-violet-50 border border-violet-100 p-4 flex flex-col justify-center place-items-center">
              <p className="text-xs text-gray-500 uppercase">Categories</p>

              <h2 className="text-2xl font-bold text-violet-700">
                {categories.length}
              </h2>
            </div>

            <div className="rounded-md bg-green-50 border border-green-100 p-4  flex flex-col justify-center place-items-center">
              <p className="text-xs text-gray-500 uppercase">File Type</p>

              <h2 className="text-lg font-semibold">
                {file.name.endsWith(".json") ? "JSON" : "CSV"}
              </h2>
            </div>
          </div>
          <div className="mt-3 rounded-md border border-gray-400 overflow-hidden">
            <div className="flex items-center justify-between bg-gray-50 px-4 py-3 border-b border-gray-400">
              <h3 className="font-semibold">Category Preview</h3>

              <span className="text-xs text-gray-500">
                Showing {Math.min(categories.length, 8)} of {categories.length}
              </span>
            </div>

            <div className="max-h-64 overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-white shadow-sm">
                  <tr>
                    <th className="text-left px-4 py-3">Category</th>

                    <th className="text-left px-4 py-3">Slug</th>
                  </tr>
                </thead>

                <tbody>
                  {categories.slice(0, 8).map((cat, index) => (
                    <tr
                      key={index}
                      className="border-t hover:bg-violet-50 transition border-gray-300"
                    >
                      <td className="px-4 py-3 font-medium">
                        {cat.categoryName || cat["Category Name"] || "-"}
                      </td>

                      <td className="px-4 py-3 text-gray-500">
                        {cat.slug || cat.Slug || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 flex justify-between items-center border-t border-gray-300 pt-5">
            <p className="text-sm text-gray-500">
              Ready to import
              <span className="font-semibold text-violet-600">
                {" "}
                {categories.length}
              </span>{" "}
              categories.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setImportOpen(false);
                  setFile(null);
                  setCategories([]);
                }}
                className="px-5 py-2.5 rounded-sm border hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                onClick={handleImport}
                disabled={!file || loading}
                className="px-6 py-2.5 rounded-sm bg-violet-600 text-white hover:bg-violet-700 disabled:opacity-50 transition"
              >
                {loading ? "Importing..." : "Import Categories"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

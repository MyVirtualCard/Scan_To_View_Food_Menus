import { useState } from "react";
import axios from "axios";
import { Upload } from "lucide-react";
import toast from "react-hot-toast";

const CategoryImport = ({ backendUrl, shop }) => {
  const [file, setFile] = useState(null);
  const [type, setType] = useState("json");

  const handleImport = async () => {
    if (!file) return toast.error("Select a file first!");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        `${backendUrl}/api/import/${type}/${shop._id}/${shop.userId}/${shop.shopUsername}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" }, withCredentials: true }
      );
      toast.success(res.data.message);
    } catch (err) {
      console.log(err)
      toast.error("Import failed!");
    }
  };

  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h3 className="text-lg font-semibold mb-3">Import Categories</h3>
      <input
        type="file"
        accept={type === "json" ? ".json" : ".csv"}
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-3 block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
                   file:rounded-lg file:border-0 file:text-sm file:font-semibold 
                   file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
      />
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setType("json")}
          className={`px-3 py-1 rounded ${
            type === "json" ? "bg-green-600 text-white" : "bg-gray-200"
          }`}
        >
          JSON
        </button>
        <button
          onClick={() => setType("csv")}
          className={`px-3 py-1 rounded ${
            type === "csv" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          CSV
        </button>
      </div>
      <button
        onClick={handleImport}
        className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
      >
        <Upload className="w-4 h-4" />
        Import {type.toUpperCase()}
      </button>
    </div>
  );
};

export default CategoryImport;

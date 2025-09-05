import { useState, useContext, useRef, useEffect } from "react";
import axios from "axios";
import { AppContext } from "../../../../../Context/Global_Context";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";

export default function ManualUsersForm({
  isOpen,
  onClose,
  onUserAdded,
  fetchUsers,
}) {
  let { backendUrl } = useContext(AppContext);
  const modalRef = useRef(null);

  const [formData, setFormData] = useState({
    firstname: "",
    username: "",
    email: "",
    mobilenumber: "",
    password: "",
      role: "user",   // default
    isVerified: false,
  });

  const [loading, setLoading] = useState(false);

  // ✅ Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };



  const handleToggle = () => {
    setFormData({ ...formData, isVerified: !formData.isVerified });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
try {
  const res = await axios.post(
    `${backendUrl}/api/auth/client/register`,
    formData
  );

  if (res.data.success) {
    fetchUsers();
    if (typeof onUserAdded === "function") {
      onUserAdded(res.data.data);
    }

    toast.success("✅ User created successfully!");
    onClose();
  }
} catch (err) {
  console.error("Error adding user:", err);
  toast.error(err.response?.data?.message || "❌ Error adding user");
} finally {
  setLoading(false);
}

  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            ref={modalRef}
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6"
          >
            {/* Header */}
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              Add New User
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Fill the details below to manually add a new user.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* First + Last Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    UserName
                  </label>
                  <input
                    type="text"
                    name="username"
                    placeholder=""
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    FullName
                  </label>
                  <input
                    type="text"
                    name="firstname"
                    placeholder=""
                    value={formData.firstname}
                    onChange={handleChange}
                    required
                    className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="user@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none placeholder:text-gray-400"
                />
              </div>

              {/* Mobile */}
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Mobile Number
                </label>
                <input
                  type="text"
                  name="mobilenumber"
                  placeholder="+91 **********"
                  value={formData.mobilenumber}
                  onChange={handleChange}
                  required
                  className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {/* Password */}
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="********"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full mt-1 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {/* Role */}
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Role
                </label>
                <select
                  name="role"
                  value={formData.role} // default user
                  onChange={handleChange}
                  className="w-full mt-1 text-gray-600 px-3 py-2 rounded-md border border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="user">User</option>
                  <option value="super-admin">Super Admin</option>
                </select>
              </div>

              {/* Toggle */}
              <div className="flex items-center justify-between  rounded-lg p-3">
                <span className="text-sm font-medium text-gray-600">
                  Mark as Verified
                </span>
                <button
                  type="button"
                  onClick={handleToggle}
                  className={`w-12 h-6 flex items-center rounded-full transition ${
                    formData.isVerified ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`w-5 h-5 bg-white rounded-full shadow transform transition ${
                      formData.isVerified ? "translate-x-6" : "translate-x-1"
                    }`}
                  ></span>
                </button>
              </div>

              {/* Footer Buttons */}
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {loading ? "Adding..." : "➕ Add User"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

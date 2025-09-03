// CouponForm.js
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../../../../../Context/Global_Context";
import {
  Percent,
  IndianRupee,
  Calendar,
  Hash,
  Users,
  UserCheck,
  X,
  TicketPercent,
} from "lucide-react";

export default function CouponForm({ isOpen, onClose, fetchCoupons, editCoupon }) {
  let { backendUrl } = useContext(AppContext);

  const [form, setForm] = useState({
    code: "",
    discountType: "percent",
    discountValue: "",
    expiryDate: "",
    usageLimit: "",
    isPublic: true,
    assignedTo: [],
  });

  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]); // keep original list for search reset
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Fetch all users (for specific coupon assignment)
  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);
      const { data } = await axios.get(`${backendUrl}/api/auth/alluser`, {
        withCredentials: true,
      });
      setUsers(data?.users || []);
      setAllUsers(data?.users || []);
    } catch (err) {
      console.error("Error fetching users", err);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    if (editCoupon) setForm(editCoupon);
  }, [editCoupon]);

  useEffect(() => {
    if (!form.isPublic) {
      fetchUsers();
    }
  }, [form.isPublic]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editCoupon) {
        await axios.put(`${backendUrl}/api/coupons/${editCoupon._id}`, form, {
          withCredentials: true,
        });
        toast.success("Coupon updated 🎉");
      } else {
        await axios.post(`${backendUrl}/api/coupons/create`, form, {
          withCredentials: true,
        });
        toast.success("Coupon created 🎉");
      }
      fetchCoupons();
      onClose();
    } catch (err) {
      toast.error("Error saving coupon ❌");
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 flex items-center justify-center z-50 bg-black/30"
      >
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="bg-white p-6 rounded-2xl shadow-2xl w-[400px] relative border border-gray-300"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-100 transition"
          >
            <X size={20} />
          </button>

          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TicketPercent className="text-violet-600" />
            {editCoupon ? "Edit Coupon" : "Add Coupon"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Coupon Code */}
            <div className="flex items-center border rounded-lg px-3">
              <Hash className="text-gray-500 mr-2" size={18} />
              <input
                type="text"
                placeholder="Coupon Code"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="w-full py-2 focus:outline-none"
                required
              />
            </div>

            {/* Discount Type */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setForm({ ...form, discountType: "percent" })}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border transition ${
                  form.discountType === "percent"
                    ? "bg-violet-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                <Percent size={18} />
                Percentage
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, discountType: "flat" })}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border transition ${
                  form.discountType === "flat"
                    ? "bg-violet-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                <IndianRupee size={18} />
                Flat
              </button>
            </div>

            {/* Discount Value */}
            <div className="flex items-center border rounded-lg px-3">
              <TicketPercent className="text-gray-500 mr-2" size={18} />
              <input
                type="number"
                placeholder="Discount Value"
                value={form.discountValue}
                onChange={(e) => setForm({ ...form, discountValue: e.target.value })}
                className="w-full py-2 focus:outline-none"
                required
              />
            </div>

            {/* Expiry Date */}
            <div className="flex items-center border rounded-lg px-3">
              <Calendar className="text-gray-500 mr-2" size={18} />
              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                className="w-full py-2 focus:outline-none"
                required
              />
            </div>

            {/* Usage Limit */}
            <div className="flex items-center border rounded-lg px-3">
              <Users className="text-gray-500 mr-2" size={18} />
              <input
                type="number"
                placeholder="Usage Limit (optional)"
                value={form.usageLimit}
                onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
                className="w-full py-2 focus:outline-none"
              />
            </div>

            {/* Public / Specific Coupon */}
            <div className="flex gap-3 items-center">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={form.isPublic}
                  onChange={() =>
                    setForm({ ...form, isPublic: true, assignedTo: [] })
                  }
                />
                Public
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={!form.isPublic}
                  onChange={() => setForm({ ...form, isPublic: false })}
                />
                Specific User
              </label>
            </div>

            {/* Assigned Users (only if not public) */}
            {!form.isPublic && (
              <div>
                <label className="block text-sm font-medium mb-1 flex items-center gap-2">
                  <UserCheck size={16} className="text-violet-600" />
                  Assign To User
                </label>

                {loadingUsers ? (
                  <p className="text-gray-500 text-sm">Loading users...</p>
                ) : (
                  <div className="relative">
                    {/* Search Box */}
                    <input
                      type="text"
                      placeholder="Search users..."
                      onChange={(e) => {
                        const query = e.target.value.toLowerCase();
                        setUsers(
                          allUsers.filter(
                            (u) =>
                              u.name?.toLowerCase().includes(query) ||
                              u.email?.toLowerCase().includes(query)
                          )
                        );
                      }}
                      className="w-full border rounded-lg px-3 py-2 mb-2 focus:ring-2 focus:ring-violet-500"
                    />

                    {/* User List */}
                    <div className="max-h-40 overflow-y-auto border rounded-lg p-2 bg-gray-50">
                      {users.length > 0 ? (
                        users.map((u) => (
                          <div
                            key={u._id}
                            className="flex items-center gap-2 p-1 hover:bg-violet-50 rounded-md"
                          >
                            <input
                              type="checkbox"
                              checked={form.assignedTo.includes(u._id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setForm({
                                    ...form,
                                    assignedTo: [...form.assignedTo, u._id],
                                  });
                                } else {
                                  setForm({
                                    ...form,
                                    assignedTo: form.assignedTo.filter(
                                      (id) => id !== u._id
                                    ),
                                  });
                                }
                              }}
                            />
                            <span className="text-sm">
                              {u.firstname || "Unnamed"}{" "}
                              <span className="text-gray-500">
                                ({u.email})
                              </span>
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-400 text-sm">No users found</p>
                      )}
                    </div>

                    {/* Selected Users Chips */}
                    <div className="flex flex-wrap gap-2 mt-2">
                      {form.assignedTo.map((id) => {
                        const user = allUsers.find((u) => u._id === id);
                        return (
                          <motion.div
                            key={id}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="flex items-center bg-violet-100 text-violet-700 px-2 py-1 rounded-lg text-sm"
                          >
                            {user?.name || user?.email}
                            <button
                              onClick={() =>
                                setForm({
                                  ...form,
                                  assignedTo: form.assignedTo.filter(
                                    (uid) => uid !== id
                                  ),
                                })
                              }
                              className="ml-2 text-violet-600 hover:text-red-500"
                            >
                              ✕
                            </button>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-3">
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gray-200 rounded-lg"
              >
                Cancel
              </motion.button>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-violet-600 text-white rounded-lg shadow-md"
              >
                {editCoupon ? "Update" : "Create"}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

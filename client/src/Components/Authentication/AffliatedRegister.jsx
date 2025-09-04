import { useState, useContext } from "react";
import { AppContext } from "../../../Context/Global_Context";
import { toast } from "react-hot-toast";
import axios from "axios";

export default function AffiliateRegisterModal({ isOpen, onClose, onSuccess }) {
  const { backendUrl } = useContext(AppContext);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    payoutMethod: "UPI",
    payoutDetails: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const { data } = await axios.post(
        `${backendUrl}/api/affiliate/register`,
        formData,
        { withCredentials: true }
      );
      toast.success("✅ Registered successfully! Please wait for approval.");
      onSuccess?.(data);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          ✖
        </button>

        <h2 className="text-2xl font-bold mb-6 text-center">
          Affiliate Registration
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          {/* Payout Method */}
          <select
            name="payoutMethod"
            value={formData.payoutMethod}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="UPI">UPI</option>
            <option value="Bank">Bank Transfer</option>
            <option value="PayPal">PayPal</option>
          </select>

          <input
            type="text"
            name="payoutDetails"
            placeholder="UPI ID / Bank Details / PayPal Email"
            value={formData.payoutDetails}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>
      </div>
    </div>
  );
}

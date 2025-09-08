import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../Context/Global_Context";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Lock,
  Phone,
  User,
  Wallet,
  X,
  LogIn,
  UserPlus,
} from "lucide-react";
import logo from "../../assets/logo/Shop4u.png";
import { Link } from "react-router-dom";
export default function AffiliateLanding() {
  let {backendUrl,user}=useContext(AppContext)
  const [activeModal, setActiveModal] = useState(null); // "register" | "login" | null

  return (
    <div className="min-h-screen min-w-screen bg-gradient-to-br from-purple-50 via-white to-green-50 flex flex-col items-center px-6 overflow-x-hidden">
        {/* ✅ NAVBAR */}
            <header
              className={`relative top-0   inset-x-0 z-40 transition-all duration-300 min-w-screen max-w-7xl  border-b border-gray-300 `}
            >
              <div className="max-w-7xl mx-auto flex items-center justify-between px-15 py-3">
                {/* Logo */}
                <Link to={'/'}
                  className="flex items-center gap-2 font-bold text-xl cursor-pointer"
                 
                >
                  <img src={logo} alt="logo" className="w-40  object-contain" />
                  {/* <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">EcomStore</span> */}
                </Link>
      
           
      
                {/* Desktop Buttons */}
                <div className="hidden md:flex items-center gap-3">
                  {!user ? (
                    <>
                      <Link
                        to={"/login"}
                        className="flex items-center gap-1 px-4 py-2 rounded-sm border border-purple-300 text-purple-700 hover:bg-purple-50 text-sm"
                      >
                        <LogIn size={16} /> Login
                      </Link>
                      <Link
                        to={"/register"}
                        className="flex items-center gap-1 px-4 py-2 rounded-sm bg-purple-600 text-white hover:bg-purple-700 text-sm"
                      >
                        <UserPlus size={16} /> Register
                      </Link>
                    </>
                  ) : (
                   ''
                  )}
                </div>
      
           
              </div>
      
              {/* Mobile Nav */}
              {open && (
                <div className="md:hidden bg-white/95 border-t border-gray-100 px-4 py-4 space-y-4 shadow-lg">
                  <div className="pt-4 border-t border-gray-200 flex flex-col gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-purple-300 text-purple-700 hover:bg-purple-50 text-sm w-full justify-center">
                      <LogIn size={18} /> Login
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-700 text-sm w-full justify-center">
                      <UserPlus size={18} /> Register
                    </button>
                  </div>
                </div>
              )}
            </header>
      {/* ===== Hero Section ===== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl flex flex-col md:flex-row items-center justify-between gap-12  py-16"
      >
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-green-600 to-purple-600 bg-clip-text text-transparent">
            Join Our Affiliate Program
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Earn high commissions by referring new merchants. Build your passive
            income stream with ease.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveModal("register")}
              className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition"
            >
              <UserPlus size={18} />
              Apply Now
            </button>
            <button
              onClick={() => setActiveModal("login")}
              className="flex items-center gap-2 bg-white border px-6 py-3 rounded-full shadow hover:bg-gray-50 transition"
            >
              <LogIn size={18} />
              Login
            </button>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <motion.img
            src="https://img.freepik.com/premium-photo/man-is-sitting-desk-with-computer-graph-screen_1029679-107170.jpg?uid=R128523969&ga=GA1.1.797873182.1752061799&semt=ais_incoming&w=740&q=80"
            alt="Affiliate Program"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl shadow-sm w-[400px] md:w-[500px]"
          />
        </div>
      </motion.div>

      {/* ===== Modals ===== */}
      <AnimatePresence>
        {activeModal === "register" && (
          <RegisterModal onClose={() => setActiveModal(null)} />
        )}
        {activeModal === "login" && (
          <LoginModal onClose={() => setActiveModal(null)} />
        )}
      </AnimatePresence>

      {/* ===== Features Section ===== */}
<section id="features" className="py-20 bg-gradient-to-b from-white to-purple-50">
  <div className="max-w-6xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-bold mb-12">Why Join Our Affiliate Program?</h2>
    <div className="grid md:grid-cols-4 gap-8">
      <FeatureCard
        title="High Commissions"
        desc="Earn generous payouts for every referral you bring."
        icon="💰"
      />
      <FeatureCard
        title="Real-Time Tracking"
        desc="Track your clicks, signups, and sales live."
        icon="📊"
      />
      <FeatureCard
        title="Dedicated Dashboard"
        desc="Get access to an easy-to-use affiliate dashboard."
        icon="🖥️"
      />
      <FeatureCard
        title="Fast Payouts"
        desc="Withdraw your earnings quickly through UPI, Bank, or PayPal."
        icon="⚡"
      />
    </div>
  </div>
</section>

      {/* ===== Footer ===== */}
<footer id="contact" className="bg-gray-900 text-gray-300 py-12 mt-12 min-w-screen">
  <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
    {/* Company */}
    <div>
      <img src={logo} alt="logo" className="w-32 mb-3" />
      <p className="text-sm">
        OnlineShop4U – Your trusted eCommerce partner. Join our Affiliate program
        and grow with us.
      </p>
    </div>

    {/* Links */}
    <div>
      <h4 className="font-bold text-white mb-3">Quick Links</h4>
      <ul className="space-y-2 text-sm">
        <li><Link to="/about" className="hover:text-purple-400">About Us</Link></li>
        <li><Link to="/pricing" className="hover:text-purple-400">Pricing</Link></li>
        <li><Link to="/affiliate" className="hover:text-purple-400">Affiliate Program</Link></li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h4 className="font-bold text-white mb-3">Contact</h4>
      <p>Email: support@onlineshop4u.in</p>
      <p>Phone: +91 98765 43210</p>
    </div>

    {/* Social */}
    <div>
      <h4 className="font-bold text-white mb-3">Follow Us</h4>
      <div className="flex gap-4">
        <a href="#" className="hover:text-purple-400">Facebook</a>
        <a href="#" className="hover:text-purple-400">Instagram</a>
        <a href="#" className="hover:text-purple-400">LinkedIn</a>
      </div>
    </div>
  </div>
  <div className="text-center text-gray-500 text-sm mt-8">
    © {new Date().getFullYear()} OnlineShop4U. All rights reserved.
  </div>
</footer>
    </div>
  );
}

/* 🔹 Register Modal */
function RegisterModal({ onClose }) {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    payoutMethod: "UPI",
    payoutDetails: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await axios.post(`${backendUrl}/api/affiliate/register`, formData, {
        withCredentials: true,
      });
      toast.success("✅ Registered successfully! Awaiting approval.");
      onClose();
      navigate("/affiliate/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalWrapper onClose={onClose} title="Affiliate Registration">
      <FormInput
        icon={<User />}
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
      />
      <FormInput
        icon={<Mail />}
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
      />
      <FormInput
        icon={<Lock />}
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
      />
      <FormInput
        icon={<Phone />}
        label="Phone Number"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
      />
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Payout Method</label>
        <div className="flex items-center border rounded-lg p-3">
          <Wallet className="w-5 h-5 text-gray-400 mr-2" />
          <select
            name="payoutMethod"
            value={formData.payoutMethod}
            onChange={handleChange}
            className="flex-1 outline-none"
          >
            <option value="UPI">UPI</option>
            <option value="Bank">Bank Transfer</option>
            <option value="PayPal">PayPal</option>
          </select>
        </div>
      </div>
      <FormInput
        icon={<Wallet />}
        label="Payout Details"
        name="payoutDetails"
        value={formData.payoutDetails}
        onChange={handleChange}
        placeholder="UPI ID / Bank Details / PayPal Email"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg disabled:opacity-50 mt-4"
      >
        {loading ? "Registering..." : "Register"}
      </button>
    </ModalWrapper>
  );
}

/* 🔹 Login Modal */
function LoginModal({ onClose }) {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async () => {
    try {
      setLoading(true);
      await axios.post(`${backendUrl}/api/affiliate/login`, formData, {
        withCredentials: true,
      });
      toast.success("✅ Login successful!");
      onClose();
      navigate("/affiliate/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalWrapper onClose={onClose} title="Affiliate Login">
      <FormInput
        icon={<Mail />}
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
      />
      <FormInput
        icon={<Lock />}
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
      />

      <button
        onClick={handleLogin}
        disabled={loading}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg disabled:opacity-50 mt-4"
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </ModalWrapper>
  );
}

/* 🔹 Shared Modal Wrapper */
function ModalWrapper({ children, onClose, title }) {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-black/50 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={20} />
        </button>
        <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>
        {children}
      </motion.div>
    </motion.div>
  );
}

/* 🔹 Shared Input Component */
function FormInput({
  icon,
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
}) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">{label}</label>
      <div className="flex items-center border rounded-lg p-3">
        <span className="w-5 h-5 text-gray-400 mr-2">{icon}</span>
        <input
          type={type}
          name={name}
          placeholder={placeholder || label}
          value={value}
          onChange={onChange}
          className="flex-1 outline-none"
        />
      </div>
    </div>
  );
}
{/* Feature Card Component */}
function FeatureCard({ title, desc, icon }) {
  return (
    <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}
import { Link } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import axios from "axios";
import "./Styles/EmailNote.scss";
import Lottie from "lottie-react";
import anime from "../../assets/Lottie_Animation/Register_Blast_Anime.json";
import { AppContext } from "../../../Context/Global_Context";
import { Helmet } from "react-helmet-async";
const EmailNote = () => {

  let {backendUrl}=useContext(AppContext)
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // ✅ Get user email from localStorage/cookie (saved at register time)
  const userEmail = localStorage.getItem("registeredEmail");

  // 🔹 Show animation for 5 seconds, then popup
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleResend = async () => {
    setLoading(true);
    setMessage("");
    try {
      await axios.post(
        `${
          backendUrl
        }/api/auth/resend-verify-email`,
        { email: userEmail }, // send email explicitly if required
      );
      setMessage("✅ Verification email resent. Please check your inbox.");
    } catch (err) {
      setMessage("❌ Failed to resend email. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
       <Helmet>
            {/* Basic Meta */}
            <title>OnlineShop4U — Create Your Store in Minutes</title>
            <meta
              name="description"
              content="Easily create your eCommerce store with OnlineShop4U. Manage products, accept payments, and grow your business — no coding required!"
            />
            <meta
              name="keywords"
              content="ecommerce, online shop builder, custom domain, shop, online store, business website"
            />
            <meta name="author" content="OnlineShop4U" />
    
            {/* Open Graph (for WhatsApp, Facebook, etc.) */}
            <meta
              property="og:title"
              content="Create Your Online Store in Minutes | OnlineShop4U"
            />
            <meta
              property="og:description"
              content="Launch your online store easily with OnlineShop4U. Custom domain, smart dashboard, and secure checkout!"
            />
            <meta
              property="og:image"
              content="https://onlineshop4u.in/og-image.png"
            />
            <meta property="og:url" content="https://onlineshop4u.in" />
            <meta property="og:type" content="website" />
    
            {/* Twitter Meta */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta
              name="twitter:title"
              content="OnlineShop4U — Launch Your Store Fast"
            />
            <meta
              name="twitter:description"
              content="Create and manage your online store easily. Start selling today!"
            />
            <meta
              name="twitter:image"
              content="https://onlineshop4u.in/og-image.png"
            />
    
         
            {/* ✅ Favicon from public folder */}
            <link rel="icon" type="image/png" href="/shop4ufav.png" sizes="32x32" />
            <link rel="apple-touch-icon" href="/shop4ufav.png" />
          </Helmet>
              <div
      className={`flex items-center justify-center min-h-screen min-w-screen p-6 transition-all duration-700 ${
        showPopup ? "bg-animated-gradient" : "bg-white"
      }`}
    >
      {!showPopup ? (
        // 🔹 Initial animation only
        <div className="anime">
          <Lottie
            animationData={anime}
            background="transparent"
            speed="1"
            style={
              window.innerWidth > 776
                ? { width: "auto", height: "400px" }
                : { width: "220px" }
            }
            loop={false}
            autoplay
          />
        </div>
      ) : (
        // 🔹 Popup after 5s
        <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-lg w-full text-center popup-box animate-fade-in">
          <div className="text-5xl mb-4">📩</div>
          <h2 className="text-2xl font-bold mb-2 text-gray-600">
            Verification Email Sent!
          </h2>

          <p className="font-semibold text-green-600 mb-6 w-full">
            {userEmail || "your email address"}
          </p>

          <ul className="text-gray-500 text-sm mb-6 space-y-2 text-left">
            <li>⏳ It may take a few seconds (or) minutes for the email to arrive.</li>
            <li>
              📂 Check your <b>Spam</b> or <b>Promotions</b> folder.
            </li>
            <li>
              ⚠️ The link will expire in <b>1 Hour</b>.
            </li>
          </ul>

          {message && (
            <p className="text-sm text-green-600 font-medium mb-4">{message}</p>
          )}

          <div className="flex flex-col gap-3">
            <Link
              to="/login"
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-sm font-semibold shadow-md hover:scale-105 transition"
            >
              Back to Login
            </Link>
            <button
              className="bg-gray-100 text-gray-800 px-6 py-3 rounded-sm font-semibold shadow hover:bg-gray-200 transition disabled:opacity-50"
              onClick={handleResend}
              disabled={loading}
            >
              {loading ? "Sending..." : "Resend Email"}
            </button>
          </div>
        </div>
      )}
    </div>
    </>

  );
};

export default EmailNote;

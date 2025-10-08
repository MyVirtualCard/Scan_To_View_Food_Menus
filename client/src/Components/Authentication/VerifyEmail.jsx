import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { AppContext } from "../../../Context/Global_Context";
import { Helmet } from "react-helmet-async";
export default function EmailVerified() {
  let { checkAuth, backendUrl } = useContext(AppContext);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  useEffect(() => {
    const verifyUserEmail = async () => {
      const toastId = toast.loading("Verifying your email...");

      try {
        const response = await axios.get(
          `${backendUrl}/api/auth/verify-email?token=${token}`,
          { withCredentials: true }
        );

        toast.dismiss(toastId);

        if (response.data.AccessToken) {
          // ✅ same as login flow
          localStorage.setItem("token", response.data.AccessToken);
          Cookies.set("AccessToken", response.data.AccessToken, {
            expires: 30,
          });
        }
        await checkAuth();
        // toast.success(response.data.message);
        setTimeout(() => {
          navigate("/client/My-Shop");
        }, 1000);
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error.response?.data?.message || "Verification Failed!");
        navigate("/login");
      }
    };

    if (token) verifyUserEmail();
  }, [token, navigate]);
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-purple-600 to-blue-600">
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
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center animate-fadeIn">
        <CheckCircle2 className="mx-auto text-green-500 w-16 h-16 mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Email Verified
        </h2>
        <p className="text-gray-600 mb-6">
          Your email has been verified successfully.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="px-6 py-2 bg-green-600 text-white font-medium rounded-sm shadow hover:bg-green-700 transition"
        >
          Go to Login
        </button>
      </div>
    </div>
  );
}

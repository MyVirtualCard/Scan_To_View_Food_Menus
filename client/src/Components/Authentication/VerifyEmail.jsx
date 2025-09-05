import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { AppContext } from "../../../Context/Global_Context";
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
        console.log(response);

        if (response.data.AccessToken) {
          // ✅ same as login flow
          localStorage.setItem("token", response.data.AccessToken);
          Cookies.set("AccessToken", response.data.AccessToken, {
            expires: 30,
          });
        }
        await checkAuth();
        // toast.success(response.data.message);

        setTimeout(() => navigate("/client/My-Shop"), 1000);
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error.response?.data?.message || "Verification Failed!");
        setTimeout(() => navigate("/login"), 2000);
      }
    };

    if (token) verifyUserEmail();
  }, [token, navigate]);
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-purple-500 via-purple-600 to-blue-600">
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

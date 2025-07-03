import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import './Styles/VerifyEmail.scss'
import { TbLogin } from "react-icons/tb";
const VerifyEmail = () => {
  const [params] = useSearchParams();
  const [status, setStatus] = useState("Verifying...");

  useEffect(() => {
    const verify = async () => {
      const token = params.get("token");
      if (!token) return setStatus("Invalid verification link.");

      try {
        const res = await axios.get(
          `${import.meta.env.VITE_APP_BACKEND_API_URL}/api/auth/verify-email?token=${token}`
        );
        setStatus("✅ Email verified successfully. You can now login.");
      } catch (err) {
        setStatus("❌ Verification failed. Link may be expired or invalid.");
      }
    };

    verify();
  }, []);

  return (
    <div className="p-10 text-center text-lg w-full verify_email_container">
      <h1 className="text-2xl font-bold text-green-600 mb-4">Email Verification</h1>
      <p>{status}</p>
      <small className="flex align-middle justify-center gap-0.5 action">
        <TbLogin className="icon"/>
        <Link to={'/login'} className="text-blue-700">Back To Login</Link>
      </small>
    </div>
  );
};

export default VerifyEmail;

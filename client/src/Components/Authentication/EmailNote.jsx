
import { MdWidthFull } from "react-icons/md";
import { Link } from "react-router-dom";
import './Styles/EmailNote.scss'
import { FaHome } from "react-icons/fa";
const EmailNote = () => {

  return (
    <div className="p-10 text-center text-lg w-full bg-amber-700 m-auto email_note">
      <h1 className="text-2xl font-bold text-green-600 mb-4">Check Your Email to verify your account!</h1>
      <small>
        <div className="icon">
            <FaHome/>
        </div>
        <Link to={import.meta.env.VITE_APP_FRONTEND_API_URL}>Go to Home Page</Link>
      </small>
    </div>
  );
};

export default EmailNote;

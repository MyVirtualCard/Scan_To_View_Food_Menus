import { useContext } from "react";
import { AppContext } from "../../../Context/Global_Context.jsx";
import { Navigate } from "react-router-dom";

const ProtectedVerifiedUser = ({ children }) => {
  const { user, loading } = useContext(AppContext);
  
  

  if (loading) return <div className="text-center p-4">Checking login...</div>;

  return user ? children : <Navigate to="/login" />;
};

export default ProtectedVerifiedUser;

import { Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../Context/Global_Context";


const CheckoutGuard = ({ children }) => {
  const { client } = useContext(AppContext);
  const location = useLocation();

  const isClientReady =
    client &&
    client.fullName &&
    client.phone &&
    client.email;

  if (!isClientReady) {
    return (
      <Navigate
        to={`/${location.pathname.split("/")[1]}`}
        state={{ signUpToggle: true }}
        replace
      />
    );
  }

  return children;
};

export default CheckoutGuard;

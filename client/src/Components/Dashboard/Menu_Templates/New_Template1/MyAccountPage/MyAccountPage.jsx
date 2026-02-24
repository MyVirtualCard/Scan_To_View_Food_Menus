import React, { useContext, useState } from "react";
import "./styles/MyAccountPage.scss";
import { Outlet, useLocation, useOutletContext } from "react-router-dom";
import AccountSidebar from "./AccountSidebar";
import { AppContext } from "../../../../../../Context/Global_Context";
import { Menu } from "lucide-react";
import {
  UserRound,
  Package,
  Coins,
  MapPin,
  Heart,
  Gift,
  Headphones,
  LogOut,
} from "lucide-react";
const MyAccountPage = () => {
  let{client,fetchClient}=useContext(AppContext);
 const [sidebarOpen, setSidebarOpen] = useState(false);
  let { Shop,Items,Categories } = useOutletContext();
    const location = useLocation();

  const lastSegment = (() => {
  const last = location.pathname.split("/").filter(Boolean).pop() || "";
  return last.charAt(0).toUpperCase() + last.slice(1);
})();

  const menuItems = [
    {
      name: "My Profile",
      icon: <UserRound size={18} />,
      path: `/${Shop?.shopUsername}/my-account/profile`,
    },
    {
      name: "My Orders",
      icon: <Package size={18} />,
      path: `/${Shop?.shopUsername}/my-account/orders`,
    },

    {
      name: "My Addresses",
      icon: <MapPin size={18} />,
      path: `/${Shop?.shopUsername}/my-account/address`,
    },
    {
      name: "My Wishlist",
      icon: <Heart size={18} />,
      path: `/${Shop?.shopUsername}/my-account/wishlist`,
    },
   
    {
      name: "Contact Us",
      icon: <Headphones size={18} />,
      path: `/${Shop?.shopUsername}/support`,
    },
  ];

  const showAccountSidebar = location.pathname.includes("/my-account");
  return (
    <>
      {/* <div className="my_accountPage_container max-w-9xl min-h-[90vh] ">
        <div className="flex min-h-[90vh] gap-4">
        
        {showAccountSidebar &&    <AccountSidebar Shop={Shop} />}
         
       
          <div className="account_content flex-10 min-h-[90vh]">
            <Outlet context={{client,fetchClient,Shop,Items,Categories}}/> 
          </div>
        </div>
      </div> */}
      <div className="max-w-9xl min-h-[90vh]">
      <div className="flex min-h-[90vh] gap-4 relative">

        {/* Mobile Toggle Button */}
        {/* <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden fixed top-20 left-4 z-40 
          bg-white border shadow-sm p-2 rounded-md"
        >
          <Menu size={20} />
        </button> */}

        <AccountSidebar
          Shop={Shop}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          menuItems={menuItems}
        />

        <div className="flex-1 min-h-[90vh]">
      
          <Outlet context={{ client, fetchClient, Shop,setSidebarOpen,lastSegment }} />
        </div>
      </div>
    </div>
    </>
  );
};

export default MyAccountPage;

import React, { useEffect, useState } from "react";
import "./Client_Dashboard.scss";
import SideNav from "./Sidenav/SideNav";
import Content from "./Content/Content";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../../../Context/Global_Context";
import toast from "react-hot-toast";
import axios from "axios";
import ClientSupport from "../ClientSupport";
import { MessageSquare, X } from "lucide-react";
import { Bot } from "lucide-react"
const Dashboard = () => {
  let {
    user,
    shop,
    setShop,
    backendUrl,
    loading,
    setLoading,
    reload,
    setReload,
    category,
    setCategory,
    setItems,
    items,
    orders,
    setOrders,
    setEnquiries,
    plan,
    setPlan,
  } = useContext(AppContext);

  let navigate = useNavigate();
  let location = useLocation();
  const [open, setOpen] = useState(false);
  let [sideMenuclose, setsideMenuclose] = useState(false);
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController(); // for request cancellation

    const fetchData = async () => {
      try {
        // Step 1: Fetch Shop (needed for shopUsername)
        const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
          signal: controller.signal,
        });

        const shopData = shopResponse?.data?.data?.[0];
        if (!shopData) throw new Error("Shop data not found");

        if (isMounted) {
          setShop(shopResponse.data.data);
          setReload(false); // reset reload once data is fetched
        }

        // Step 2: Fetch all dependent data in parallel
        const [categoryRes, itemRes, orderRes, enquiryRes, planRes] =
          await Promise.all([
            axios.get(`${backendUrl}/api/category/${shopData.shopUsername}`, {
              withCredentials: true,
              signal: controller.signal,
            }),
            axios.get(`${backendUrl}/api/item/${shopData.shopUsername}`, {
              withCredentials: true,
              signal: controller.signal,
            }),
            axios.get(
              `${backendUrl}/api/orders/allOrderShop/${shopData.shopUsername}`,
              {
                withCredentials: true,
                signal: controller.signal,
              }
            ),
            axios.get(
              `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
              {
                withCredentials: true,
                signal: controller.signal,
              }
            ),
            axios.get(`${backendUrl}/api/subscription/check`, {
              withCredentials: true,
              signal: controller.signal,
            }),
          ]);

        if (isMounted) {
          setCategory(categoryRes.data?.data);
          setItems(itemRes.data?.data);
          setOrders(orderRes.data?.data);
          setEnquiries(enquiryRes.data?.data);
          setPlan(planRes.data);
        }
      } catch (error) {
        if (!axios.isCancel(error)) {
          console.error(
            error.response?.data?.message || "Failed to fetch data"
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
      controller.abort(); // cancel ongoing requests
    };
  }, [location.pathname, reload]); // 👈 refetch when pathname changes OR reload is true
  return (
    <>
      <div className="dashboard_container relative">
        <div className={`left_sidenav ${sideMenuclose ? "close" : ""}`}>
          <SideNav
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
          />
        </div>
        <div
          className={`right_content  ${sideMenuclose ? "expandContent" : ""}`}
          onClick={() => setOpen(false)}
        >
          <Content
            user={user}
            sideMenuclose={sideMenuclose}
            setsideMenuclose={setsideMenuclose}
          />
        </div>
        <div className="fixed top-19 right-1 z-50 min-h-screen">
          {/* Chat Box */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden shadow-lg rounded-2xl ${
              open ? "min-h-screen h-[500px] w-[350px]" : "h-0 w-0"
            }`}
          >
            {open && (
              <div className="relative h-full w-full">
                {/* Close Button */}
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-5 right-2 text-gray-100 hover:text-gray-900 z-10"
                >
                  <X className="w-5 h-5" />
                </button>
                <ClientSupport user={user} />
              </div>
            )}
          </div>
        </div>
        {/* Floating Support Icon */}
{!open && (
  <button
    onClick={() => setOpen(true)}
    className="group absolute bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg flex items-center justify-center absolute bottom-4 right-4 transition-transform duration-300 hover:scale-110"
  >
    {/* Animated pulse effect */}
    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>

    {/* Bot Icon */}
    <span className="relative flex items-center justify-center">
      <Bot className="w-7 h-7 animate-bounce" />
    </span>

    {/* Tooltip on hover */}
    <span className="absolute right-16 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
      Chat with Support
    </span>
  </button>
)}

      </div>
    </>
  );
};

export default Dashboard;

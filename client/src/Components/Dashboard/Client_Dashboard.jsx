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
import { Bot } from "lucide-react";
import { MdOutlineSupportAgent } from "react-icons/md";
const Dashboard = () => {
  let {
    user,
    shop,
    setShop,
    backendUrl,
    loading,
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
  // useEffect(() => {
  //   let isMounted = true;
  //   const controller = new AbortController();

  //   const fetchData = async () => {
  //     try {
  //       // Step 1: Fetch Shop (needed for shopUsername)
  //       const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
  //         withCredentials: true,
  //         signal: controller.signal,
  //       });

  //       const shopData = shopResponse?.data?.data?.[0];
  //       if (!shopData) throw new Error("Shop data not found");

  //       if (isMounted) {
  //         setShop(shopResponse.data.data);
  //         setReload(false); // reset reload once data is fetched
  //       }

  //       // Step 2: Fetch all dependent data in parallel
  //       const [categoryRes, itemRes, orderRes, enquiryRes, planRes] =
  //         await Promise.all([
  //           axios.get(`${backendUrl}/api/category/${shopData.shopUsername}`, {
  //             withCredentials: true,
  //             signal: controller.signal,
  //           }),
  //           axios.get(`${backendUrl}/api/item/shop/${shopData.shopUsername}`, {
  //             withCredentials: true,
  //             signal: controller.signal,
  //           }),
  //           axios.get(
  //             `${backendUrl}/api/orders/${shopData._id}`,
  //             {
  //               withCredentials: true,
  //               signal: controller.signal,
  //             }
  //           ),
  //           axios.get(
  //             `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`,
  //             {
  //               withCredentials: true,
  //               signal: controller.signal,
  //             }
  //           ),
  //           axios.get(`${backendUrl}/api/subscription/check`, {
  //             withCredentials: true,
  //             signal: controller.signal,
  //           }),
  //         ]);

  //       if (isMounted) {
  //         setCategory(categoryRes.data?.data);
  //         setItems(itemRes.data?.data);

  //         setOrders(orderRes.data?.order);
  //         setEnquiries(enquiryRes.data?.data);
  //         setPlan(planRes.data);
  //       }
  //     } catch (error) {
  //       if (!axios.isCancel(error)) {
  //         console.error(
  //           error.response?.data?.message || "Failed to fetch data"
  //         );
  //       }
  //     }

  //   };

  //   fetchData();

  //   return () => {
  //     isMounted = false;
  //     controller.abort();
  //   };
  // }, [location.pathname, reload]);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        // Fetch shop first
        const shopRes = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
          signal: controller.signal,
        });

        const shopData = shopRes?.data?.data?.[0];
        if (!shopData) throw new Error("Shop data not found");

        if (isMounted) {
          setShop(shopRes.data.data);
        }

        // Safe fetch wrapper (returns [] if 404 or error)
        const safeFetch = async (url) => {
          try {
            const res = await axios.get(url, {
              withCredentials: true,
              signal: controller.signal,
            });
            return res.data;
          } catch (err) {
            if (err.response?.status === 404) {
              return {}; // fallback if not found
            }
            if (!axios.isCancel(err)) {
              console.error("Error fetching:", url, err.message);
            }
            return {};
          }
        };

        // Fetch in parallel
        const [categoryRes, itemRes, orderRes, enquiryRes, planRes] =
          await Promise.all([
            safeFetch(`${backendUrl}/api/category/${shopData.shopUsername}`),
            safeFetch(`${backendUrl}/api/item/shop/${shopData.shopUsername}`),
            safeFetch(`${backendUrl}/api/orders/${shopData._id}`),
            safeFetch(
              `${backendUrl}/api/enquiry/allEnquiryShop/${shopData.shopUsername}`
            ),
            safeFetch(`${backendUrl}/api/subscription/check`),
          ]);

        if (isMounted) {
          setCategory(categoryRes?.data || []);
          setItems(itemRes?.data || []);
          setOrders(orderRes?.order || []); // empty if 404
          setEnquiries(enquiryRes?.data || []);
          setPlan(planRes || []);
        }
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error(err.response?.data?.message || err.message);
        }
      }
    };

    if (!loading && user?.role === "user") fetchData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [user, loading, location.pathname, reload]);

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
            className="group bg-green-600 hover:bg-green-700 text-white rounded-full p-2 shadow-lg flex items-center justify-center absolute bottom-3 right-3 transition-transform duration-300 hover:scale-110"
          >
            {/* Animated pulse effect */}
            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>

            {/* Bot Icon */}
            <span className="relative flex items-center justify-center">
              <Bot className="w-5 h-5 animate-bounce" />
            </span>

            {/* Tooltip on hover */}
            <span className="absolute right-13 bottom-0 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity min-w-max flex justify-center gap-1 place-items-center">
              Chat with Support <MdOutlineSupportAgent />
            </span>
          </button>
        )}
      </div>
    </>
  );
};

export default Dashboard;

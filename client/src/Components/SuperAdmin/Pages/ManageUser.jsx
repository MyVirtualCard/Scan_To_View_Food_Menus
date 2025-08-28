import { useState,useEffect } from "react";

import Shop_Content from "../../Dashboard/Pages/Shop";
import Category from "../../Dashboard/Pages/Category";
import Items from "../../Dashboard/Pages/Items";
import Orders from "../../Dashboard/Pages/Orders";
import Enquiry from "../../Dashboard/Pages/Enquiry";
import Dashboard from "../ManageUser_Pages/Dashboard";

const ManageUser = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("impersonateUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);


  if (!user) return <p>No user selected</p>;
  const tabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "shop", label: "Shop" },
    { id: "categories", label: "Categories" },
    { id: "items", label: "Items" },
    { id: "orders", label: "Orders" },
    { id: "enquiries", label: "Enquiries" },
  ];

  console.log(user)

  return (
    <div className="py-4 px-1 w-full mx-auto absolute t-0 l-0">
      {/* Horizontal Scrollable Menu */}
      <div className="flex w-full overflow-x-auto place-items-center space-x-15  bg-gray-300 p-2 px-4 rounded-sm m-2 mx-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-md whitespace-nowrap text-sm font-medium ${
              activeTab === tab.id
                ? "bg-purple-600 text-white shadow-md"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-4 bg-white shadow-md rounded-lg p-4">
        {activeTab === "dashboard" && <Dashboard userId={user._id} user={user} />}
        {activeTab === "shop" && <Shop_Content userId={user._id} />}
        {activeTab === "categories" && <Category userId={user._id} />}
        {activeTab === "items" && <Items userId={user._id} />}
        {activeTab === "orders" && <Orders userId={user._id} />}
        {activeTab === "enquiries" && <Enquiry userId={user._id} />}
      </div>
    </div>
  );
};

export default ManageUser;

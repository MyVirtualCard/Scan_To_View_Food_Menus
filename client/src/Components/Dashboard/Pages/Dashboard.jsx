// import React, { useState } from "react";
// import "./styles/Dashboard.scss";
// import hand from "../../../assets/emojii/hand.png";
// import shopIcon from "../../../assets/emojii/food_stal.png";
// import categoryIcon from "../../../assets/emojii/category.png";
// import item from "../../../assets/emojii/item.png";
// import money from "../../../assets/emojii/money.png";
// import OverviewChart from "./OverviewChart";
// import { useContext } from "react";
// import { AppContext } from "../../../../Context/Global_Context";
// import { useEffect } from "react";
// import SubscriptionCard from "./SubscriptionCard";
// const Dashboard = () => {
//   let { shop, setShop, category,items,plan,user } = useContext(AppContext);
//   let [TotalShop, setTotalShop] = useState(0);
//   let [TotalCategory, setTotalCategory] = useState(0);
//   let [TotalItems, setTotalItems] = useState(0);

//   useEffect(() => {
//     setTotalShop(shop?.length);
//     setTotalCategory(category?.length);
//     setTotalItems(items?.length)
//   }, []);

//   return (
//     <>
//       <div className="dashboard_page_container">
//         <div className="user_welcome_note">
//           <h4>
//             Hi , <span>{`${user?.firstname} ${user?.lastname}`}</span>{" "}
//           </h4>
//           <img src={hand} alt="hand" />
//         </div>
//         <div className="plan_details">
//         <SubscriptionCard subscription={plan?.subscription} />
//         </div>
//         <div className="detail_box_container">
//           <div className="box">
//             <div className="icon">
//               <img src={shopIcon} alt="shop" />
//             </div>
//             <div className="title">
//               <p>Total Store</p>
//             </div>
//             <div className="count">
//               {TotalShop <= 9 ? <p>0{TotalShop}</p> : <p>{TotalShop}</p>}
//             </div>
//           </div>
//           <div className="box">
//             <div className="icon">
//               <img src={categoryIcon} alt="shop" />
//             </div>
//             <div className="title">
//               <p>Total Categories</p>
//             </div>
//             <div className="count">
//               {TotalCategory <= 9 ? (
//                 <p>0{TotalCategory}</p>
//               ) : (
//                 <p>{TotalCategory}</p>
//               )}
//             </div>
//           </div>
//           <div className="box">
//             <div className="icon">
//               <img src={item} alt="shop" />
//             </div>
//             <div className="title">
//               <p>Total Products/Items</p>
//             </div>
//             <div className="count">
//               {TotalItems <= 9 ? <p>0{TotalItems}</p> : <p>{TotalItems}</p>}
//             </div>
//           </div>
        
//         </div>
//         <div className="overview_container">
//           <OverviewChart
//             TotalShop={TotalShop}
//             TotalCategory={TotalCategory}
//             TotalItems={TotalItems}
//           />
//         </div>
//       </div>
//     </>
//   );
// };

// export default Dashboard;
import React, { useContext } from "react";
import "./styles/Dashboard.scss";
import { AppContext } from "../../../../Context/Global_Context";
import OverviewChart from "./OverviewChart";
import SubscriptionCard from "./SubscriptionCard";

// Modern lucide-react icons
import { Store, Layers, Package } from "lucide-react";

const Dashboard = () => {
  const { shop, category, items, plan, user } = useContext(AppContext);

  const TotalShop = shop?.length || 0;
  const TotalCategory = category?.length || 0;
  const TotalItems = items?.length || 0;

  // Reusable Stat Card
  const StatCard = ({ icon: Icon, title, value, gradient }) => (
    <div className="relative group overflow-hidden bg-white shadow-md rounded-2xl px-6 py-6 hover:shadow-2xl transition-all duration-500">
      {/* Background Accent */}
      <div
        className={`absolute inset-0 opacity-10 blur-2xl ${gradient}`}
      ></div>

      <div className="flex items-center gap-5 relative z-10">
        {/* Icon with gradient circle */}
        <div
          className={`w-16 h-16 flex items-center justify-center rounded-xl text-white shadow-lg ${gradient} transform group-hover:scale-110 transition-transform duration-500`}
        >
          <Icon size={28} />
        </div>

        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            {value <= 9 ? `0${value}` : value}
          </h3>
        </div>
      </div>
    </div>
  );

  return (
    // <div className="dashboard_page_container p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
    //   {/* Welcome Section */}
    //   <div className="flex items-center justify-between mb-8">
    //     <h4 className="text-3xl font-bold text-gray-800">
    //       Hi,{" "}
    //       <span className="text-purple-600">
    //         {`${user?.firstname} ${user?.lastname}`}
    //       </span>{" "}
    //       👋
    //     </h4>
    //   </div>

    //   {/* Subscription Info */}
    //   <div className="mb-10">
    //     <SubscriptionCard subscription={plan?.subscription} />
    //   </div>

    //   {/* Stats Section */}
    //   <h5 className="text-lg font-semibold text-gray-700 mb-4">
    //     Quick Status
    //   </h5>
    //   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-5">
    //     <StatCard
    //       icon={Store}
    //       title="Total Store"
    //       value={TotalShop}
    //       gradient="bg-gradient-to-r from-purple-500 to-pink-500"
    //     />
    //     <StatCard
    //       icon={Layers}
    //       title="Total Categories"
    //       value={TotalCategory}
    //       gradient="bg-gradient-to-r from-blue-500 to-cyan-500"
    //     />
    //     <StatCard
    //       icon={Package}
    //       title="Total Products/Items"
    //       value={TotalItems}
    //       gradient="bg-gradient-to-r from-green-500 to-emerald-500"
    //     />
    //   </div>

    //   {/* Overview Chart */}
    //   <div className="bg-white rounded-2xl shadow-md py-0 px-0 hover:shadow-xl transition-all duration-500">
       
    //     <OverviewChart
    //       TotalShop={TotalShop}
    //       TotalCategory={TotalCategory}
    //       TotalItems={TotalItems}
    //     />
    //   </div>
    // </div>
    <div className="dashboard_page_container p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
  {/* Welcome Section */}
  <div className="flex items-center justify-between mb-10">
    <h4 className="text-4xl font-extrabold text-gray-800 tracking-tight">
      Hi,{" "}
      <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
        {`${user?.firstname} ${user?.lastname}`}
      </span>{" "}
      👋
    </h4>
  </div>

  {/* Subscription Info */}
  <div className="mb-12">
    <SubscriptionCard subscription={plan?.subscription} />
  </div>

  {/* Stats Section */}
  <h5 className="text-xl font-bold text-gray-700 mb-6 tracking-wide">
    Quick Status
  </h5>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
    <StatCard
      icon={Store}
      title="Total Store"
      value={TotalShop}
      gradient="bg-gradient-to-r from-purple-500 to-pink-500"
      animation="animate-fadeInUp"
    />
    <StatCard
      icon={Layers}
      title="Total Categories"
      value={TotalCategory}
      gradient="bg-gradient-to-r from-blue-500 to-cyan-500"
      animation="animate-fadeInUp delay-150"
    />
    <StatCard
      icon={Package}
      title="Total Products/Items"
      value={TotalItems}
      gradient="bg-gradient-to-r from-green-500 to-emerald-500"
      animation="animate-fadeInUp delay-300"
    />
  </div>

  {/* Overview Chart */}
  <div className="bg-white rounded-3xl shadow-lg p-6 transform transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl">
    <OverviewChart
      TotalShop={TotalShop}
      TotalCategory={TotalCategory}
      TotalItems={TotalItems}
    />
  </div>
</div>

  );
};

export default Dashboard;


import UserModel from "../models/UserAuth.model.js";
import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";

import OrdersModel from "../models/Orders.model.js";
import EnquiryModel from "../models/Enquiry.model.js";
import Template_Model from "../models/Template.model.js";
import SubscriptionModel from "../models/Subscription.model.js";
import { ItemModel } from "../models/Item.model.js";
// Get Super Admin Dashboard Stats
// export const getDashboardStats = async (req, res) => {
//   try {
//     // Total Users
//     const totalUsers = await UserModel.countDocuments();
//     // Monthly Pack Users
//     const monthlyPackUsers = await SubscriptionModel.countDocuments({
//       duration: "1M",
//       status: "active",
//     });

//     // Yearly Pack Users
//     const yearlyPackUsers = await SubscriptionModel.countDocuments({
//       duration: "1Y",
//       status: "active",
//     });

//     // Total Shops
//     const totalShops = await ShopModel.countDocuments();

//     // Active Subscriptions
//     const activeSubscriptions = await SubscriptionModel.countDocuments({
//       status: "active",
//     });

//     //onlinePayments

//     const OnlineSubscriptions = await SubscriptionModel.countDocuments({
//       paymentMethod: "razorpay",
//     });

//     //offlinePayments

//     const OfflineSubscriptions = await SubscriptionModel.countDocuments({
//       paymentMethod: "offline",
//     });

//     // Total Revenue (from subscription payments)
//     const totalRevenueAgg = await SubscriptionModel.aggregate([
//       { $match: { status: "active" } },
//       { $group: { _id: null, total: { $sum: "$amount" } } },
//     ]);
//     const totalRevenue =
//       totalRevenueAgg.length > 0 ? totalRevenueAgg[0].total : 0;

//     // Overview Chart Data
//     const overview = {
//       users: totalUsers,
//       monthlyPack: monthlyPackUsers,
//       yearlyPack: yearlyPackUsers,
//       shops: totalShops,
//     };

//     // Subscription Distribution (for pie chart)
//     const subscriptionDistribution = {
//       monthly: monthlyPackUsers,
//       yearly: yearlyPackUsers,
//       others: totalUsers - (monthlyPackUsers + yearlyPackUsers),
//     };

//     res.json({
//       success: true,
//       stats: {
//         totalUsers,
//         monthlyPackUsers,
//         yearlyPackUsers,
//         totalShops,
//         activeSubscriptions,
//         totalRevenue,
//       },
//       overview,
//       subscriptionDistribution,
//     });
//   } catch (error) {
//     console.error("Dashboard Stats Error:", error);
//     res.status(500).json({ success: false, message: "Server Error" });
//   }
// };
// export const getDashboardStats = async (req, res) => {
//   try {
//     // Total Users
//     const totalUsers = await UserModel.countDocuments();

//     // Total Shops
//     const totalShops = await ShopModel.countDocuments();

//     // 📊 Aggregate subscriptions by duration + paymentMethod
//     const subscriptionAgg = await SubscriptionModel.aggregate([
//       {
//         $match: {
//           status: "active",
//         },
//       },
//       {
//         $group: {
//           _id: {
//             duration: "$duration",
//             paymentMethod: "$paymentMethod",
//           },
//           count: { $sum: 1 },
//           totalAmount: { $sum: "$amount" },
//         },
//       },
//     ]);

//     // Helper object
//     const statsByKey = {};
//     subscriptionAgg.forEach((row) => {
//       const key = `${row._id.duration || "NA"}_${row._id.paymentMethod || "NA"}`;
//       statsByKey[key] = {
//         count: row.count,
//         totalAmount: row.totalAmount,
//       };
//     });

//     // Extract stats safely
//     const monthlyOnline = statsByKey["1M_razorpay"] || { count: 0, totalAmount: 0 };
//     const monthlyOffline = statsByKey["1M_offline"] || { count: 0, totalAmount: 0 };
//     const yearlyOnline = statsByKey["1Y_razorpay"] || { count: 0, totalAmount: 0 };
//     const yearlyOffline = statsByKey["1Y_offline"] || { count: 0, totalAmount: 0 };

//     // Totals
//     const monthlyPackUsers = monthlyOnline.count + monthlyOffline.count;
//     const yearlyPackUsers = yearlyOnline.count + yearlyOffline.count;

//     const onlineRevenue = monthlyOnline.totalAmount + yearlyOnline.totalAmount;
//     const offlineRevenue = monthlyOffline.totalAmount + yearlyOffline.totalAmount;

//     const activeSubscriptions =
//       monthlyPackUsers + yearlyPackUsers;

//     const totalRevenue = onlineRevenue + offlineRevenue;

//     // Overview Chart Data
//     const overview = {
//       users: totalUsers,
//       monthlyPack: monthlyPackUsers,
//       yearlyPack: yearlyPackUsers,
//       shops: totalShops,
//     };

//     // Subscription Distribution (for pie chart)
//     const subscriptionDistribution = {
//       monthly: monthlyPackUsers,
//       yearly: yearlyPackUsers,
//       others: totalUsers - (monthlyPackUsers + yearlyPackUsers),
//     };

//     res.json({
//       success: true,
//       stats: {
//         totalUsers,
//         totalShops,
//         activeSubscriptions,
//         totalRevenue,

//         // 🔹 Online vs Offline
//         onlineRevenue,
//         offlineRevenue,

//         // 🔹 Monthly vs Yearly Users (with breakdown)
//         monthlyOnlineUsers: monthlyOnline.count,
//         monthlyOfflineUsers: monthlyOffline.count,
//         yearlyOnlineUsers: yearlyOnline.count,
//         yearlyOfflineUsers: yearlyOffline.count,

//         // 🔹 Monthly vs Yearly Revenue (with breakdown)
//         monthlyOnlineRevenue: monthlyOnline.totalAmount,
//         monthlyOfflineRevenue: monthlyOffline.totalAmount,
//         yearlyOnlineRevenue: yearlyOnline.totalAmount,
//         yearlyOfflineRevenue: yearlyOffline.totalAmount,
//       },
//       overview,
//       subscriptionDistribution,
//     });
//   } catch (error) {
//     console.error("Dashboard Stats Error:", error);
//     res.status(500).json({ success: false, message: "Server Error" });
//   }
// };
export const getDashboardStats = async (req, res) => {
  try {
    // --- USERS & SHOPS ---
    const totalUsers = await UserModel.countDocuments();
    const totalShops = await ShopModel.countDocuments();

    // --- SUBSCRIPTIONS SPLIT BY METHOD & DURATION ---
    const subsAgg = await SubscriptionModel.aggregate([
      {
        $match: { status: "active" }, // only active
      },
      {
        $group: {
          _id: { duration: "$duration", paymentMethod: "$paymentMethod" },
          count: { $sum: 1 },
          revenue: { $sum: "$amount" },
        },
      },
    ]);

    // Initialize
    let monthlyOnline = { count: 0, revenue: 0 };
    let monthlyOffline = { count: 0, revenue: 0 };
    let yearlyOnline = { count: 0, revenue: 0 };
    let yearlyOffline = { count: 0, revenue: 0 };

    subsAgg.forEach((s) => {
      const { duration, paymentMethod } = s._id;

      if (duration === "1M" && paymentMethod === "online") {
        monthlyOnline = { count: s.count, revenue: s.revenue };
      }
      if (duration === "1M" && paymentMethod === "offline") {
        monthlyOffline = { count: s.count, revenue: s.revenue };
      }
      if (duration === "1Y" && paymentMethod === "online") {
        yearlyOnline = { count: s.count, revenue: s.revenue };
      }
      if (duration === "1Y" && paymentMethod === "offline") {
        yearlyOffline = { count: s.count, revenue: s.revenue };
      }
    });

    // Totals
    const activeSubscriptions =
      monthlyOnline.count +
      monthlyOffline.count +
      yearlyOnline.count +
      yearlyOffline.count;

    const totalRevenue =
      monthlyOnline.revenue +
      monthlyOffline.revenue +
      yearlyOnline.revenue +
      yearlyOffline.revenue;

    const onlineRevenue = monthlyOnline.revenue + yearlyOnline.revenue;
    const offlineRevenue = monthlyOffline.revenue + yearlyOffline.revenue;

    const onlineUsers = monthlyOnline.count + yearlyOnline.count;
    const offlineUsers = monthlyOffline.count + yearlyOffline.count;

    // --- RESPONSE (UI friendly) ---
    res.json({
      success: true,
      stats: {
        users: { total: totalUsers },
        shops: { total: totalShops },
        subscriptions: {
          active: activeSubscriptions,
          monthly: {
            online: monthlyOnline,
            offline: monthlyOffline,
          },
          yearly: {
            online: yearlyOnline,
            offline: yearlyOffline,
          },
        },
        revenue: {
          total: totalRevenue,
          online: onlineRevenue,
          offline: offlineRevenue,
          monthly: {
            online: monthlyOnline.revenue,
            offline: monthlyOffline.revenue,
          },
          yearly: {
            online: yearlyOnline.revenue,
            offline: yearlyOffline.revenue,
          },
        },
        distribution: {
          onlineUsers,
          offlineUsers,
          monthly: monthlyOnline.count + monthlyOffline.count,
          yearly: yearlyOnline.count + yearlyOffline.count,
        },
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};


export const GetSpecificUserFullDetails = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await UserModel.findOne({ username }).lean();

    if (!user) return res.status(404).json({ message: "User not found" });

    const shops = await ShopModel.find({ userId: user._id });
    const categories = await CategoryModel.find({ userId: user._id });
    const items = await ItemModel.find({ userId: user._id });
    const orders = await OrdersModel.find({ userId: user._id });
    const enquiries = await EnquiryModel.find({ userId: user._id });
    const templates = await Template_Model.find({ userId: user._id });
    const plans = await SubscriptionModel.find({ username: user.username });

    const PLAN_CATEGORY_LIMITS = {
      "Welcome Plan": 5,
      "Starter Plan": 10,
      "Business Plan": 15,
      "Premium Plan": 25,
       "Free Plan": 25,
           "Free Demo":10
    };
const PLAN_ITEM_LIMITS = {
  "Welcome Plan": 30,
  "Starter Plan": 75,
  "Business Plan": 150,
  "Premium Plan": 300,
   "Free Plan": 300,
       "Free Demo":75

};
    const planName = plans[0]?.planName || "none";
    const planLimit = PLAN_CATEGORY_LIMITS[planName] || 0;
    const productLimit=PLAN_ITEM_LIMITS[planName] || 0;
    const usageCategoryCount = categories.length;
    const usageItemsCount = items.length;
    res.json({
      user,
      shops,
      categories: {
        data: categories,
        usage: usageCategoryCount,
        limit: planLimit,
        planName,
      },
      items: {
        data: items,
        usage: usageItemsCount,
        limit: productLimit,
        planName,
      },
      orders,
      enquiries,
      templates,
      plans,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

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
//     // --- USERS & SHOPS ---
//     const totalUsers = await UserModel.countDocuments();
//     const totalShops = await ShopModel.countDocuments();

//     // --- SUBSCRIPTIONS SPLIT BY METHOD & DURATION ---
//     const subsAgg = await SubscriptionModel.aggregate([
//       {
//         $match: { status: "active" }, // only active
//       },
//       {
//         $group: {
//           _id: { duration: "$duration", paymentMethod: "$paymentMethod" },
//           count: { $sum: 1 },
//           revenue: { $sum: "$amount" },
//         },
//       },
//     ]);

//     // Initialize
//     let monthlyOnline = { count: 0, revenue: 0 };
//     let monthlyOffline = { count: 0, revenue: 0 };
//     let yearlyOnline = { count: 0, revenue: 0 };
//     let yearlyOffline = { count: 0, revenue: 0 };

//     subsAgg.forEach((s) => {
//       const { duration, paymentMethod } = s._id;

//       if (duration === "1M" && paymentMethod === "online") {
//         monthlyOnline = { count: s.count, revenue: s.revenue };
//       }
//       if (duration === "1M" && paymentMethod === "offline") {
//         monthlyOffline = { count: s.count, revenue: s.revenue };
//       }
//       if (duration === "1Y" && paymentMethod === "online") {
//         yearlyOnline = { count: s.count, revenue: s.revenue };
//       }
//       if (duration === "1Y" && paymentMethod === "offline") {
//         yearlyOffline = { count: s.count, revenue: s.revenue };
//       }
//     });

//     // Totals
//     const activeSubscriptions =
//       monthlyOnline.count +
//       monthlyOffline.count +
//       yearlyOnline.count +
//       yearlyOffline.count;

//     const totalRevenue =
//       monthlyOnline.revenue +
//       monthlyOffline.revenue +
//       yearlyOnline.revenue +
//       yearlyOffline.revenue;

//     const onlineRevenue = monthlyOnline.revenue + yearlyOnline.revenue;
//     const offlineRevenue = monthlyOffline.revenue + yearlyOffline.revenue;

//     const onlineUsers = monthlyOnline.count + yearlyOnline.count;
//     const offlineUsers = monthlyOffline.count + yearlyOffline.count;

//     // --- RESPONSE (UI friendly) ---
//     res.json({
//       success: true,
//       stats: {
//         users: { total: totalUsers },
//         shops: { total: totalShops },
//         subscriptions: {
//           active: activeSubscriptions,
//           monthly: {
//             online: monthlyOnline,
//             offline: monthlyOffline,
//           },
//           yearly: {
//             online: yearlyOnline,
//             offline: yearlyOffline,
//           },
//         },
//         revenue: {
//           total: totalRevenue,
//           online: onlineRevenue,
//           offline: offlineRevenue,
//           monthly: {
//             online: monthlyOnline.revenue,
//             offline: monthlyOffline.revenue,
//           },
//           yearly: {
//             online: yearlyOnline.revenue,
//             offline: yearlyOffline.revenue,
//           },
//         },
//         distribution: {
//           onlineUsers,
//           offlineUsers,
//           monthly: monthlyOnline.count + monthlyOffline.count,
//           yearly: yearlyOnline.count + yearlyOffline.count,
//         },
//       },
//     });
//   } catch (error) {
//     console.error("Dashboard Stats Error:", error);
//     res.status(500).json({ success: false, message: "Server Error" });
//   }
// };

export const getDashboardStats = async (req, res) => {
  try {
    // =====================================
    // USERS & SHOPS
    // =====================================

    const [totalUsers, totalShops] = await Promise.all([
      UserModel.countDocuments(),
      ShopModel.countDocuments(),
    ]);

    // =====================================
    // ACTIVE SUBSCRIPTION AGGREGATION
    // =====================================

    const subsAgg = await SubscriptionModel.aggregate([
      {
        $match: {
          status: "active",
        },
      },
      {
        $group: {
          _id: {
            duration: "$duration",
            paymentMethod: "$paymentMethod",
            planName: "$planName",
          },
          count: { $sum: 1 },
          revenue: { $sum: { $ifNull: ["$amount", 0] } },
        },
      },
    ]);

    // =====================================
    // INITIALIZE SUBSCRIPTION TOTALS
    // =====================================

    let monthlyOnline = { count: 0, revenue: 0 };
    let monthlyOffline = { count: 0, revenue: 0 };

    let yearlyOnline = { count: 0, revenue: 0 };
    let yearlyOffline = { count: 0, revenue: 0 };

    let freeDemo = { count: 0, revenue: 0 };

    // =====================================
    // PROCESS AGGREGATION
    // =====================================

    subsAgg.forEach((s) => {
      const { duration, paymentMethod, planName } = s._id;

      // Free Demo subscriptions
      if (
        paymentMethod === "free-demo" ||
        planName?.toLowerCase() === "free demo"
      ) {
        freeDemo.count += s.count;
        freeDemo.revenue += s.revenue;
        return;
      }

      // Monthly subscriptions
      if (duration === "1M" && paymentMethod === "online") {
        monthlyOnline.count += s.count;
        monthlyOnline.revenue += s.revenue;
      }

      if (duration === "1M" && paymentMethod === "offline") {
        monthlyOffline.count += s.count;
        monthlyOffline.revenue += s.revenue;
      }

      // Yearly subscriptions
      if (duration === "1Y" && paymentMethod === "online") {
        yearlyOnline.count += s.count;
        yearlyOnline.revenue += s.revenue;
      }

      if (duration === "1Y" && paymentMethod === "offline") {
        yearlyOffline.count += s.count;
        yearlyOffline.revenue += s.revenue;
      }
    });

    // =====================================
    // PAID SUBSCRIPTION TOTALS
    // =====================================

    const activePaidSubscriptions =
      monthlyOnline.count +
      monthlyOffline.count +
      yearlyOnline.count +
      yearlyOffline.count;

    const activeDemoSubscriptions = freeDemo.count;

    // Includes both paid subscriptions and free demos
    const activeSubscriptions =
      activePaidSubscriptions + activeDemoSubscriptions;

    // Revenue is calculated only from paid subscriptions
    const totalRevenue =
      monthlyOnline.revenue +
      monthlyOffline.revenue +
      yearlyOnline.revenue +
      yearlyOffline.revenue;

    const onlineRevenue = monthlyOnline.revenue + yearlyOnline.revenue;

    const offlineRevenue = monthlyOffline.revenue + yearlyOffline.revenue;

    const onlineUsers = monthlyOnline.count + yearlyOnline.count;

    const offlineUsers = monthlyOffline.count + yearlyOffline.count;

    const monthlyUsers = monthlyOnline.count + monthlyOffline.count;

    const yearlyUsers = yearlyOnline.count + yearlyOffline.count;

    // =====================================
    // RESPONSE
    // =====================================

    return res.status(200).json({
      success: true,

      stats: {
        users: {
          total: totalUsers,
        },

        shops: {
          total: totalShops,
        },

        subscriptions: {
          active: activeSubscriptions,

          paid: activePaidSubscriptions,

          demo: activeDemoSubscriptions,

          monthly: {
            online: monthlyOnline,
            offline: monthlyOffline,
          },

          yearly: {
            online: yearlyOnline,
            offline: yearlyOffline,
          },

          freeDemo: freeDemo,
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

          freeDemo: freeDemo.revenue,
        },

        distribution: {
          onlineUsers,
          offlineUsers,

          monthly: monthlyUsers,
          yearly: yearlyUsers,

          freeDemo: activeDemoSubscriptions,
        },
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics",
    });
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
      "Free Demo": 10,
    };
    const PLAN_ITEM_LIMITS = {
      "Welcome Plan": 30,
      "Starter Plan": 75,
      "Business Plan": 150,
      "Premium Plan": 300,
      "Free Plan": 300,
      "Free Demo": 75,
    };
    const planName = plans[0]?.planName || "none";
    const planLimit = PLAN_CATEGORY_LIMITS[planName] || 0;
    const productLimit = PLAN_ITEM_LIMITS[planName] || 0;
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

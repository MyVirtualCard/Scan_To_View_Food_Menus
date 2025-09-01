import UserModel from "../models/UserAuth.model.js";
import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";
import OrdersModel from "../models/Orders.model.js";
import EnquiryModel from "../models/Enquiry.model.js";
import Template_Model from "../models/Template.model.js";
import SubscriptionModel from "../models/Subscription.model.js";


// Get Super Admin Dashboard Stats
export const getDashboardStats = async (req, res) => {
  try {
    // Total Users
    const totalUsers = await UserModel.countDocuments();
    // Monthly Pack Users
    const monthlyPackUsers = await SubscriptionModel.countDocuments({
      duration: "1M",
      status: "active",
    });

    // Yearly Pack Users
    const yearlyPackUsers = await SubscriptionModel.countDocuments({
      duration: "1Y",
      status: "active",
    });

    // Total Shops
    const totalShops = await ShopModel.countDocuments();

    // Active Subscriptions
    const activeSubscriptions = await SubscriptionModel.countDocuments({
      status: "active",
    });

    // Total Revenue (from subscription payments)
    const totalRevenueAgg = await SubscriptionModel.aggregate([
      { $match: { status: "active" } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);
    const totalRevenue =
      totalRevenueAgg.length > 0 ? totalRevenueAgg[0].total : 0;

    // Overview Chart Data
    const overview = {
      users: totalUsers,
      monthlyPack: monthlyPackUsers,
      yearlyPack: yearlyPackUsers,
      shops: totalShops,
    };

    // Subscription Distribution (for pie chart)
    const subscriptionDistribution = {
      monthly: monthlyPackUsers,
      yearly: yearlyPackUsers,
      others: totalUsers - (monthlyPackUsers + yearlyPackUsers),
    };

    res.json({
      success: true,
      stats: {
        totalUsers,
        monthlyPackUsers,
        yearlyPackUsers,
        totalShops,
        activeSubscriptions,
        totalRevenue,
      },
      overview,
      subscriptionDistribution,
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
    };

    const planName = plans[0]?.planName || "none";
    const planLimit = PLAN_CATEGORY_LIMITS[planName] || 0;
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
        limit: planLimit,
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

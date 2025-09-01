import UserModel from "../models/UserAuth.model.js";
import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";
import OrdersModel from "../models/Orders.model.js";
import EnquiryModel from "../models/Enquiry.model.js";
import Template_Model from "../models/Template.model.js";
import SubscriptionModel from "../models/Subscription.model.js";
export const GetSpecificUserFullDetails = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await UserModel.findOne({ username }).lean();

    if (!user) return res.status(404).json({ message: "User not found" });

    const shops = await ShopModel.findOne({ userId: user._id });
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

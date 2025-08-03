import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";

// export const GetShopDataByShopUsername = async (req, res) => {
//   const { shopUsername } = req.params;

//   try {
//     // Step 1: Find Shop
//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // Step 2: Find Categories for that shop
//     const categories = await CategoryModel.find({ shopId: shop._id });

//     // Step 3: Get all items in the categories
//     const categoryNames = categories.map((cat) => cat.categoryName);

//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     });

//     // Step 4: Group items under their categories
//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter(
//         (item) => item.categoryName.toString() === cat.categoryName.toString()
//       ),
//     }));

//     // ✅ Final response
//     res.status(200).json({
//       success: true,
//       shop,
//       categories: categorizedItems,
//       allItems, // 🔥 added flat item list
//     });
//   } catch (err) {
//     console.error("Menu fetch error:", err);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };

export const GetShopDataByShopUsername = async (req, res) => {
  let shopUsername = req.shopUsername || req.params.shopUsername;

  // If no username, check custom domain
  if (!shopUsername) {
    const rawHost = req.headers.host; // e.g. localhost:5174
    const normalizedHost = `http://${rawHost.split(":")[0]}`; // e.g. http://localhost
    try {
      const domainEntry = await CustomDomainModel.findOne({
        customDomain: normalizedHost,
      });
      if (domainEntry) {
        shopUsername = domainEntry.shopUsername;
      }
    } catch (err) {
      console.error("Domain lookup error:", err);
    }
  }

  if (!shopUsername) {
    return res
      .status(400)
      .json({ success: false, message: "Shop username is missing" });
  }

  try {
    // Step 1: Find Shop
    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });
    }

    // Step 2: Find Categories
    const categories = await CategoryModel.find({ shopId: shop._id });

    // Step 3: Get Items
    const categoryNames = categories.map((cat) => cat.categoryName);
    const allItems = await ItemModel.find({
      categoryName: { $in: categoryNames },
      shopUsername: shop.shopUsername,
    });

    // Step 4: Group by Category
    const categorizedItems = categories.map((cat) => ({
      ...cat.toObject(),
      items: allItems.filter((item) => item.categoryName === cat.categoryName),
    }));

    // ✅ Final Response
    res.status(200).json({
      success: true,
      shop,
      categories: categorizedItems,
      allItems,
    });
  } catch (err) {
    console.error("Menu fetch error:", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export const GetMenuDataByDomain = async (req, res) => {
  const host = req.headers.host?.split(":")[0]; // removes port in dev

  try {
    // Step 1: Find custom domain mapping
    const domainData = await CustomDomainModel.findOne({
      customDomain: host,
      status: "active",
    });

    if (!domainData) {
      return res
        .status(404)
        .json({ success: false, message: "Custom domain not found" });
    }

    // Step 2: Find shop by domain mapping
    const shop = await ShopModel.findById(domainData.storeId);
    if (!shop) {
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });
    }

    // ✅ Same as your old function from here:
    const categories = await CategoryModel.find({ shopId: shop._id });
    const categoryNames = categories.map((cat) => cat.categoryName);

    const allItems = await ItemModel.find({
      categoryName: { $in: categoryNames },
      shopUsername: shop.shopUsername,
    });

    const categorizedItems = categories.map((cat) => ({
      ...cat.toObject(),
      items: allItems.filter(
        (item) => item.categoryName.toString() === cat.categoryName.toString()
      ),
    }));

    res.status(200).json({
      success: true,
      shop,
      categories: categorizedItems,
      allItems,
    });
  } catch (err) {
    console.error("Menu fetch error by domain:", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

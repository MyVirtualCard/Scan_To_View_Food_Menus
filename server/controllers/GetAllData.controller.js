import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";

// GET /api/menu/:shopUsername
// export const GetMenuDataByShopUsername = async (req, res) => {
//   const { shopUsername } = req.params;

//   try {
//     // Step 1: Find Shop
//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // Step 2: Find Categories for that shop
//     const categories = await CategoryModel.find({ shopId: shop._id });

//     // Step 3: Find Items for each category
//     const categoryIds = categories.map((cat) => cat.categoryName);

//     const items = await ItemModel.find({ categoryName: { $in: categoryIds } });
//     console.log(items)

//     // Optional: Group items under categories
//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: items.filter((item) => item.categoryName.toString() === cat.categoryName.toString()),
//     }));

//     // Final response
//     res.status(200).json({
//       success: true,
//       shop,
//       categories: categorizedItems,
//     });
//   } catch (err) {
//     console.error("Menu fetch error:", err);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };
export const GetMenuDataByShopUsername = async (req, res) => {
  const { shopUsername } = req.params;

  try {
    // Step 1: Find Shop
    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    // Step 2: Find Categories for that shop
    const categories = await CategoryModel.find({ shopId: shop._id });

    // Step 3: Get all items in the categories
    const categoryNames = categories.map((cat) => cat.categoryName);

    const allItems = await ItemModel.find({
      categoryName: { $in: categoryNames },
      shopUsername: shop.shopUsername,
    });

    // Step 4: Group items under their categories
    const categorizedItems = categories.map((cat) => ({
      ...cat.toObject(),
      items: allItems.filter(
        (item) => item.categoryName.toString() === cat.categoryName.toString()
      ),
    }));

    // ✅ Final response
    res.status(200).json({
      success: true,
      shop,
      categories: categorizedItems,
      allItems, // 🔥 added flat item list
    });
  } catch (err) {
    console.error("Menu fetch error:", err);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

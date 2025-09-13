

import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import { ItemModel } from "../models/Item.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";





// export const GetShopData = async (req, res) => {
//   try {
//     let { shopUsername, hostname } = req.params;
//     const host = req.headers.host?.toLowerCase().split(":")[0].replace(/^www\./, "");

//     // ----------------------
//     // 1️⃣ Custom domain route
//     // ----------------------
//     if (hostname) {
//       const customDomainDoc = await CustomDomainModel.findOne({
//         customDomain: hostname,
//         status: "active",
//       }).lean();

//       if (!customDomainDoc) {
//         return res.status(404).json({
//           success: false,
//           message: "No active custom domain found",
//         });
//       }

//       shopUsername = customDomainDoc.shopUsername;
//     }

//     // ----------------------
//     // 2️⃣ Subdomain detection (default domain)
//     // ----------------------
//     if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//       const subdomain = host.replace(".onlineshop4u.in", "");
//       if (subdomain) shopUsername = subdomain;
//     }

//     // ----------------------
//     // 3️⃣ No shop detected
//     // ----------------------
//     if (!shopUsername) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // ----------------------
//     // 4️⃣ Fetch shop
//     // ----------------------
//     const shop = await ShopModel.findOne({ shopUsername }).lean();
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // ----------------------
//     // 5️⃣ Fetch categories (parent & sub)
//     // ----------------------
//     const parentCategories = await CategoryModel.find({
//       shopId: shop._id,
//       parentCategory: null, // only top-level
//     }).lean();

//     const subCategories = await CategoryModel.find({
//       shopId: shop._id,
//       parentCategory: { $ne: null },
//     }).lean();

//     // ----------------------
//     // 6️⃣ Fetch all items (new schema uses shopId, parentCategory, subCategory)
//     // ----------------------
//     const allItems = await ItemModel.find({ shopId: shop._id }).lean();

//     // ----------------------
//     // 7️⃣ Group items under parent → sub → items
//     // ----------------------
//     const categorizedData = parentCategories.map((parent) => {
//       const children = subCategories.filter(
//         (sub) => String(sub.parentCategory) === String(parent._id)
//       );

//       return {
//         ...parent,
//         subCategories: children.map((sub) => ({
//           ...sub,
//           items: allItems.filter(
//             (item) => String(item.subCategory) === String(sub._id)
//           ),
//         })),
//         items: allItems.filter(
//           (item) =>
//             String(item.parentCategory) === String(parent._id) &&
//             !item.subCategory // items directly under parent
//         ),
//       };
//     });

//     // ----------------------
//     // 8️⃣ Send unified response
//     // ----------------------
//     res.status(200).json({
//       success: true,
//       shop,
//       categories: categorizedData,
//       allItems,
//     });
//   } catch (err) {
//     console.error("❌ Error fetching shop data:", err);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };


export const GetShopData = async (req, res) => {
  try {
    let { shopUsername, hostname } = req.params;
    const host = req.headers.host?.toLowerCase().split(":")[0].replace(/^www\./, "");

    // ----------------------
    // 1️⃣ Custom domain route
    // ----------------------
    if (hostname) {
      const customDomainDoc = await CustomDomainModel.findOne({
        customDomain: hostname,
        status: "active",
      }).lean();

      if (!customDomainDoc) {
        return res.status(404).json({
          success: false,
          message: "No active custom domain found",
        });
      }

      shopUsername = customDomainDoc.shopUsername;
    }

    // ----------------------
    // 2️⃣ Subdomain detection (default domain)
    // ----------------------
    if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
      const subdomain = host.replace(".onlineshop4u.in", "");
      if (subdomain) shopUsername = subdomain;
    }

    // ----------------------
    // 3️⃣ No shop detected
    // ----------------------
    if (!shopUsername) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    // ----------------------
    // 4️⃣ Fetch shop
    // ----------------------
    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    // ----------------------
    // 5️⃣ Fetch categories (parent & sub)
    // ----------------------
    const parentCategories = await CategoryModel.find({
      shopId: shop._id,
      parentCategory: null,
    }).lean();

    const subCategories = await CategoryModel.find({
      shopId: shop._id,
      parentCategory: { $ne: null },
    }).lean();

    // Map for quick lookup
    const categoryMap = {};
    [...parentCategories, ...subCategories].forEach((cat) => {
      categoryMap[String(cat._id)] = cat.categoryName;
    });

    // ----------------------
    // 6️⃣ Fetch all items
    // ----------------------
    let allItems = await ItemModel.find({ shopId: shop._id }).lean();

    // Add category names to each item
    allItems = allItems.map((item) => ({
      ...item,
      parentCategoryName: item.parentCategory
        ? categoryMap[String(item.parentCategory)] || null
        : null,
      subCategoryName: item.subCategory
        ? categoryMap[String(item.subCategory)] || null
        : null,
    }));

    // ----------------------
    // 7️⃣ Group items under parent → sub → items
    // ----------------------
    const categorizedData = parentCategories.map((parent) => {
      const children = subCategories.filter(
        (sub) => String(sub.parentCategory) === String(parent._id)
      );

      return {
        ...parent,
        subCategories: children.map((sub) => ({
          ...sub,
          items: allItems.filter(
            (item) => String(item.subCategory) === String(sub._id)
          ),
        })),
        items: allItems.filter(
          (item) =>
            String(item.parentCategory) === String(parent._id) &&
            !item.subCategory
        ),
      };
    });

    // ----------------------
    // 8️⃣ Send unified response
    // ----------------------
    res.status(200).json({
      success: true,
      shop,
      categories: categorizedData,
      allItems, // each item already enriched with parentCategoryName & subCategoryName
    });
  } catch (err) {
    console.error("❌ Error fetching shop data:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

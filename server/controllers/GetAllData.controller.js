

// import ShopModel from "../models/Shop.model.js";
// import CategoryModel from "../models/Category.model.js";
// import { ItemModel } from "../models/Item.model.js";
// import CustomDomainModel from "../models/CustomDomain.model.js";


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
//       parentCategory: null,
//     }).lean();

//     const subCategories = await CategoryModel.find({
//       shopId: shop._id,
//       parentCategory: { $ne: null },
//     }).lean();

//     // Map for quick lookup
//     const categoryMap = {};
//     [...parentCategories, ...subCategories].forEach((cat) => {
//       categoryMap[String(cat._id)] = cat.categoryName;
//     });

//     // ----------------------
//     // 6️⃣ Fetch all items
//     // ----------------------
//     let allItems = await ItemModel.find({ shopId: shop._id }).lean();

//     // Add category names to each item
//     allItems = allItems.map((item) => ({
//       ...item,
//       parentCategoryName: item.parentCategory
//         ? categoryMap[String(item.parentCategory)] || null
//         : null,
//       subCategoryName: item.subCategory
//         ? categoryMap[String(item.subCategory)] || null
//         : null,
//     }));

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
//             !item.subCategory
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
//       allItems, // each item already enriched with parentCategoryName & subCategoryName
//     });
//   } catch (err) {
//     console.error("❌ Error fetching shop data:", err);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };
// controllers/ShopController.js
import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import { ItemModel } from "../models/Item.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";

// Helper: normalize host/subdomain/custom domain
const getShopUsername = async (req) => {
  let { shopUsername, hostname } = req.params;
  const host = req.headers.host?.toLowerCase().split(":")[0].replace(/^www\./, "");

  // Custom domain
  if (hostname) {
    const customDomain = await CustomDomainModel.findOne({
      customDomain: hostname,
      status: "active",
    }).lean();
    if (customDomain) return customDomain.shopUsername;
  }

  // Subdomain
  if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
    const subdomain = host.replace(".onlineshop4u.in", "");
    if (subdomain) return subdomain;
  }

  return shopUsername;
};

// 1️⃣ Get full shop data
export const GetShopData = async (req, res) => {
  try {
    const shopUsername = await getShopUsername(req);
    if (!shopUsername) return res.status(404).json({ success: false, message: "Shop not found" });

    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) return res.status(404).json({ success: false, message: "Shop not found" });

    const parentCategories = await CategoryModel.find({ shopId: shop._id, parentCategory: null }).lean();
    const subCategories = await CategoryModel.find({ shopId: shop._id, parentCategory: { $ne: null } }).lean();
    const allItems = await ItemModel.find({ shopId: shop._id }).lean();

    // Map categoryId → name
    const categoryMap = {};
    [...parentCategories, ...subCategories].forEach((cat) => {
      categoryMap[String(cat._id)] = cat.categoryName;
    });

    // Enrich items
    const enrichedItems = allItems.map((item) => ({
      ...item,
      parentCategoryName: item.parentCategory ? categoryMap[String(item.parentCategory)] || "Unknown" : null,
      subCategoryName: item.subCategory ? categoryMap[String(item.subCategory)] || "Unknown" : null,
    }));

    // Build hierarchy
    const categorizedData = parentCategories.map((parent) => {
      const children = subCategories.filter(sub => String(sub.parentCategory) === String(parent._id));
      return {
        ...parent,
        subCategories: children.map(sub => {
          const items = enrichedItems.filter(item => String(item.subCategory) === String(sub._id));
          if (!items.length) return null; // Only include subcategories with items
          return { ...sub, items };
        }).filter(Boolean),
        items: enrichedItems.filter(item => String(item.parentCategory) === String(parent._id) && !item.subCategory),
      };
    });

    res.status(200).json({ success: true, shop, categories: categorizedData, allItems: enrichedItems });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 2️⃣ Get products by parent category
export const GetProductsByCategory = async (req, res) => {
  try {
    const { categorySlug, shopUsername: paramUsername } = req.params;
    const shopUsername = await getShopUsername(req);

    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) return res.status(404).json({ success: false, message: "Shop not found" });

    const category = await CategoryModel.findOne({ shopId: shop._id, slug: categorySlug, parentCategory: null }).lean();
    if (!category) return res.status(404).json({ success: false, message: "Category not found" });

    const items = await ItemModel.find({ shopId: shop._id, parentCategory: category._id }).lean();

    res.status(200).json({ success: true, category, items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 3️⃣ Get products by subcategory
// Helper to get shopUsername from custom domain or subdomain

export const GetProductsBySubCategory = async (req, res) => {
  try {
    const { categorySlug, subSlug } = req.params;
    const shopUsername = await getShopUsername(req);
    if (!shopUsername) return res.status(404).json({ success: false, message: "Shop not found" });

    // ✅ Find shop
    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) return res.status(404).json({ success: false, message: "Shop not found" });

    // ✅ Find parent category
    const parentCategory = await CategoryModel.findOne({
      shopId: shop._id,
      slug: categorySlug,
      parentCategory: null,
    }).lean();
    if (!parentCategory) return res.status(404).json({ success: false, message: "Parent category not found" });

    // ✅ Find subcategory under this parent
    const subCategory = await CategoryModel.findOne({
      shopId: shop._id,
      slug: subSlug,
      parentCategory: parentCategory._id,
    }).lean();
    
    if (!subCategory) return res.status(404).json({ success: false, message: "Subcategory not found under this parent" });

    // ✅ Fetch items for this subcategory
    const items = await ItemModel.find({
      shopId: shop._id,
      subCategory: subCategory._id,
    }).lean();

    res.status(200).json({ success: true, subCategory, items });
  } catch (err) {
    console.error("❌ Error fetching subcategory products:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};


// 4️⃣ Get single product
export const GetSingleProduct = async (req, res) => {
  try {
    const { productSlug } = req.params;
    const shopUsername = await getShopUsername(req);

    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) return res.status(404).json({ success: false, message: "Shop not found" });

    const product = await ItemModel.findOne({ shopId: shop._id, slug: productSlug }).lean();
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    res.status(200).json({ success: true, product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};


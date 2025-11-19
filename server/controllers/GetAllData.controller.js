
// controllers/ShopController.js
import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import { ItemModel } from "../models/Item.model.js";
import TopNavbarSettingModel from "../models/Dynamic_Template_Models/TopNavbar.model.js";
import { BannerSettingModel } from "../models/Dynamic_Template_Models/Banner.model.js";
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
// export const GetShopData = async (req, res) => {
//   try {
//     const shopUsername = await getShopUsername(req);
//     if (!shopUsername) return res.status(404).json({ success: false, message: "Shop not found" });

//     const shop = await ShopModel.findOne({ shopUsername }).lean();
//     if (!shop) return res.status(404).json({ success: false, message: "Shop not found" });

//     const parentCategories = await CategoryModel.find({ shopId: shop._id, parentCategory: null }).lean();
//     const subCategories = await CategoryModel.find({ shopId: shop._id, parentCategory: { $ne: null } }).lean();
//     const allItems = await ItemModel.find({ shopId: shop._id }).lean();

//     // Map categoryId → name
//     const categoryMap = {};
//     [...parentCategories, ...subCategories].forEach((cat) => {
//       categoryMap[String(cat._id)] = cat.categoryName;
//     });

//     // Enrich items
//     const enrichedItems = allItems.map((item) => ({
//       ...item,
//       parentCategoryName: item.parentCategory ? categoryMap[String(item.parentCategory)] || "Unknown" : null,
//       subCategoryName: item.subCategory ? categoryMap[String(item.subCategory)] || "Unknown" : null,
//     }));

//     // Build hierarchy
//     const categorizedData = parentCategories.map((parent) => {
//       const children = subCategories.filter(sub => String(sub.parentCategory) === String(parent._id));
//       return {
//         ...parent,
//         subCategories: children.map(sub => {
//           const items = enrichedItems.filter(item => String(item.subCategory) === String(sub._id));
//           if (!items.length) return null; // Only include subcategories with items
//           return { ...sub, items };
//         }).filter(Boolean),
//         items: enrichedItems.filter(item => String(item.parentCategory) === String(parent._id) && !item.subCategory),
//       };
//     });

//     res.status(200).json({ success: true, shop, categories: categorizedData, allItems: enrichedItems });
//   } catch (err) {
//     console.error("Error:", err);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };
// 1️⃣ Get full shop data + dynamic settings (Navbar + Banner)
export const GetShopData = async (req, res) => {
  try {
    const shopUsername = await getShopUsername(req);
    if (!shopUsername)
      return res.status(404).json({ success: false, message: "Shop not found" });

    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop)
      return res.status(404).json({ success: false, message: "Shop not found" });

    // 📌 Fetch Top Navbar & Banner Settings
    const topNavbarSetting = await TopNavbarSettingModel.findOne({ shopId: shop._id }).lean();
    const bannerSetting = await BannerSettingModel.findOne({ shopId: shop._id }).lean();

    // 📌 Attach to DynamicStyleArray
    const DynamicStyleArray = {
      topNavbar: topNavbarSetting || null,
      banner: bannerSetting || null,
    };

    // 📌 Fetch categories & items
    const parentCategories = await CategoryModel.find({
      shopId: shop._id,
      parentCategory: null,
    }).lean();

    const subCategories = await CategoryModel.find({
      shopId: shop._id,
      parentCategory: { $ne: null },
    }).lean();

    const allItems = await ItemModel.find({ shopId: shop._id }).lean();

    // Map categoryId → name
    const categoryMap = {};
    [...parentCategories, ...subCategories].forEach((cat) => {
      categoryMap[String(cat._id)] = cat.categoryName;
    });

    // Enrich items
    const enrichedItems = allItems.map((item) => ({
      ...item,
      parentCategoryName: item.parentCategory
        ? categoryMap[String(item.parentCategory)] || "Unknown"
        : null,
      subCategoryName: item.subCategory
        ? categoryMap[String(item.subCategory)] || "Unknown"
        : null,
    }));

    // Build Parent → Child → Items structure
    const categorizedData = parentCategories.map((parent) => {
      const children = subCategories.filter(
        (sub) => String(sub.parentCategory) === String(parent._id)
      );

      return {
        ...parent,
        subCategories: children
          .map((sub) => {
            const items = enrichedItems.filter(
              (item) => String(item.subCategory) === String(sub._id)
            );
            if (!items.length) return null;
            return { ...sub, items };
          })
          .filter(Boolean),
        items: enrichedItems.filter(
          (item) =>
            String(item.parentCategory) === String(parent._id) &&
            !item.subCategory
        ),
      };
    });

    res.status(200).json({
      success: true,
      shop,
      DynamicStyleArray,
      categories: categorizedData,
      allItems: enrichedItems,
    });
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

// 5️⃣ Get related products
export const GetRelatedProducts = async (req, res) => {
  try {
    const { productSlug } = req.params;
    const shopUsername = await getShopUsername(req);

    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) return res.status(404).json({ success: false, message: "Shop not found" });

    const product = await ItemModel.findOne({ shopId: shop._id, slug: productSlug }).lean();
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    let relatedProducts = [];

    if (product.subCategory) {
      relatedProducts = await ItemModel.find({
        shopId: shop._id,
        subCategory: product.subCategory,
        _id: { $ne: product._id },
      })
        .limit(10)
        .lean();
    } else if (product.parentCategory) {
      relatedProducts = await ItemModel.find({
        shopId: shop._id,
        parentCategory: product.parentCategory,
        _id: { $ne: product._id },
      })
        .limit(10)
        .lean();
    }

    res.status(200).json({
      success: true,
      products: relatedProducts,
    });
  } catch (err) {
    console.error("❌ Error fetching related products:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};




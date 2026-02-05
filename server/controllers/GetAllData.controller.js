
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

// 1️⃣ Get full shop data + dynamic settings (Navbar + Banner)
// export const GetShopData = async (req, res) => {
//   try {
//     const shopUsername = await getShopUsername(req);
//     if (!shopUsername)
//       return res.status(404).json({ success: false, message: "Shop not found" });

//     const shop = await ShopModel.findOne({ shopUsername }).lean();
//     if (!shop)
//       return res.status(404).json({ success: false, message: "Shop not found" });

//     // 📌 Fetch Top Navbar & Banner Settings
//     const topNavbarSetting = await TopNavbarSettingModel.findOne({ shopId: shop._id }).lean();
//     const bannerSetting = await BannerSettingModel.findOne({ shopId: shop._id }).lean();

//     // 📌 Attach to DynamicStyleArray
//     const DynamicStyleArray = {
//       topNavbar: topNavbarSetting || null,
//       banner: bannerSetting || null,
//     };

//     // 📌 Fetch categories & items
//     const parentCategories = await CategoryModel.find({
//       shopId: shop._id,
//       parentCategory: null,
//     }).lean();

//     const subCategories = await CategoryModel.find({
//       shopId: shop._id,
//       parentCategory: { $ne: null },
//     }).lean();

//     const allItems = await ItemModel.find({ shopId: shop._id }).lean();

//     // Map categoryId → name
//     const categoryMap = {};
//     [...parentCategories, ...subCategories].forEach((cat) => {
//       categoryMap[String(cat._id)] = cat.categoryName;
//     });

//     // Enrich items
//     const enrichedItems = allItems.map((item) => ({
//       ...item,
//       parentCategoryName: item.parentCategory
//         ? categoryMap[String(item.parentCategory)] || "Unknown"
//         : null,
//       subCategoryName: item.subCategory
//         ? categoryMap[String(item.subCategory)] || "Unknown"
//         : null,
//     }));

//     // Build Parent → Child → Items structure
//     const categorizedData = parentCategories.map((parent) => {
//       const children = subCategories.filter(
//         (sub) => String(sub.parentCategory) === String(parent._id)
//       );

//       return {
//         ...parent,
//         subCategories: children
//           .map((sub) => {
//             const items = enrichedItems.filter(
//               (item) => String(item.subCategory) === String(sub._id)
//             );
//             if (!items.length) return null;
//             return { ...sub, items };
//           })
//           .filter(Boolean),
//         items: enrichedItems.filter(
//           (item) =>
//             String(item.parentCategory) === String(parent._id) &&
//             !item.subCategory
//         ),
//       };
//     });

//     res.status(200).json({
//       success: true,
//       shop,
//       DynamicStyleArray,
//       categories: categorizedData,
//       allItems: enrichedItems,
//     });
//   } catch (err) {
//     console.error("Error:", err);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };

// export const GetShopData = async (req, res) => {
//   try {
//     const shopUsername = await getShopUsername(req);
//     if (!shopUsername) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     const shop = await ShopModel.findOne({ shopUsername }).lean();
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     /* ───────── SETTINGS ───────── */
//     const [topNavbar, banner] = await Promise.all([
//       TopNavbarSettingModel.findOne({ shopId: shop._id }).lean(),
//       BannerSettingModel.findOne({ shopId: shop._id }).lean(),
//     ]);

//     /* ───────── FETCH DATA ───────── */
//     const [categories, items] = await Promise.all([
//       CategoryModel.find(
//         { shopId: shop._id, status: "active" }, // ⚠️ DO NOT filter showCategory here
//         {
//           categoryName: 1,
//           slug: 1,
//           parentCategory: 1,
//           ImageType: 1,
//           image: 1,
//           ImageAddress: 1,
//           IconLink: 1,
//           sortOrder: 1,
//           showCategory: 1,
//       BannerImageType:1,
//       BannerImageAddress: 1,
//       description: 1,
//           banner: 1,
//       slug: 1,
//       sortOrder: 1,
//       status: 1,
//       metaTitle: 1,
//       metaDescription: 1,
//       metaKeywords: 1,
//       parentCategory: 1,
//         }
//       ).lean(),

//       ItemModel.find({ shopId: shop._id, status: "active" }).lean(),
//     ]);

//     /* ───────── BUILD MAP ───────── */
//     const categoryMap = {};
//     categories.forEach(cat => {
//       categoryMap[String(cat._id)] = {
//         ...cat,
//         subCategories: [],
//         items: [],
//       };
//     });

//     /* ───────── BUILD TREE ───────── */
//     const categoryTree = [];

//     categories.forEach(cat => {
//       if (cat.parentCategory) {
//         const parentId = String(cat.parentCategory);
//         if (categoryMap[parentId]) {
//           categoryMap[parentId].subCategories.push(
//             categoryMap[String(cat._id)]
//           );
//         }
//       } else {
//         categoryTree.push(categoryMap[String(cat._id)]);
//       }
//     });

//     /* ───────── ATTACH ITEMS ───────── */
//     items.forEach(item => {
//       if (item.subCategory && categoryMap[String(item.subCategory)]) {
//         categoryMap[String(item.subCategory)].items.push(item);
//       } else if (item.parentCategory && categoryMap[String(item.parentCategory)]) {
//         categoryMap[String(item.parentCategory)].items.push(item);
//       }
//     });

//     /* ───────── FILTER VISIBILITY AT THE END ───────── */
//     const visibleTree = categoryTree
//       .filter(cat => cat.showCategory)
//       .map(cat => ({
//         ...cat,
//         subCategories: cat.subCategories.filter(sub => sub.showCategory),
//       }));

//     return res.status(200).json({
//       success: true,
//       shop,
//       DynamicStyleArray: { topNavbar, banner },
//       categories: visibleTree,
//     });

//   } catch (err) {
//     console.error("GetShopData Error:", err);
//     return res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };

export const GetShopData = async (req, res) => {
  try {
    const shopUsername = await getShopUsername(req);
    if (!shopUsername) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    /* ───────── SETTINGS ───────── */
    const [topNavbar, banner] = await Promise.all([
      TopNavbarSettingModel.findOne({ shopId: shop._id }).lean(),
      BannerSettingModel.findOne({ shopId: shop._id }).lean(),
    ]);

    /* ───────── FETCH DATA ───────── */
    const [categories, items] = await Promise.all([
      CategoryModel.find(
        { shopId: shop._id, status: "active" },
        {
          categoryName: 1,
          slug: 1,
          parentCategory: 1,
          ImageType: 1,
          image: 1,
          ImageAddress: 1,
          IconLink: 1,
          BannerImageType: 1,
          BannerImageAddress: 1,
          description: 1,
          banner: 1,
          sortOrder: 1,
          showCategory: 1,
          metaTitle: 1,
          metaDescription: 1,
          metaKeywords: 1,
        }
      ).lean(),

      ItemModel.find(
        { shopId: shop._id, status: "active" }
      ).lean(),
    ]);

    /* ───────── CATEGORY MAP ───────── */
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[String(cat._id)] = {
        ...cat,
        subCategories: [],
        items: [],
      };
    });

    /* ───────── BUILD TREE ───────── */
    const categoryTree = [];

    categories.forEach(cat => {
      if (cat.parentCategory) {
        const parentId = String(cat.parentCategory);
        categoryMap[parentId]?.subCategories.push(
          categoryMap[String(cat._id)]
        );
      } else {
        categoryTree.push(categoryMap[String(cat._id)]);
      }
    });

    /* ───────── ATTACH ITEMS ───────── */
    items.forEach(item => {
      if (item.subCategory && categoryMap[String(item.subCategory)]) {
        categoryMap[String(item.subCategory)].items.push(item);
      } else if (item.parentCategory && categoryMap[String(item.parentCategory)]) {
        categoryMap[String(item.parentCategory)].items.push(item);
      }
    });

    /* ───────── VISIBILITY FILTER (IMPORTANT) ───────── */
    const visibleCategories = categoryTree
      .filter(cat => cat.showCategory)
      .map(cat => ({
        ...cat,
        subCategories: cat.subCategories
          .filter(sub => sub.showCategory),
      }));

    /* ───────── FILTER ITEMS SAFELY ───────── */
    const visibleCategoryIds = new Set();

    const collectIds = (cats) => {
      cats.forEach(c => {
        visibleCategoryIds.add(String(c._id));
        if (c.subCategories?.length) {
          collectIds(c.subCategories);
        }
      });
    };

    collectIds(visibleCategories);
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
    const visibleItems = items.filter(item =>
      (item.parentCategory && visibleCategoryIds.has(String(item.parentCategory))) ||
      (item.subCategory && visibleCategoryIds.has(String(item.subCategory)))
    );

    /* ───────── RESPONSE ───────── */
    return res.status(200).json({
      success: true,
      shop,
      DynamicStyleArray: {
        topNavbar,
        banner,
      },
      categories: visibleCategories, // for nav / menus
      allItems: enrichedItems,         // for listing / search / cart
    });

  } catch (err) {
    console.error("GetShopData Error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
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




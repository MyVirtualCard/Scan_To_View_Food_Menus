// controllers/ShopController.js
import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import { ItemModel } from "../models/Item.model.js";
import TopNavbarSettingModel from "../models/Dynamic_Template_Models/TopNavbar.model.js";
import { BannerSettingModel } from "../models/Dynamic_Template_Models/Banner.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";
import SubscriptionModel from "../models/Subscription.model.js";
// Helper: normalize host/subdomain/custom domain
const getShopUsername = async (req) => {
  let { shopUsername, hostname } = req.params;
  const host = req.headers.host
    ?.toLowerCase()
    .split(":")[0]
    .replace(/^www\./, "");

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

export const GetShopData = async (req, res) => {
  try {
    // if (!shopUsername) {
    //   return res.status(404).json({
    //     success: false,
    //     message: "Shop not found!",
    //   });
    // }

    // // const shop = await ShopModel.findOne({ shopUsername }).lean();

    // const shop = await ShopModel.findOne({
    //   shopUsername,
    // }).lean();

    // if (!shop) {
    //   return res.status(404).json({
    //     success: false,
    //     message: "Shop not found!",
    //   });
    // }
    const forwardedHost = req.headers["x-forwarded-host"];

    const hostname = String(
      forwardedHost || req.headers.host || req.hostname || "",
    )
      .split(",")[0]
      .trim()
      .replace(/:\d+$/, "")
      .replace(/\.$/, "")
      .toLowerCase();

    const shopUsername = req.shopUsername;

    console.log("Shop resolution:", {
      hostname,
      shopUsername,
      hostHeader: req.headers.host,
      forwardedHost,
    });

    let shop = await ShopModel.findOne({
      customDomain: hostname,
      isCustomDomainEnabled: true,
    }).lean();

    if (!shop && shopUsername) {
      shop = await ShopModel.findOne({
        shopUsername,
      }).lean();
    }

    if (!shop) {
      console.error("Shop not found:", { hostname, shopUsername });

      return res.status(404).json({
        success: false,
        message: "Shop not found!",
      });
    }
    const [topNavbar, banner, categories, items, subscription] =
      await Promise.all([
        TopNavbarSettingModel.findOne({ shopId: shop._id }).lean(),

        BannerSettingModel.findOne({ shopId: shop._id }).lean(),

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
            description: 1,
            banner: 1,
            sortOrder: 1,
            showCategory: 1,
            metaTitle: 1,
            metaDescription: 1,
            metaKeywords: 1,
            BannerImageType: 1,
            BannerImageAddress: 1,
          },
        ).lean(),

        ItemModel.find({
          shopId: shop._id,
          showItem: true,
        }).lean(),

        SubscriptionModel.findOne({
          userId: shop.userId,
          status: "active",
        }).lean(),
      ]);
    /* ───────── BUILD CATEGORY MAP ───────── */
    const categoryMap = new Map();

    categories.forEach((cat) => {
      categoryMap.set(String(cat._id), {
        ...cat,
        subCategories: [],
        items: [],
      });
    });

    /* ───────── BUILD TREE STRUCTURE ───────── */
    const rootCategories = [];

    categories.forEach((cat) => {
      const catId = String(cat._id);

      if (!cat.parentCategory) {
        rootCategories.push(categoryMap.get(catId));
      } else {
        const parent = categoryMap.get(String(cat.parentCategory));
        if (parent) {
          parent.subCategories.push(categoryMap.get(catId));
        }
      }
    });

    /* ───────── ATTACH ITEMS SAFELY ───────── */
    items.forEach((item) => {
      const subId = item.subCategory ? String(item.subCategory) : null;
      const parentId = item.parentCategory ? String(item.parentCategory) : null;

      if (subId && categoryMap.has(subId)) {
        categoryMap.get(subId).items.push(item);
      } else if (parentId && categoryMap.has(parentId)) {
        categoryMap.get(parentId).items.push(item);
      }
    });

    /* ───────── REMOVE EMPTY CATEGORIES (SAFE) ───────── */
    const cleanTree = rootCategories
      .map((parent) => {
        const validSubs = parent.subCategories
          .map((sub) => ({
            ...sub,
            items: sub.items || [],
          }))
          .filter((sub) => sub.items.length > 0);

        const hasParentItems = parent.items.length > 0;

        if (!hasParentItems && validSubs.length === 0) return null;

        return {
          ...parent,
          subCategories: validSubs,
        };
      })
      .filter(Boolean);

    /* ───────── ENRICH ITEMS WITH CATEGORY NAMES ───────── */
    const nameMap = {};
    categories.forEach((cat) => {
      nameMap[String(cat._id)] = cat.categoryName;
    });

    const enrichedItems = items.map((item) => ({
      ...item,
      parentCategoryName: item.parentCategory
        ? nameMap[String(item.parentCategory)] || null
        : null,
      subCategoryName: item.subCategory
        ? nameMap[String(item.subCategory)] || null
        : null,
    }));

    /* ───────── RESPONSE ───────── */
    return res.status(200).json({
      success: true,
      shop,
      subscription,
      DynamicStyleArray: {
        topNavbar,
        banner,
      },
      categories: cleanTree, // fully structured tree
      allItems: enrichedItems, // flat list for search / listing
    });
  } catch (error) {
    console.error("GetShopData Error:", error);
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
    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    const category = await CategoryModel.findOne({
      shopId: shop._id,
      slug: categorySlug,
      parentCategory: null,
    }).lean();
    if (!category)
      return res
        .status(404)
        .json({ success: false, message: "Category not found" });

    const items = await ItemModel.find({
      shopId: shop._id,
      parentCategory: category._id,
    }).lean();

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
    if (!shopUsername)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    // ✅ Find shop
    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    // ✅ Find parent category
    const parentCategory = await CategoryModel.findOne({
      shopId: shop._id,
      slug: categorySlug,
      parentCategory: null,
    }).lean();
    if (!parentCategory)
      return res
        .status(404)
        .json({ success: false, message: "Parent category not found" });

    // ✅ Find subcategory under this parent
    const subCategory = await CategoryModel.findOne({
      shopId: shop._id,
      slug: subSlug,
      parentCategory: parentCategory._id,
    }).lean();

    if (!subCategory)
      return res.status(404).json({
        success: false,
        message: "Subcategory not found under this parent",
      });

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
    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    const product = await ItemModel.findOne({
      shopId: shop._id,
      slug: productSlug,
    }).lean();
    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });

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
    if (!shop)
      return res
        .status(404)
        .json({ success: false, message: "Shop not found" });

    const product = await ItemModel.findOne({
      shopId: shop._id,
      slug: productSlug,
    }).lean();
    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });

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

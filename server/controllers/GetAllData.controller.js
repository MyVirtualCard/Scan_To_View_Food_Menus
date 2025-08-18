

import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";

// export const GetShopData = async (req, res) => {
//   try {
//     let { shopUsername, hostname } = req.params;
//     const host = req.headers.host?.toLowerCase().split(":")[0]; // Remove port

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
//       if (subdomain && subdomain !== "www") shopUsername = subdomain;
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
//     // 5️⃣ Fetch categories & items
//     // ----------------------
//     const categories = await CategoryModel.find({ shopId: shop._id }).lean();
//     const categoryNames = categories.map(cat => cat.categoryName);

//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     }).lean();

//     const categorizedItems = categories.map(cat => ({
//       ...cat,
//       items: allItems.filter(
//         item =>
//           item.categoryName?.trim().toLowerCase() ===
//           cat.categoryName?.trim().toLowerCase()
//       ),
//     }));

//     // ----------------------
//     // 6️⃣ Send unified response
//     // ----------------------
//     res.status(200).json({
//       success: true,
//       shop,
//       categories: categorizedItems,
//       allItems,
//     });
//   } catch (err) {
//     console.error("❌ Error fetching shop data:", err);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };



// export const GetShopData = async (req, res) => {
//   try {
//     let { shopUsername } = req.params;

//     // ----------------------
//     // 1️⃣ Normalize host
//     // ----------------------
//     let host = (req.headers["x-forwarded-host"] || req.headers.host || "")
//       .toLowerCase()
//       .split(":")[0]; // remove port

//     // Remove www prefix
//     if (host.startsWith("www.")) host = host.slice(4);

//     // ----------------------
//     // 2️⃣ Check active custom domain
//     // ----------------------
//     if (!shopUsername) {
//       const customDomainDoc = await CustomDomainModel.findOne({
//         customDomain: host,
//         status: "active",
//       }).lean();

//       if (customDomainDoc) {
//         shopUsername = customDomainDoc.shopUsername;
//       }
//     }

//     // ----------------------
//     // 3️⃣ Subdomain fallback
//     // ----------------------
//     if (!shopUsername && host.endsWith(`.${process.env.BASE_DOMAIN}`)) {
//       const subdomain = host.replace(`.${process.env.BASE_DOMAIN}`, "");
//       if (subdomain && subdomain !== "www") shopUsername = subdomain;
//     }

//     // ----------------------
//     // 4️⃣ Path fallback (optional)
//     // ----------------------
//     if (!shopUsername) {
//       const pathname = req.path.split("/").filter(Boolean)[0];
//       if (pathname) shopUsername = pathname.toLowerCase();
//     }

//     // ----------------------
//     // 5️⃣ Shop not found
//     // ----------------------
//     if (!shopUsername) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // ----------------------
//     // 6️⃣ Fetch shop
//     // ----------------------
//     const shop = await ShopModel.findOne({ shopUsername }).lean();
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // ----------------------
//     // 7️⃣ Fetch categories & items
//     // ----------------------
//     const categories = await CategoryModel.find({ shopId: shop._id }).lean();
//     const categoryNames = categories.map(cat => cat.categoryName?.trim().toLowerCase());

//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     }).lean();

//     const categorizedItems = categories.map(cat => ({
//       ...cat,
//       items: allItems.filter(
//         item =>
//           item.categoryName?.trim().toLowerCase() ===
//           cat.categoryName?.trim().toLowerCase()
//       ),
//     }));

//     // ----------------------
//     // 8️⃣ Send response
//     // ----------------------
//     res.status(200).json({
//       success: true,
//       shop,
//       categories: categorizedItems,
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
    // const host = req.headers.host?.toLowerCase().split(":")[0]; // Remove port
      const host = req.headers.host?.toLowerCase().split(":")[0].replace(/^www\./, ""); // Remove port & www
console.log(host)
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

    console.log(shopUsername)

    // ----------------------
    // 4️⃣ Fetch shop
    // ----------------------
    const shop = await ShopModel.findOne({ shopUsername }).lean();
    if (!shop) {
      return res.status(404).json({ success: false, message: "Shop not found" });
    }

    // ----------------------
    // 5️⃣ Fetch categories & items
    // ----------------------
    const categories = await CategoryModel.find({ shopId: shop._id }).lean();
    const categoryNames = categories.map(cat => cat.categoryName);

    const allItems = await ItemModel.find({
      categoryName: { $in: categoryNames },
      shopUsername: shop.shopUsername,
    }).lean();

    const categorizedItems = categories.map(cat => ({
      ...cat,
      items: allItems.filter(
        item =>
          item.categoryName?.trim().toLowerCase() ===
          cat.categoryName?.trim().toLowerCase()
      ),
    }));

    // ----------------------
    // 6️⃣ Send unified response
    // ----------------------
    res.status(200).json({
      success: true,
      shop,
      categories: categorizedItems,
      allItems,
    });
  } catch (err) {
    console.error("❌ Error fetching shop data:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
// import ShopModel from "../models/Shop.model.js";
// import CategoryModel from "../models/Category.model.js";
// import ItemModel from "../models/Item.model.js";
// import CustomDomainModel from "../models/CustomDomain.model.js";

// export const GetMenuDataByDomain = async (req, res) => {
//   const host = req.headers.host?.split(":")[0]; // removes port in dev

//   try {
//     // Step 1: Find custom domain mapping
//     const domainData = await CustomDomainModel.findOne({
//       customDomain: host,
//       status: "active",
//     });

//     if (!domainData) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Custom domain not found" });
//     }

//     // Step 2: Find shop by domain mapping
//     const shop = await ShopModel.findById(domainData.storeId);
//     if (!shop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found" });
//     }

//     // ✅ Same as your old function from here:
//     const categories = await CategoryModel.find({ shopId: shop._id });
//     const categoryNames = categories.map((cat) => cat.categoryName);

//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     });

//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter(
//         (item) => item.categoryName.toString() === cat.categoryName.toString()
//       ),
//     }));

//     res.status(200).json({
//       success: true,
//       shop,
//       categories: categorizedItems,
//       allItems,
//     });
//   } catch (err) {
//     console.error("Menu fetch error by domain:", err);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };



// export const GetShopDataByShopUsername = async (req, res) => {
//   try {
//     let shopUsername = req.shopUsername;

//     if (!shopUsername) {
//       let host = req.headers.host?.toLowerCase().split(":")[0];
//       const customDomain = await CustomDomainModel.findOne({ customDomain: host });
//       if (customDomain) {
//         shopUsername = customDomain.shopUsername;
//       }
//       if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//         shopUsername = host.split(".")[0];
//       }
//     }

//     if (!shopUsername) {
//       return res.status(400).json({ message: "Invalid host or shop not found" });
//     }

//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res.status(404).json({ message: "Shop not found" });
//     }

//     // Fetch categories & items
//     const [categories, allItems] = await Promise.all([
//       CategoryModel.find({ shopId: shop._id }),
//       ItemModel.find({ shopUsername: shop.shopUsername }) // use shopUsername if shopId not in item schema
//     ]);

//     console.log("Categories:", categories.map(c => c.categoryName));
//     console.log("All Items:", allItems.map(i => ({name: i.name, categoryName: i.categoryName})));

//     // Group items by category with safe string compare
//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter(item => 
//         item.categoryName?.trim().toLowerCase() === cat.categoryName?.trim().toLowerCase()
//       ),
//     }));

//     res.json({
//       shop,
//       categories: categorizedItems,
//       allItems
//     });

//   } catch (err) {
//     console.error("Error fetching shop data:", err);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };



// controllers/GetAllData.controller.js

import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";

// export const GetShopData = async (req, res) => {
//   try {
//     let shopUsername = req.params.shopUsername || null;
//     let host = req.headers.host?.toLowerCase().split(":")[0]; // remove port

//     // 1️⃣ Check custom domain mapping (nameserver-based)
//     if (!shopUsername) {
//       const custom = await CustomDomainModel.findOne({
//         customDomain: host,
//         status: "active", // only active mappings
//       });

//       if (custom) {
//         shopUsername = custom.shopUsername;
//       }
//     }

//     // 2️⃣ Fallback: if host is like subdomain.onlineshop4u.in
//     if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//       shopUsername = host.split(".")[0];
//     }

//     // 3️⃣ Still nothing → invalid request
//     if (!shopUsername) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // 4️⃣ Fetch shop
//     const shop = await ShopModel.findOne({ shopUsername });
//     console.log(shop)
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // 5️⃣ Fetch categories & items
//     const categories = await CategoryModel.find({ shopId: shop._id });
//     const categoryNames = categories.map((cat) => cat.categoryName);

//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     });

//     // 6️⃣ Attach items to categories
//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter(
//         (item) =>
//           item.categoryName?.trim().toLowerCase() ===
//           cat.categoryName?.trim().toLowerCase()
//       ),
//     }));

//     // 7️⃣ Return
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
//     let shopUsername = req.params.shopUsername || null;
//     const host = req.headers.host?.toLowerCase().split(":")[0]; // host without port

//     // 1️⃣ Match custom domain
//     if (!shopUsername) {
//       const customDomain = await CustomDomainModel.findOne({
//         customDomain: host,
//         status: "active",
//       });
//       if (customDomain) {
//         shopUsername = customDomain.shopUsername;
//       }
//     }

//     // 2️⃣ Match subdomain
//     if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//       const subdomain = host.replace(".onlineshop4u.in", "");
//       if (subdomain && subdomain !== "www") {
//         shopUsername = subdomain;
//       }
//     }

//     // 3️⃣ No shop found
//     if (!shopUsername) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // 4️⃣ Fetch shop
//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     // 5️⃣ Fetch categories
//     const categories = await CategoryModel.find({ shopId: shop._id }).lean();
//     const categoryNames = categories.map(cat => cat.categoryName);

//     // 6️⃣ Fetch items
//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     }).lean();

//     // 7️⃣ Group items by category
//     const categorizedItems = categories.map(cat => ({
//       ...cat,
//       items: allItems.filter(
//         item => item.categoryName?.trim().toLowerCase() ===
//                 cat.categoryName?.trim().toLowerCase()
//       ),
//     }));

//     // 8️⃣ Send response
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
//     let shopUsername = req.params.shopUsername || null;
//     const host = req.headers.host?.toLowerCase().split(":")[0]; // Strip port

//     console.log("Incoming Host:", host);
//     console.log("Incoming shopUsername param:", shopUsername);

//     /**
//      * 1️⃣ Detect shop from custom domain
//      * Example: https://bazzaroffers.com
//      */
//     if (!shopUsername) {
//       const customDomainDoc = await CustomDomainModel.findOne({
//         customDomain: host,
//         status: "active",
//       }).lean();

//       if (customDomainDoc) {
//         shopUsername = customDomainDoc.shopUsername;
//         console.log("Matched via custom domain:", shopUsername);
//       }
//     }

//     /**
//      * 2️⃣ Detect shop from subdomain
//      * Example: https://globalkart.onlineshop4u.in
//      */
//     if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//       const subdomain = host.replace(".onlineshop4u.in", "");
//       if (subdomain && subdomain !== "www") {
//         shopUsername = subdomain;
//         console.log("Matched via subdomain:", shopUsername);
//       }
//     }

//     /**
//      * 3️⃣ No shop detected → return 404
//      */
//     if (!shopUsername) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     /**
//      * 4️⃣ Fetch shop
//      */
//     const shop = await ShopModel.findOne({ shopUsername }).lean();
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     /**
//      * 5️⃣ Fetch categories
//      */
//     const categories = await CategoryModel.find({ shopId: shop._id }).lean();
//     const categoryNames = categories.map(cat => cat.categoryName);

//     /**
//      * 6️⃣ Fetch items
//      */
//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     }).lean();

//     /**
//      * 7️⃣ Group items by category
//      */
//     const categorizedItems = categories.map(cat => ({
//       ...cat,
//       items: allItems.filter(
//         item =>
//           item.categoryName?.trim().toLowerCase() ===
//           cat.categoryName?.trim().toLowerCase()
//       ),
//     }));

//     /**
//      * 8️⃣ Send response
//      */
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
//         let { shopUsername, hostname } = req.params;

//     const host = req.headers.host?.toLowerCase().split(":")[0]; // Strip     // 🟢 If hostname param present → treat it as custom domain
//         if (hostname) {
//           const customDomainDoc = await CustomDomainModel.findOne({
//             customDomain: hostname,
//             status: "active",
//           });
    
//           if (!customDomainDoc) {
//             return res.status(200).json({
//               message: "No active custom domain found",
//               data: null,
//             });
//           }
    
//           const customShopData = await ShopModel.findOne({
//             shopUsername: customDomainDoc.shopUsername,
//           });
//           if(customShopData){
           
//     /**
//      * 5️⃣ Fetch categories
//      */
//     const categories = await CategoryModel.find({ shopId: customShopData._id }).lean();
//     const categoryNames = categories.map(cat => cat.categoryName);

//     /**
//      * 6️⃣ Fetch items
//      */
//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: customShopData.shopUsername,
//     }).lean();

//     /**
//      * 7️⃣ Group items by category
//      */
//     const categorizedItems = categories.map(cat => ({
//       ...cat,
//       items: allItems.filter(
//         item =>
//           item.categoryName?.trim().toLowerCase() ===
//           cat.categoryName?.trim().toLowerCase()
//       ),
//     }));

//     /**
//      * 8️⃣ Send response
//      */
//     res.status(200).json({
//       success: true,
//       customShopData,
//       categories: categorizedItems,
//       allItems,
//     });


//           }


//         }
//         if(shopUsername){
//             try {
//     let shopUsername = req.params.shopUsername || null;



//     /**
//      * 2️⃣ Detect shop from subdomain
//      * Example: https://globalkart.onlineshop4u.in
//      */
//     if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//       const subdomain = host.replace(".onlineshop4u.in", "");
//       if (subdomain && subdomain !== "www") {
//         shopUsername = subdomain;
//         console.log("Matched via subdomain:", shopUsername);
//       }
//     }

//     /**
//      * 3️⃣ No shop detected → return 404
//      */
//     if (!shopUsername) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     /**
//      * 4️⃣ Fetch shop
//      */
//     const shop = await ShopModel.findOne({ shopUsername }).lean();
//     if (!shop) {
//       return res.status(404).json({ success: false, message: "Shop not found" });
//     }

//     /**
//      * 5️⃣ Fetch categories
//      */
//     const categories = await CategoryModel.find({ shopId: shop._id }).lean();
//     const categoryNames = categories.map(cat => cat.categoryName);

//     /**
//      * 6️⃣ Fetch items
//      */
//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     }).lean();

//     /**
//      * 7️⃣ Group items by category
//      */
//     const categorizedItems = categories.map(cat => ({
//       ...cat,
//       items: allItems.filter(
//         item =>
//           item.categoryName?.trim().toLowerCase() ===
//           cat.categoryName?.trim().toLowerCase()
//       ),
//     }));

//     /**
//      * 8️⃣ Send response
//      */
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
//         }

//   } catch (err) {
//     console.error("❌ Error fetching shop data:", err);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };
export const GetShopData = async (req, res) => {
  try {
    let { shopUsername, hostname } = req.params;
    const host = req.headers.host?.toLowerCase().split(":")[0]; // Remove port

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
      if (subdomain && subdomain !== "www") shopUsername = subdomain;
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

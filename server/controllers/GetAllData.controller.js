import ShopModel from "../models/Shop.model.js";
import CategoryModel from "../models/Category.model.js";
import ItemModel from "../models/Item.model.js";
import CustomDomainModel from "../models/CustomDomain.model.js";

// export const GetShopDataByShopUsername = async (req, res) => {
//   let shopUsername = req.shopUsername || req.params.shopUsername;

//   // If no username, check custom domain
//   if (!shopUsername) {
//     const rawHost = req.headers.host; // e.g. localhost:5174
//     const normalizedHost = `http://${rawHost.split(":")[0]}`; // e.g. http://localhost
//     try {
//       const domainEntry = await CustomDomainModel.findOne({
//         customDomain: normalizedHost,
//       });
//       if (domainEntry) {
//         shopUsername = domainEntry.shopUsername;
//       }
//     } catch (err) {
//       console.error("Domain lookup error:", err);
//     }
//   }

//   if (!shopUsername) {
//     return res
//       .status(400)
//       .json({ success: false, message: "Shop username is missing" });
//   }

//   try {
//     // Step 1: Find Shop
//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Shop not found" });
//     }

//     // Step 2: Find Categories
//     const categories = await CategoryModel.find({ shopId: shop._id });

//     // Step 3: Get Items
//     const categoryNames = categories.map((cat) => cat.categoryName);
//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     });

//     // Step 4: Group by Category
//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter((item) => item.categoryName === cat.categoryName),
//     }));

//     // ✅ Final Response
//     res.status(200).json({
//       success: true,
//       shop,
//       categories: categorizedItems,
//       allItems,
//     });
//   } catch (err) {
//     console.error("Menu fetch error:", err);
//     res.status(500).json({ success: false, message: "Internal Server Error" });
//   }
// };


// export const GetShopDataByShopUsername = async (req, res) => {
//   try {
//     let shopUsername = req.shopUsername || req.params.shopUsername;

//     // 🔽 If no shopUsername is found, fallback to domain lookup
//     if (!shopUsername) {
//       const rawHost = req.headers.host.split(':')[0].toLowerCase(); // Remove port, normalize
//       const domainEntry = await CustomDomainModel.findOne({
//         customDomain: rawHost,
//       });

//       if (domainEntry) {
//         shopUsername = domainEntry.shopUsername;  // ✅ Found by custom domain
//       }
//     }

//     // ❗ If still no shopUsername, return 404
//     if (!shopUsername) {
//       return res.status(404).json({ message: 'Shop not found' });
//     }

//     // ✅ Fetch shop details
//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res.status(404).json({ message: 'Shop not found' });
//     }

//     const categories = await CategoryModel.find({ shopId: shop._id });

//     // const allItems = await ItemModel.find({ shopId: shop._id });

//     //     // Step 3: Get Items
//     const categoryNames = categories.map((cat) => cat.categoryName);
//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     });


//     // ✅ Group items under categories
//     // const categoriesWithItems = categories.map((cat) => ({
//     //   ...cat.toObject(),
//     //   items: allItems.filter((item) => item.categoryId.toString() === cat._id.toString()),
//     // }));
//     //     // Step 4: Group by Category
//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter((item) => item.categoryName === cat.categoryName),
//     }));

//     // ✅ Respond with combined data
//     res.json({
//       shop,
//       categories: categorizedItems,
//       allItems,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };




// export const GetShopDataByShopUsername = async (req, res) => {
//   try {
//     const shopUsername = req.shopUsername;

//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res.status(404).json({ message: 'Shop not found' });
//     }

//     const categories = await CategoryModel.find({ shopId: shop._id });
//    //     // Step 3: Get Items
//     const categoryNames = categories.map((cat) => cat.categoryName);
//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     });


//     // ✅ Group items under categories
//     // const categoriesWithItems = categories.map((cat) => ({
//     //   ...cat.toObject(),
//     //   items: allItems.filter((item) => item.categoryId.toString() === cat._id.toString()),
//     // }));
//     //     // Step 4: Group by Category
//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter((item) => item.categoryName === cat.categoryName),
//     }));
//     res.json({
//       shop,
//       categories: categorizedItems,
//       allItems,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };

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





// export const GetShopDataByShopUsername = async (req, res) => {
//   try {
//     let shopUsername = req.shopUsername; // use if middleware already set it

//     if (!shopUsername) {
//       const host = req.headers.host?.toLowerCase();

//       // Check custom domain
//       const custom = await CustomDomainModel.findOne({ customDomain: host });
//       if (custom) {
//         shopUsername = custom.shopUsername;
//       }

//       // Fallback: Check subdomain
//       if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//         const subdomain = host.split(".")[0];
//         shopUsername = subdomain;
//       }
//     }

//     if (!shopUsername) {
//       return res.status(400).json({ message: 'Invalid host or shop not found' });
//     }

//     const shop = await ShopModel.findOne({ shopUsername });
//     if (!shop) {
//       return res.status(404).json({ message: 'Shop not found' });
//     }

//     const categories = await CategoryModel.find({ shopId: shop._id });
//     const categoryNames = categories.map((cat) => cat.categoryName);

//     const allItems = await ItemModel.find({
//       categoryName: { $in: categoryNames },
//       shopUsername: shop.shopUsername,
//     });

//     const categorizedItems = categories.map((cat) => ({
//       ...cat.toObject(),
//       items: allItems.filter((item) => item.categoryName === cat.categoryName),
//     }));

//     res.json({
//       shop,
//       categories: categorizedItems,
//       allItems,
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Internal server error' });
//   }
// };


export const GetShopDataByShopUsername = async (req, res) => {
  try {
    let shopUsername = req.shopUsername;

    if (!shopUsername) {
      let host = req.headers.host?.toLowerCase().split(":")[0];
      const customDomain = await CustomDomainModel.findOne({ customDomain: host });
      if (customDomain) {
        shopUsername = customDomain.shopUsername;
      }
      if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
        shopUsername = host.split(".")[0];
      }
    }

    if (!shopUsername) {
      return res.status(400).json({ message: "Invalid host or shop not found" });
    }

    const shop = await ShopModel.findOne({ shopUsername });
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // Fetch categories & items
    const [categories, allItems] = await Promise.all([
      CategoryModel.find({ shopId: shop._id }),
      ItemModel.find({ shopUsername: shop.shopUsername }) // use shopUsername if shopId not in item schema
    ]);

    console.log("Categories:", categories.map(c => c.categoryName));
    console.log("All Items:", allItems.map(i => ({name: i.name, categoryName: i.categoryName})));

    // Group items by category with safe string compare
    const categorizedItems = categories.map((cat) => ({
      ...cat.toObject(),
      items: allItems.filter(item => 
        item.categoryName?.trim().toLowerCase() === cat.categoryName?.trim().toLowerCase()
      ),
    }));

    res.json({
      shop,
      categories: categorizedItems,
      allItems
    });

  } catch (err) {
    console.error("Error fetching shop data:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};







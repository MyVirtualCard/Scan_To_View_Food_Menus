import CustomDomainModel from "../models/CustomDomain.model.js";

// export const resolveShopUsername = async (req, res, next) => {
//   try {
//     let shopUsername = null;
//     const host = (req.headers["x-forwarded-host"] || req.headers.host || "")
//       .toLowerCase()
//       .split(":")[0]; // strip port

//     // 1️⃣ If shopUsername provided in URL, use it
//     if (req.params.shopUsername) {
//       shopUsername = req.params.shopUsername;
//     }

//     // 2️⃣ Try matching custom domain
//     if (!shopUsername) {
//       const customDomainEntry = await CustomDomainModel.findOne({
//         customDomain: host,
//         status: "active",
//       }).lean();
//       if (customDomainEntry) {
//         shopUsername = customDomainEntry.shopUsername;
//       }
//     }

//     // 3️⃣ Try matching subdomain (e.g., globalkart.onlineshop4u.in)
//     if (!shopUsername && host.endsWith(".onlineshop4u.in")) {
//       const subdomain = host.replace(".onlineshop4u.in", "");
//       if (subdomain && subdomain !== "www") {
//         shopUsername = subdomain;
//       }
//     }

//     // 4️⃣ No match → send 404
//     if (!shopUsername) {
//       return res.status(404).json({ message: "Shop not found" });
//     }

//     // ✅ Attach shopUsername to request
//     req.shopUsername = shopUsername;
//     next();

//   } catch (err) {
//     console.error("❌ Error resolving shop username:", err);
//     return res.status(500).json({ message: "Internal server error" });
//   }
// };


export const resolveShopUsername = async (req, res, next) => {
  try {
    const host = (req.headers["x-forwarded-host"] || req.headers.host)
      .toLowerCase()
      .split(":")[0]; // remove port

    // Check if this domain is mapped
    const customDomain = await CustomDomainModel.findOne({ customDomain: host });

    if (customDomain && customDomain.shopUsername) {
      req.shopUsername = customDomain.shopUsername;
      return next();
    }

    // fallback: subpath like /globalkart
    const pathname = req.path.split("/").filter(Boolean)[0];
    req.shopUsername = pathname || null;

    next();
  } catch (err) {
    console.error("❌ Error in resolveShopUsername:", err);
    res.status(500).json({ message: "Domain resolution failed" });
  }
};




// export const resolveShopUsername = async (req, res, next) => {
//   try {
//     const host = (req.headers["x-forwarded-host"] || req.headers.host)
//       .toLowerCase()
//       .split(":")[0]; // remove port

//     let shopUsername = null;

//     // 1️⃣ Check custom domain
//     const customDomain = await CustomDomainModel.findOne({ customDomain: host });
//     if (customDomain?.shopUsername) {
//       shopUsername = customDomain.shopUsername;
//     }

//     // 2️⃣ Check subdomain of base domain
//     const baseDomain = process.env.BASE_DOMAIN?.toLowerCase() || "onlineshop4u.in";
//     if (!shopUsername && host.endsWith("." + baseDomain)) {
//       const subdomainPart = host.replace(`.${baseDomain}`, "");
//       if (subdomainPart && subdomainPart !== "www") {
//         shopUsername = subdomainPart;
//       }
//     }

//     // 3️⃣ Fallback to path like /shopname
//     if (!shopUsername) {
//       const pathname = req.path.split("/").filter(Boolean)[0];
//       if (pathname) shopUsername = pathname;
//     }

//     // 4️⃣ Final fallback for root path (optional default shop)
//     if (!shopUsername) {
//       shopUsername = "default-shop"; // optional default shop
//       console.warn("⚠️ Using default shop because no username found for host:", host);
//     }

//     req.shopUsername = shopUsername;
//     next();
//   } catch (err) {
//     console.error("❌ Error in resolveShopUsername:", err);
//     return res.status(500).json({ message: "Domain resolution failed" });
//   }
// };



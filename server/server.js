// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import path from "path";
// import { fileURLToPath } from "url";

// import connectDB from "./Database/db.js";
// import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
// import ShopModel from "./models/Shop.model.js";

// // Routes
// import UserRouter from "./routes/UserAuth.route.js";
// import ShopRouter from "./routes/Shop.route.js";
// import CategoryRouter from "./routes/Category.route.js";
// import ItemRouter from "./routes/Item.route.js";
// import GetAllRoute from "./routes/GetAllData.route.js";
// import OrderRoute from "./routes/Orders.route.js";
// import EnquiryRoute from "./routes/Enquiry.route.js";
// import MenuTemplateRoute from "./routes/Template.route.js";
// import CustomDomainRoutes from "./routes/CustomDomain.route.js";

// // Required to resolve __dirname in ES modules
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // Load env variables
// dotenv.config({ debug: false });

// // Initialize app
// const app = express();
// const PORT = process.env.PORT || 5000;

// // ✅ CORS setup
// const allowedOrigins = [
//   "https://onlineshop4u.in",
//   "http://localhost:5173",
//   process.env.BACKEND_URL,
//   process.env.FRONTEND_URL,
// ];



// // ✅ Essential middlewares
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// function shopStoreHandler(req, res) {
//   const indexFile = path.join(__dirname, "..", "client", "dist", "index.html");
//   res.sendFile(indexFile);
// }

// app.use(async (req, res, next) => {
//   try {
//     const host = req.hostname.toLowerCase();

//     if (host === "onlineshop4u.in" || host.endsWith(".onlineshop4u.in")) {
//       return next();
//     }

//     const shop = await ShopModel.findOne({ customDomain: host });

//     if (shop) {
//       req.shopUsername = shop.shopUsername;
//       return shopStoreHandler(req, res);
//     }

//     next();
//   } catch (err) {
//     console.error("Domain mapping error:", err);
//     next(err);
//   }
// });

// app.use(
//   cors({
//     origin: function (origin, callback) {
//       if (!origin) return callback(null, true); // Allow no-origin requests

//       try {
//         const hostname = new URL(origin).hostname.toLowerCase();

//         if (
//           allowedOrigins.includes(origin) ||
//           /\.onlineshop4u\.in$/.test(hostname) ||
//           allowedCustomDomains.has(hostname)
//         ) {
//           callback(null, true);
//         } else {
//           callback(new Error("CORS not allowed for this domain"), false);
//         }
//       } catch {
//         callback(new Error("Invalid origin format"), false);
//       }
//     },
//     credentials: true,
//   })
// );

// // ✅ API Routes
// app.use("/api/auth", UserRouter);
// app.use("/api/shop", ShopRouter);
// app.use("/api/category", CategoryRouter);
// app.use("/api/item", ItemRouter);
// app.use("/api/alldata", GetAllRoute);
// app.use("/api/orders", OrderRoute);
// app.use("/api/enquiry", EnquiryRoute);
// app.use("/api/menu_template", MenuTemplateRoute);
// app.use("/api/custom-domain", CustomDomainRoutes);

// // ✅ Auth test route
// app.get("/api/protected", ValidateToken, (req, res) => {
//   res.json({ success: true, user: req.user });
// });



// // Serve static files
// app.use(express.static(path.join(__dirname, "..", "client", "dist")));





// // ✅ Start server
// app.listen(PORT, () => {
//   connectDB();
//   console.log(`✅ Server is running at http://localhost:${PORT}`);
// });

//..................................................................................................

// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import path from "path";
// import { fileURLToPath } from "url";

// import connectDB from "./Database/db.js";
// import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
// import ShopModel from "./models/Shop.model.js";

// // Routes
// import UserRouter from "./routes/UserAuth.route.js";
// import ShopRouter from "./routes/Shop.route.js";
// import CategoryRouter from "./routes/Category.route.js";
// import ItemRouter from "./routes/Item.route.js";
// import GetAllRoute from "./routes/GetAllData.route.js";
// import OrderRoute from "./routes/Orders.route.js";
// import EnquiryRoute from "./routes/Enquiry.route.js";
// import MenuTemplateRoute from "./routes/Template.route.js";
// import CustomDomainRoutes from "./routes/CustomDomain.route.js";

// // === Path setup ===
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // === Load environment ===
// dotenv.config();
// const PORT = process.env.PORT || 5000;

// // === Init app ===
// const app = express();
// connectDB();

// // ======== Allowed Origins ========
// const allowedOrigins = new Set([
//   "https://onlineshop4u.in",
//   "http://localhost:5173",
//   process.env.BACKEND_URL,
//   process.env.FRONTEND_URL,
// ]);

// // Custom domains loaded from DB
// const allowedCustomDomains = new Set();

// // Load domains at startup
// (async () => {
//   try {
//     const shops = await ShopModel.find({ customDomain: { $ne: null } });
//     shops.forEach((shop) => allowedCustomDomains.add(shop.customDomain.toLowerCase()));
//     console.log("✅ Loaded allowed custom domains:", [...allowedCustomDomains]);
//   } catch (err) {
//     console.error("Error loading custom domains:", err);
//   }
// })();

// // ======== Middlewares ========
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// // ======== CORS (Dynamic) ========
// app.use(
//   cors({
//     origin: (origin, callback) => {
//       if (!origin) return callback(null, true); // allow server-to-server

//       try {
//         const hostname = new URL(origin).hostname.toLowerCase();
//         if (
//           allowedOrigins.has(origin) ||
//           /\.onlineshop4u\.in$/.test(hostname) ||
//           allowedCustomDomains.has(hostname)
//         ) {
//           return callback(null, true);
//         }
//         return callback(new Error("CORS not allowed"), false);
//       } catch {
//         return callback(new Error("Invalid origin"), false);
//       }
//     },
//     credentials: true,
//   })
// );

// // ======== Serve Frontend ========
// const clientDist = path.join(__dirname, "..", "client", "dist");

// function serveShopFrontend(res) {
//   res.sendFile(path.join(clientDist, "index.html"));
// }

// // ======== Domain Mapping ========
// app.use(async (req, res, next) => {
//   try {
//     const host = req.hostname.toLowerCase();

//     // Main site or subdomain
//     if (host === "onlineshop4u.in" || /\.onlineshop4u\.in$/.test(host)) {
//       return next();
//     }

//     // Check if it's a custom domain
//     const shop = await ShopModel.findOne({ customDomain: host });
//     if (shop) {
//       req.shopUsername = shop.shopUsername;
//       return serveShopFrontend(res);
//     }

//     next();
//   } catch (err) {
//     console.error("Domain mapping error:", err);
//     next(err);
//   }
// });

// // ======== API Routes ========
// app.use("/api/auth", UserRouter);
// app.use("/api/shop", ShopRouter);
// app.use("/api/category", CategoryRouter);
// app.use("/api/item", ItemRouter);
// app.use("/api/alldata", GetAllRoute);
// app.use("/api/orders", OrderRoute);
// app.use("/api/enquiry", EnquiryRoute);
// app.use("/api/menu_template", MenuTemplateRoute);
// app.use("/api/custom-domain", CustomDomainRoutes);

// // Protected route example
// app.get("/api/protected", ValidateToken, (req, res) => {
//   res.json({ success: true, user: req.user });
// });

// // Static frontend
// app.use(express.static(clientDist));

// // Fallback for SPA
// app.get(/^\/(?!api).*/, (req, res) => serveShopFrontend(res));

// // ======== Start Server ========
// app.listen(PORT, () => {
//   console.log(`✅ Server running on port ${PORT}`);
// });




// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import { startCustomDomainCron } from "./cron/customDomain.cron.js";
import connectDB from "./Database/db.js";
import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
import ShopModel from "./models/Shop.model.js";

// === Routes ===
import UserRouter from "./routes/UserAuth.route.js";
import ShopRouter from "./routes/Shop.route.js";
import CategoryRouter from "./routes/Category.route.js";
import ItemRouter from "./routes/Item.route.js";
import GetAllRoute from "./routes/GetAllData.route.js";
import OrderRoute from "./routes/Orders.route.js";
import EnquiryRoute from "./routes/Enquiry.route.js";
import MenuTemplateRoute from "./routes/Template.route.js";
import CustomDomainRoutes from "./routes/CustomDomain.route.js";
import SubscriptionRoute from './routes/Subscription.routes.js';

//Super Admin

import SuperAdminSpecificUserDetailsRoute from './routes/SuperAdmin.route.js'
// === Path setup ===
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// === Load environment ===
dotenv.config();
const PORT = process.env.PORT || 5000;

// === Init app ===
const app = express();
connectDB();

// === Allowed Origins ===
const allowedOrigins = new Set(
  [
    "https://onlineshop4u.in",
    "http://localhost:5173",
    process.env.BACKEND_URL || "",
    process.env.FRONTEND_URL || "",
  ]
    .filter(Boolean)
    .map(url => url.toLowerCase())
);

// === Dynamic custom domains cache ===
const allowedCustomDomains = new Set();

// Load from DB
async function loadCustomDomains() {
  try {
    const shops = await ShopModel.find({ customDomain: { $ne: null } }).lean();
    allowedCustomDomains.clear();
    shops.forEach(shop =>
      allowedCustomDomains.add(shop.customDomain.toLowerCase())
    );
    console.log("✅ Loaded custom domains:", [...allowedCustomDomains]);
  } catch (err) {
    console.error("❌ Error loading custom domains:", err);
  }
}

// Load at startup
await loadCustomDomains();

// Refresh every 5 minutes
setInterval(loadCustomDomains, 5 * 60 * 1000);

// === Middlewares ===
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
// === CORS Middleware (Single Point) ===
app.use(
  cors({
    origin: async (origin, callback) => {
      if (!origin) return callback(null, true); // Allow server-to-server

      try {
        const { hostname } = new URL(origin);
        const hostLower = hostname.toLowerCase();

        // Allow static origins
        if (allowedOrigins.has(origin.toLowerCase())) {
          return callback(null, true);
        }

        // Allow *.onlineshop4u.in (subdomains + root)
        if (/^(?:.*\.)?onlineshop4u\.in$/.test(hostLower)) {
          return callback(null, true);
        }

        // Allow cached custom domains
        if (allowedCustomDomains.has(hostLower)) {
          return callback(null, true);
        }

        // Check DB if not cached
        const shop = await ShopModel.findOne({
          customDomain: hostLower,
        }).lean();
        if (shop) {
          allowedCustomDomains.add(hostLower); // cache for next time
          return callback(null, true);
        }

        // Reject if not found
        return callback(new Error("CORS not allowed"), false);
      } catch {
        return callback(new Error("Invalid origin"), false);
      }
    },
    credentials: true,
  })
);

// === API Routes ===
app.use("/api/auth", UserRouter);
app.use("/api/shop", ShopRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/item", ItemRouter);
app.use("/api/alldata", GetAllRoute);
app.use("/api/orders", OrderRoute);
app.use("/api/enquiry", EnquiryRoute);
app.use("/api/menu_template", MenuTemplateRoute);
app.use("/api/custom-domain", CustomDomainRoutes);
app.use("/api/subscription",SubscriptionRoute);
app.use('/api/super-admin',SuperAdminSpecificUserDetailsRoute)
// Example protected route
app.get("/api/protected", ValidateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

// === Serve Frontend (React SPA) ===
const clientDist = path.join(__dirname, "..", "client", "dist");
app.use(express.static(clientDist));

app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(clientDist, "index.html"));
});
// start cron with your VPS IP
startCustomDomainCron(process.env.VPS_IPV4); // replace with your server IP
// === Start Server ===
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

// // server.js
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import NodeCache from "node-cache";
// import cookieParser from "cookie-parser";
// import path from "path";
// import { fileURLToPath } from "url";
// import { createServer } from "http";
// import { Server } from "socket.io";
// import connectDB from "./Database/db.js";
// import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
// import ShopModel from "./models/Shop.model.js";
// import { referralCapture } from "./middleware/referal.js";
// import "./jobs/tempImageCleanup.job.js";
// // === Routes ===
// import UserRouter from "./routes/UserAuth.route.js";
// import ClientAuthRoute from "./routes/ClientsAuth.route.js";
// import clientsRoutes from "./routes/Clients.route.js";
// import ShopRouter from "./routes/Shop.route.js";
// import CategoryRouter from "./routes/Category.route.js";
// import ItemRouter from "./routes/Item.route.js";
// import GetAllRoute from "./routes/GetAllData.route.js";
// import OrderRoute from "./routes/Orders.route.js";
// import EnquiryRoute from "./routes/Enquiry.route.js";
// import MenuTemplateRoute from "./routes/Template.route.js";
// import CustomDomainRoutes from "./routes/CustomDomain.route.js";
// import SubscriptionRoute from "./routes/Subscription.routes.js";
// import SuperAdminSpecificUserDetailsRoute from "./routes/SuperAdmin.route.js";
// import SupportRoute from "./routes/Support.route.js";
// import LiveChatRoute from "./routes/LiveChat.route.js";
// import CouponRoute from "./routes/Coupon.route.js";
// import affiliateRoutes from "./routes/Referal/affiliate.routes.js";
// import adminAffiliateRoutes from "./routes/Referal/adminAffiliate.routes.js";
// import aiRoute from "./routes/ai.routes.js";
// import pixabyImageRoutes from "./routes/pixabyImage.route.js";
// import productRoutes from "./routes/Product.routes.js";
// import ExportDatasRoute from "./routes/ExportDatas.route.js";
// import ImportDatasRoute from "./routes/ImportDatas.route.js";
// import paymentSettingsRoutes from "./routes/PaymentSetting.route.js";
// //Dynamic Template Style
// import topNavbarSettingRoutes from "./routes/Dynamic_Template_Route/TopNavbar.route.js";
// // === Path setup ===
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// // === Load environment ===
// dotenv.config();
// const PORT = process.env.PORT || 5001;
// // === Init app ===
// const app = express();
// const httpServer = createServer(app);
// connectDB();
// // === Dynamic custom domains cache ===
// const allowedCustomDomains = new Set();
// async function loadCustomDomains() {
//   try {
//     const shops = await ShopModel.find({ customDomain: { $ne: null } }).lean();
//     allowedCustomDomains.clear();
//     shops.forEach((shop) =>
//       allowedCustomDomains.add(shop.customDomain.toLowerCase()),
//     );
//     console.log("✅ Loaded custom domains:", [...allowedCustomDomains]);
//   } catch (err) {
//     console.error("❌ Error loading custom domains:", err);
//   }
// }
// await loadCustomDomains();
// setInterval(loadCustomDomains, 5 * 60 * 1000);
// // === Utility: check if origin is allowed ===
// function isAllowedOrigin(origin) {
//   if (!origin) return true; // server-to-server requests
//   try {
//     const url = new URL(origin);
//     const hostLower = url.hostname.toLowerCase();

//     const staticAllowed = new Set([
//       (process.env.FRONTEND_URL || "").toLowerCase(),
//       (process.env.BACKEND_URL || "").toLowerCase(),
//     ]);

//     // Match either full origin or hostname
//     return (
//       staticAllowed.has(origin.toLowerCase()) ||
//       /^(?:.*\.)?onlineshop4u\.in$/.test(hostLower) ||
//       allowedCustomDomains.has(hostLower)
//     );
//   } catch {
//     return false;
//   }
// }
// // const shopCache = new Map(); // key = hostname or username
// const shopCache = new NodeCache({
//   stdTTL: 600, // 10 minutes
//   checkperiod: 120,
// });

// const CACHE_TTL = 10 * 60 * 1000; // 10 minutes

// // setInterval(() => {
// //   const now = Date.now();
// //   for (const [key, value] of shopCache.entries()) {
// //     if (value.expires < now) {
// //       shopCache.delete(key);
// //     }
// //   }
// // }, CACHE_TTL);

// setInterval(() => {
//   const keys = shopCache.keys();

//   for (const key of keys) {
//     const value = shopCache.get(key);

//     if (value?.expires && value.expires < Date.now()) {
//       shopCache.del(key);
//     }
//   }
// }, CACHE_TTL);
// // === Middlewares ===
// // CORS FIRST
// app.use(
//   cors({
//     origin: (origin, callback) => {
//       if (!origin || isAllowedOrigin(origin)) return callback(null, true);
//       console.log("❌ Blocked by CORS:", origin);
//       return callback(new Error("Not allowed by CORS"));
//     },
//     credentials: true,
//   }),
// );
// app.use(async (req, res, next) => {
//   const host = req.hostname.toLowerCase();

//   const domain = await CustomDomainModel.findOne({
//     customDomain: host,
//     status: "active",
//   });

//   if (domain) {
//     req.shopUsername = domain.shopUsername;
//   }

//   next();
// });
// app.use(express.json({ limit: "2mb" }));
// app.use(express.urlencoded({ extended: true, limit: "2mb" }));
// app.use(cookieParser());
// // app.set("trust proxy", 1);
// app.set("trust proxy", true);
// app.use(referralCapture);
// // === API Routes ===
// app.use("/api/auth", UserRouter);
// app.use("/api/clientAuth", ClientAuthRoute);
// app.use("/api/clients", clientsRoutes);
// app.use("/api/shop", ShopRouter);
// app.use("/api/category", CategoryRouter);
// app.use("/api/item", ItemRouter);
// app.use("/api/products", productRoutes);
// app.use("/api/allData", GetAllRoute);
// app.use("/api/orders", OrderRoute);
// app.use("/api/enquiry", EnquiryRoute);
// app.use("/api/menu_template", MenuTemplateRoute);
// app.use("/api/custom-domain", CustomDomainRoutes);
// app.use("/api/subscription", SubscriptionRoute);
// app.use("/api", paymentSettingsRoutes);
// app.use("/api/super-admin", SuperAdminSpecificUserDetailsRoute);
// app.use("/api/support", SupportRoute);
// app.use("/api/chat", LiveChatRoute);
// app.use("/api/coupons", CouponRoute);
// app.use("/api/ai", aiRoute);
// app.use("/api/image", pixabyImageRoutes);
// app.use("/api/export", ExportDatasRoute);
// app.use("/api/import", ImportDatasRoute);
// app.use("/api/affiliate", affiliateRoutes);
// app.use("/api/client/affiliate", adminAffiliateRoutes);
// // Dynamic Routes
// app.use("/api/theme", topNavbarSettingRoutes);
// app.get("/api/protected", ValidateToken, (req, res) => {
//   res.json({ success: true, user: req.user });
// });

// //OG Middleware
// // app.use(async (req, res, next) => {
// //   try {
// //     console.log("OG CHECK:", req.hostname, req.path);
// //     if (req.path.startsWith("/api")) return next();
// //     if (req.path.includes(".")) return next();

// //     const userAgent = req.get("User-Agent") || "";
// //     // const isCrawler =
// //     //   /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|LinkedInBot/i.test(
// //     //     userAgent,
// //     //   );
// // const isCrawler =
// //   /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|LinkedInBot|MetaExternalAgent|MetaInspector/i.test(
// //     userAgent
// //   );
// //     if (!isCrawler) return next();

// //     const hostname = req.hostname.toLowerCase();

// //     const pathAlias = req.path
// //       .replace(/^\/+|\/+$/g, "")
// //       .split("/")[0]
// //       .toLowerCase();
// //     if (!pathAlias) return next();
// //     const cacheKey = `${hostname}-${pathAlias}`;
// //     const CACHE_TTL = 10 * 60 * 1000;

// //     let shop;
// //     let cached = shopCache.get(cacheKey);

// //     if (cached && cached.expires > Date.now()) {
// //       shop = cached.data;
// //     } else {
// //       shopCache.delete(cacheKey);

// //       shop = await ShopModel.findOne({
// //         customDomain: hostname,
// //         isCustomDomainEnabled: true,
// //       }).lean();
// //       console.log("Shop Data " + shop);
// //       if (!shop && pathAlias) {
// //         shop = await ShopModel.findOne({
// //           shopUsername: pathAlias,
// //         }).lean();
// //         console.log("Shop Data " + shop);
// //       }

// //       if (shop) {
// //         shopCache.set(cacheKey, {
// //           data: shop,
// //           expires: Date.now() + CACHE_TTL,
// //         });
// //       }
// //     }

// //     if (!shop) return next();

// //     const escape = (str = "") =>
// //       str
// //         .replace(/&/g, "&amp;")
// //         .replace(/</g, "&lt;")
// //         .replace(/>/g, "&gt;")
// //         .replace(/"/g, "&quot;")
// //         .replace(/'/g, "&#39;");

// //     const image =
// //       shop.banner?.[0]?.url ||
// //       shop.logo?.url ||
// //       "https://onlineshop4u.in/default-preview.png";
// //     const buildDescription = (shop) => {
// //       const parts = [];

// //       if (shop.type) parts.push(`🛒 ${shop.type}`);
// //       if (shop.city) parts.push(`📍 ${shop.city}`);
// //       if (shop.deliveryPrice) parts.push(`🚚 Delivery ₹${shop.deliveryPrice}`);
// //       if (shop.freeDeliveryLimit)
// //         parts.push(`💰 Free Delivery Above ₹${shop.freeDeliveryLimit}`);

// //       return parts.join(" | ");
// //     };
// //     const protocol =
// //       req.headers["x-forwarded-proto"]?.split(",")[0] || req.protocol;

// //     const fullUrl =
// //       shop.isCustomDomainEnabled && shop.customDomain === hostname
// //         ? `${protocol}://${hostname}`
// //         : `${protocol}://${hostname}/${shop.shopUsername}`;

// //     res.set("Content-Type", "text/html");
// //     res.set("Cache-Control", "public, max-age=600");

// //     const title = `${shop.shopName} – ${shop.city || "Online Store"}`;

// //     const dynamicDescription = buildDescription(shop);

// //     return res.send(`
// //   <!DOCTYPE html>
// //   <html>
// //   <head>
// //     <meta charset="UTF-8" />
// //     <meta property="og:title" content="${escape(title)}" />
// //     <meta property="og:description" content="${escape(dynamicDescription)}" />
// //     <meta property="og:image" content="${escape(image)}" />
// //     <meta property="og:image:width" content="1200" />
// //     <meta property="og:image:height" content="630" />
// //     <meta property="og:url" content="${escape(fullUrl)}" />
// //     <meta property="og:type" content="website" />
// //     <meta property="og:site_name" content="OnlineShop4U.in" />
// //     <meta name="twitter:card" content="summary_large_image" />
// //   </head>
// //   <body></body>
// //   </html>
// // `);
// //   } catch (err) {
// //     console.error("OG Middleware Error:", err);
// //     next();
// //   }
// // });

// app.use(async (req, res, next) => {
//   try {
//     // Skip APIs and static files
//     if (req.path.startsWith("/api")) return next();
//     if (req.path.includes(".")) return next();

//     const userAgent = req.get("user-agent") || "";

//     const isCrawler =
//       /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|LinkedInBot|MetaExternalAgent|MetaInspector/i.test(
//         userAgent,
//       );

//     if (!isCrawler) return next();

//     const hostname = req.hostname.toLowerCase();

//     const pathAlias = req.path
//       .replace(/^\/+|\/+$/g, "")
//       .split("/")[0]
//       .toLowerCase();

//     const cacheKey = `${hostname}-${pathAlias || "root"}`;

//     let shop = shopCache.get(cacheKey);

//     if (!shop) {
//       shop = await ShopModel.findOne({
//         customDomain: hostname,
//         isCustomDomainEnabled: true,
//       }).lean();

//       if (!shop && pathAlias) {
//         shop = await ShopModel.findOne({
//           shopUsername: pathAlias,
//         }).lean();
//       }

//       if (shop) {
//         shopCache.set(cacheKey, shop);
//       }
//     }

//     const protocol =
//       req.headers["x-forwarded-proto"]?.split(",")[0] || req.protocol;

//     const escapeHtml = (text = "") =>
//       text
//         .replace(/&/g, "&amp;")
//         .replace(/</g, "&lt;")
//         .replace(/>/g, "&gt;")
//         .replace(/"/g, "&quot;")
//         .replace(/'/g, "&#39;");

//     // Image
//     let image =
//       // shop.banner?.[0]?.url ||
//       shop.logo?.url || "https://onlineshop4u.in/default-preview.png";

//     if (!image.startsWith("http")) {
//       image = `${protocol}://${hostname}${image}`;
//     }

//     // Description
//     const descriptionParts = [];
//     const parts = [];
//     if (shop.type) parts.push(`🛒 ${shop.type}`);
//     if (shop.city) parts.push(`📍 ${shop.city}`);
//     if (shop.deliveryPrice) parts.push(`🚚 ₹${shop.deliveryPrice} Delivery`);
//     if (shop.freeDeliveryLimit)
//       parts.push(`🎁 Free Above ₹${shop.freeDeliveryLimit}`);

//     const description =
//       parts.join("  •  ") || "🛍️ Fast Delivery • Best Prices • Easy Ordering";
//     const title = `${shop.shopName} - ${shop.city || "Online Store"}`;

//     const fullUrl =
//       shop.isCustomDomainEnabled &&
//       shop.customDomain?.toLowerCase() === hostname
//         ? `${protocol}://${hostname}`
//         : `${protocol}://${hostname}/${shop.shopUsername}`;

//     console.log("OG Preview:", {
//       hostname,
//       path: req.path,
//       title,
//       image,
//     });

//     res.setHeader("Content-Type", "text/html");
//     res.setHeader("Cache-Control", "public, max-age=600, s-maxage=600");

//     return res.send(`
// <!DOCTYPE html>
// <html lang="en">
// <head>
// <meta charset="utf-8"/>

// <title>${escapeHtml(title)}</title>

// <meta property="og:title" content="${escapeHtml(title)}"/>
// <meta property="og:description" content="${escapeHtml(description)}"/>
// <meta property="og:image" content="${escapeHtml(image)}"/>
// <meta property="og:image:width" content="1200"/>
// <meta property="og:image:height" content="630"/>
// <meta property="og:image:type" content="image/jpeg"/>
// <meta property="og:url" content="${escapeHtml(fullUrl)}"/>
// <meta property="og:type" content="website"/>
// <meta property="og:site_name" content="OnlineShop4U"/>

// <meta name="twitter:card" content="summary_large_image"/>
// <meta name="twitter:title" content="${escapeHtml(title)}"/>
// <meta name="twitter:description" content="${escapeHtml(description)}"/>
// <meta name="twitter:image" content="${escapeHtml(image)}"/>

// </head>
// <body></body>
// </html>
// `);
//   } catch (error) {
//     console.error("OG Middleware Error:", error);
//     next();
//   }
// });

// const io = new Server(server, {
//   cors: {
//     origin: allowedOrigins,
//     methods: ["GET", "POST"],
//     credentials: true,
//   },
//   transports: ["websocket", "polling"],
//   pingInterval: 25000,
//   pingTimeout: 20000,
// });

// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.id);

//   socket.on("joinRoom", (clientId) => {
//     if (!clientId) return;

//     socket.join(`client_${clientId}`);
//     console.log(`Client joined: ${clientId}`);
//   });

//   socket.on("joinOrderRoom", (clientId) => {
//     if (!clientId) return;

//     socket.join(`orders_${clientId}`);
//     console.log(`Order room joined: ${clientId}`);
//   });

//   socket.on("disconnect", (reason) => {
//     console.log("Socket disconnected:", socket.id, reason);
//   });
// });

// app.set("io", io);
// // === Start Cron ===
// import { startCustomDomainCron } from "./cron/customDomain.cron.js";
// import CustomDomainModel from "./models/CustomDomain.model.js";
// startCustomDomainCron(process.env.VPS_IPV4);
// app.use(express.static(path.join(__dirname, "..", "client", "dist")));
// app.get(/^\/(?!api).*/, (req, res) => {
//   res.sendFile(path.join(__dirname, "..", "client", "dist", "index.html"));
// });
// // === Start Server ===
// httpServer.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });

// server.js
// Express + Socket.IO entry point for OnlineShop4U
// Uses ES modules ("type": "module" in package.json).

import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import NodeCache from "node-cache";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { Server } from "socket.io";

import connectDB from "./Database/db.js";
import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
import { referralCapture } from "./middleware/referal.js";

import ShopModel from "./models/Shop.model.js";
import CustomDomainModel from "./models/CustomDomain.model.js";

import "./jobs/tempImageCleanup.job.js";

// Routes
import UserRouter from "./routes/UserAuth.route.js";
import ClientAuthRoute from "./routes/ClientsAuth.route.js";
import clientsRoutes from "./routes/Clients.route.js";
import ShopRouter from "./routes/Shop.route.js";
import CategoryRouter from "./routes/Category.route.js";
import ItemRouter from "./routes/Item.route.js";
import GetAllRoute from "./routes/GetAllData.route.js";
import OrderRoute from "./routes/Orders.route.js";
import EnquiryRoute from "./routes/Enquiry.route.js";
import MenuTemplateRoute from "./routes/Template.route.js";
import CustomDomainRoutes from "./routes/CustomDomain.route.js";
import SubscriptionRoute from "./routes/Subscription.routes.js";
import SuperAdminSpecificUserDetailsRoute from "./routes/SuperAdmin.route.js";
import SupportRoute from "./routes/Support.route.js";
import LiveChatRoute from "./routes/LiveChat.route.js";
import CouponRoute from "./routes/Coupon.route.js";
import affiliateRoutes from "./routes/Referal/affiliate.routes.js";
import adminAffiliateRoutes from "./routes/Referal/adminAffiliate.routes.js";
import aiRoute from "./routes/ai.routes.js";
import pixabyImageRoutes from "./routes/pixabyImage.route.js";
import productRoutes from "./routes/Product.routes.js";
import ExportDatasRoute from "./routes/ExportDatas.route.js";
import ImportDatasRoute from "./routes/ImportDatas.route.js";
import paymentSettingsRoutes from "./routes/PaymentSetting.route.js";
import topNavbarSettingRoutes from "./routes/Dynamic_Template_Route/TopNavbar.route.js";

import { startCustomDomainCron } from "./cron/customDomain.cron.js";

// Chatbot
import chatRoutes from "./routes/chat.routes.js";
import chatAdminRoutes from "./routes/chatAdmin.routes.js";
import superAdminChatRoutes from "./routes/superAdminChat.routes.js";
import publicChatRoutes from "./routes/publicChat.routes.js";

import { registerChatSocket } from "./sockets/chat.socket.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 5001;
const app = express();
const httpServer = createServer(app);

// -----------------------------------------------------------------------------
// CORS / allowed origins
// -----------------------------------------------------------------------------

const normalizeOrigin = (value) => {
  if (!value) return null;

  try {
    return new URL(value.trim()).origin.toLowerCase();
  } catch {
    return null;
  }
};

const staticAllowedOrigins = new Set(
  [
    ...(process.env.FRONTEND_URL || "").split(","),
    ...(process.env.BACKEND_URL || "").split(","),
    ...(process.env.ALLOWED_ORIGINS || "").split(","),
  ]
    .map(normalizeOrigin)
    .filter(Boolean),
);

const allowedCustomDomains = new Set();

function isAllowedOrigin(origin) {
  // Requests without Origin are commonly server-to-server, curl, or health checks.
  if (!origin) return true;

  let parsed;

  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }

  const normalized = parsed.origin.toLowerCase();
  const hostname = parsed.hostname.toLowerCase();

  if (staticAllowedOrigins.has(normalized)) return true;

  // Main platform and its subdomains.
  if (
    hostname === "onlineshop4u.in" ||
    hostname === "www.onlineshop4u.in" ||
    hostname.endsWith(".onlineshop4u.in")
  ) {
    return true;
  }

  return allowedCustomDomains.has(hostname);
}

const corsOptions = {
  origin(origin, callback) {
    if (isAllowedOrigin(origin)) return callback(null, true);

    console.warn("[CORS] Rejected origin:", origin);
    return callback(new Error("Origin is not allowed by CORS"));
  },

  credentials: true,

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "x-tenant-host",
    "x-tenant-path",
    "x-chat-token", // Required for customer chat authentication
  ],
};

app.set("trust proxy", 1);
app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));
// -----------------------------------------------------------------------------
// Cache / custom domains
// -----------------------------------------------------------------------------

const shopCache = new NodeCache({
  stdTTL: 10 * 60,
  checkperiod: 120,
  useClones: false,
});

async function refreshAllowedCustomDomains() {
  try {
    const [shopDomains, activeDomains] = await Promise.all([
      ShopModel.find({
        customDomain: { $exists: true, $nin: [null, ""] },
        isCustomDomainEnabled: true,
      })
        .select("customDomain")
        .lean(),

      CustomDomainModel.find({
        customDomain: { $exists: true, $nin: [null, ""] },
        status: "active",
      })
        .select("customDomain")
        .lean(),
    ]);

    allowedCustomDomains.clear();

    for (const record of [...shopDomains, ...activeDomains]) {
      const domain = record.customDomain?.trim().toLowerCase();
      if (domain) allowedCustomDomains.add(domain);
    }

    console.log(`[Domains] Loaded ${allowedCustomDomains.size} custom domains`);
  } catch (error) {
    console.error("[Domains] Refresh failed:", error.message);
  }
}

// -----------------------------------------------------------------------------
// Core middleware
// -----------------------------------------------------------------------------

app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(cookieParser());

// Resolve custom-domain tenant safely. Do not let a DB lookup crash requests.
app.use(async (req, res, next) => {
  try {
    const hostname = (req.hostname || "").toLowerCase();

    if (
      !hostname ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.endsWith(".onlineshop4u.in")
    ) {
      return next();
    }

    const domain = await CustomDomainModel.findOne({
      customDomain: hostname,
      status: "active",
    })
      .select("shopUsername")
      .lean();

    if (domain?.shopUsername) {
      req.shopUsername = domain.shopUsername;
    }

    return next();
  } catch (error) {
    console.error("[Tenant middleware] Error:", error.message);
    return next();
  }
});

app.use(referralCapture);

// -----------------------------------------------------------------------------
// Health checks
// -----------------------------------------------------------------------------

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API server is running",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API server is running",
  });
});

// -----------------------------------------------------------------------------
// API routes
// -----------------------------------------------------------------------------

app.use("/api/auth", UserRouter);
app.use("/api/clientAuth", ClientAuthRoute);
app.use("/api/clients", clientsRoutes);
app.use("/api/shop", ShopRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/item", ItemRouter);
app.use("/api/products", productRoutes);
app.use("/api/allData", GetAllRoute);
app.use("/api/orders", OrderRoute);
app.use("/api/enquiry", EnquiryRoute);
app.use("/api/menu_template", MenuTemplateRoute);
app.use("/api/custom-domain", CustomDomainRoutes);
app.use("/api/subscription", SubscriptionRoute);
app.use("/api", paymentSettingsRoutes);
app.use("/api/super-admin", SuperAdminSpecificUserDetailsRoute);
app.use("/api/support", SupportRoute);
app.use("/api/chat", LiveChatRoute);
app.use("/api/coupons", CouponRoute);
app.use("/api/ai", aiRoute);
app.use("/api/image", pixabyImageRoutes);
app.use("/api/export", ExportDatasRoute);
app.use("/api/import", ImportDatasRoute);
app.use("/api/affiliate", affiliateRoutes);
app.use("/api/client/affiliate", adminAffiliateRoutes);
app.use("/api/theme", topNavbarSettingRoutes);

// Express routes
app.use("/api/chat", chatRoutes);
app.use("/api/admin/chat", chatAdminRoutes);
app.use("/api/superadmin/chat", superAdminChatRoutes);
app.use("/api/public-chat", publicChatRoutes);

app.get("/api/protected", ValidateToken, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

// -----------------------------------------------------------------------------
// Open Graph preview for social crawlers
// -----------------------------------------------------------------------------

const crawlerPattern =
  /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|LinkedInBot|MetaExternalAgent|MetaInspector/i;

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

app.use(async (req, res, next) => {
  try {
    if (req.path.startsWith("/api") || req.path.includes(".")) {
      return next();
    }

    const userAgent = req.get("user-agent") || "";
    if (!crawlerPattern.test(userAgent)) return next();

    const hostname = (req.hostname || "").toLowerCase();
    const pathAlias = req.path
      .replace(/^\/+|\/+$/g, "")
      .split("/")[0]
      .toLowerCase();
    const cacheKey = `og:${hostname}:${pathAlias || "root"}`;

    let shop = shopCache.get(cacheKey);

    if (!shop) {
      shop = await ShopModel.findOne({
        customDomain: hostname,
        isCustomDomainEnabled: true,
      }).lean();

      if (!shop && pathAlias) {
        shop = await ShopModel.findOne({
          shopUsername: pathAlias,
        }).lean();
      }

      if (shop) shopCache.set(cacheKey, shop);
    }

    // No matching shop: allow the normal SPA fallback to handle the request.
    if (!shop) return next();

    const protocol =
      req.get("x-forwarded-proto")?.split(",")[0] || req.protocol;

    const title = `${shop.shopName || "Online Store"} - ${
      shop.city || "Online Shopping"
    }`;

    const descriptionParts = [];
    if (shop.type) descriptionParts.push(`🛒 ${shop.type}`);
    if (shop.city) descriptionParts.push(`📍 ${shop.city}`);
    if (shop.deliveryPrice) {
      descriptionParts.push(`🚚 ₹${shop.deliveryPrice} Delivery`);
    }
    if (shop.freeDeliveryLimit) {
      descriptionParts.push(
        `🎁 Free Delivery Above ₹${shop.freeDeliveryLimit}`,
      );
    }

    const description =
      descriptionParts.join(" • ") ||
      "Fast delivery, great prices and easy online ordering.";

    let image =
      shop.banner?.[0]?.url ||
      shop.logo?.url ||
      "https://onlineshop4u.in/default-preview.png";

    if (image.startsWith("/")) {
      image = `${protocol}://${hostname}${image}`;
    }

    const isCustomDomain =
      shop.isCustomDomainEnabled &&
      shop.customDomain?.toLowerCase() === hostname;

    const pageUrl = isCustomDomain
      ? `${protocol}://${hostname}${req.path}`
      : `${protocol}://${hostname}/${shop.shopUsername}${req.path}`;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=600, s-maxage=600");

    return res.status(200).send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${escapeHtml(image)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:url" content="${escapeHtml(pageUrl)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="OnlineShop4U" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(image)}" />
</head>
<body></body>
</html>`);
  } catch (error) {
    console.error("[OG middleware] Error:", error);
    return next();
  }
});

// -----------------------------------------------------------------------------
// Socket.IO
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Socket.IO
// -----------------------------------------------------------------------------

const io = new Server(httpServer, {
  cors: corsOptions,
  transports: ["websocket", "polling"],
  pingInterval: 25000,
  pingTimeout: 20000,
  connectTimeout: 20000,
});

app.set("io", io);

// Authentication must verify the actual session/JWT before connection.
io.use(async (socket, next) => {
  try {
    // TODO: Verify the same JWT/session used by your Express authentication.
    // Set these values ONLY from verified authentication data:
    //
    // socket.data.clientId = verifiedClientId;
    // socket.data.shopId = verifiedShopId;

    next();
  } catch (error) {
    next(new Error("Unauthorized"));
  }
});
io.on("connection", (socket) => {
  console.log("🟢 SOCKET CONNECTED:", socket.id);

  socket.on("disconnect", (reason) => {
    console.log("🔴 SOCKET DISCONNECTED:", socket.id, reason);
  });
});
io.on("connection", (socket) => {
  console.log(`[Socket] Connected: ${socket.id}`);

  // Join only rooms authorized by verified server-side identity.
  if (socket.data.clientId) {
    socket.join(`orders_${String(socket.data.clientId)}`);
  }

  if (socket.data.shopId) {
    socket.join(`shop_${String(socket.data.shopId)}`);
  }

  socket.on("disconnect", (reason) => {
    console.log(`[Socket] Disconnected: ${socket.id} (${reason})`);
  });
});

// Register chat handlers on the existing Socket.IO instance
registerChatSocket(io);
// -----------------------------------------------------------------------------
// 404 / error handlers
// -----------------------------------------------------------------------------

app.use("/api", (req, res) => {
  res.status(404).json({
    success: false,
    message: `API route not found: ${req.method} ${req.originalUrl}`,
  });
});

const clientDistPath = path.resolve(__dirname, "../client/dist");

app.use(express.static(clientDistPath));

app.get(/^(?!\/api\/).*/, (req, res, next) => {
  res.sendFile(path.join(clientDistPath, "index.html"), (error) => {
    if (error) next(error);
  });
});

app.use((error, req, res, next) => {
  console.error("[Server error]", error);

  if (res.headersSent) return next(error);

  const statusCode = error.status || 500;

  return res.status(statusCode).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : error.message || "Internal server error",
  });
});

// -----------------------------------------------------------------------------
// Startup / graceful shutdown
// -----------------------------------------------------------------------------

let domainRefreshTimer;

async function startServer() {
  try {
    await connectDB();
    console.log("[Database] Connected");

    await refreshAllowedCustomDomains();

    domainRefreshTimer = setInterval(
      refreshAllowedCustomDomains,
      5 * 60 * 1000,
    );
    domainRefreshTimer.unref?.();

    // Start cron only after the database is ready.
    startCustomDomainCron(process.env.VPS_IPV4);

    httpServer.listen(PORT, "0.0.0.0", () => {
      console.log(`[Server] Listening on port ${PORT}`);
      console.log(`[Socket.IO] Ready on /socket.io/`);
    });
  } catch (error) {
    console.error("[Startup] Failed:", error);
    process.exit(1);
  }
}

async function shutdown(signal) {
  console.log(`[Server] ${signal} received. Shutting down...`);

  if (domainRefreshTimer) clearInterval(domainRefreshTimer);

  io.close(() => {
    httpServer.close(() => {
      console.log("[Server] HTTP server closed");
      process.exit(0);
    });
  });

  // Prevent a stuck shutdown if an external connection does not close.
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

startServer();

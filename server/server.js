// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import NodeCache from "node-cache";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { Server } from "socket.io";
import connectDB from "./Database/db.js";
import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
import ShopModel from "./models/Shop.model.js";
import { referralCapture } from "./middleware/referal.js";
import "./jobs/tempImageCleanup.job.js";
// === Routes ===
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
//Dynamic Template Style
import topNavbarSettingRoutes from "./routes/Dynamic_Template_Route/TopNavbar.route.js";
// === Path setup ===
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// === Load environment ===
dotenv.config();
const PORT = process.env.PORT || 5001;
// === Init app ===
const app = express();
const httpServer = createServer(app);
connectDB();
// === Dynamic custom domains cache ===
const allowedCustomDomains = new Set();
async function loadCustomDomains() {
  try {
    const shops = await ShopModel.find({ customDomain: { $ne: null } }).lean();
    allowedCustomDomains.clear();
    shops.forEach((shop) =>
      allowedCustomDomains.add(shop.customDomain.toLowerCase()),
    );
    console.log("✅ Loaded custom domains:", [...allowedCustomDomains]);
  } catch (err) {
    console.error("❌ Error loading custom domains:", err);
  }
}
await loadCustomDomains();
setInterval(loadCustomDomains, 5 * 60 * 1000);
// === Utility: check if origin is allowed ===
function isAllowedOrigin(origin) {
  if (!origin) return true; // server-to-server requests
  try {
    const url = new URL(origin);
    const hostLower = url.hostname.toLowerCase();

    const staticAllowed = new Set([
      (process.env.FRONTEND_URL || "").toLowerCase(),
      (process.env.BACKEND_URL || "").toLowerCase(),
    ]);

    // Match either full origin or hostname
    return (
      staticAllowed.has(origin.toLowerCase()) ||
      /^(?:.*\.)?onlineshop4u\.in$/.test(hostLower) ||
      allowedCustomDomains.has(hostLower)
    );
  } catch {
    return false;
  }
}
// const shopCache = new Map(); // key = hostname or username
const shopCache = new NodeCache({
  stdTTL: 600, // 10 minutes
  checkperiod: 120,
});

const CACHE_TTL = 10 * 60 * 1000; // 10 minutes

// setInterval(() => {
//   const now = Date.now();
//   for (const [key, value] of shopCache.entries()) {
//     if (value.expires < now) {
//       shopCache.delete(key);
//     }
//   }
// }, CACHE_TTL);

setInterval(() => {
  const keys = shopCache.keys();

  for (const key of keys) {
    const value = shopCache.get(key);

    if (value?.expires && value.expires < Date.now()) {
      shopCache.del(key);
    }
  }
}, CACHE_TTL);
// === Middlewares ===
// CORS FIRST
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || isAllowedOrigin(origin)) return callback(null, true);
      console.log("❌ Blocked by CORS:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);
app.use(async (req, res, next) => {
  const host = req.hostname.toLowerCase();

  const domain = await CustomDomainModel.findOne({
    customDomain: host,
    status: "active",
  });

  if (domain) {
    req.shopUsername = domain.shopUsername;
  }

  next();
});
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));
app.use(cookieParser());
// app.set("trust proxy", 1);
app.set("trust proxy", true);
app.use(referralCapture);
// === API Routes ===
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
// Dynamic Routes
app.use("/api/theme", topNavbarSettingRoutes);
app.get("/api/protected", ValidateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

//OG Middleware
// app.use(async (req, res, next) => {
//   try {
//     console.log("OG CHECK:", req.hostname, req.path);
//     if (req.path.startsWith("/api")) return next();
//     if (req.path.includes(".")) return next();

//     const userAgent = req.get("User-Agent") || "";
//     // const isCrawler =
//     //   /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|LinkedInBot/i.test(
//     //     userAgent,
//     //   );
// const isCrawler =
//   /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|LinkedInBot|MetaExternalAgent|MetaInspector/i.test(
//     userAgent
//   );
//     if (!isCrawler) return next();

//     const hostname = req.hostname.toLowerCase();

//     const pathAlias = req.path
//       .replace(/^\/+|\/+$/g, "")
//       .split("/")[0]
//       .toLowerCase();
//     if (!pathAlias) return next();
//     const cacheKey = `${hostname}-${pathAlias}`;
//     const CACHE_TTL = 10 * 60 * 1000;

//     let shop;
//     let cached = shopCache.get(cacheKey);

//     if (cached && cached.expires > Date.now()) {
//       shop = cached.data;
//     } else {
//       shopCache.delete(cacheKey);

//       shop = await ShopModel.findOne({
//         customDomain: hostname,
//         isCustomDomainEnabled: true,
//       }).lean();
//       console.log("Shop Data " + shop);
//       if (!shop && pathAlias) {
//         shop = await ShopModel.findOne({
//           shopUsername: pathAlias,
//         }).lean();
//         console.log("Shop Data " + shop);
//       }

//       if (shop) {
//         shopCache.set(cacheKey, {
//           data: shop,
//           expires: Date.now() + CACHE_TTL,
//         });
//       }
//     }

//     if (!shop) return next();

//     const escape = (str = "") =>
//       str
//         .replace(/&/g, "&amp;")
//         .replace(/</g, "&lt;")
//         .replace(/>/g, "&gt;")
//         .replace(/"/g, "&quot;")
//         .replace(/'/g, "&#39;");

//     const image =
//       shop.banner?.[0]?.url ||
//       shop.logo?.url ||
//       "https://onlineshop4u.in/default-preview.png";
//     const buildDescription = (shop) => {
//       const parts = [];

//       if (shop.type) parts.push(`🛒 ${shop.type}`);
//       if (shop.city) parts.push(`📍 ${shop.city}`);
//       if (shop.deliveryPrice) parts.push(`🚚 Delivery ₹${shop.deliveryPrice}`);
//       if (shop.freeDeliveryLimit)
//         parts.push(`💰 Free Delivery Above ₹${shop.freeDeliveryLimit}`);

//       return parts.join(" | ");
//     };
//     const protocol =
//       req.headers["x-forwarded-proto"]?.split(",")[0] || req.protocol;

//     const fullUrl =
//       shop.isCustomDomainEnabled && shop.customDomain === hostname
//         ? `${protocol}://${hostname}`
//         : `${protocol}://${hostname}/${shop.shopUsername}`;

//     res.set("Content-Type", "text/html");
//     res.set("Cache-Control", "public, max-age=600");

//     const title = `${shop.shopName} – ${shop.city || "Online Store"}`;

//     const dynamicDescription = buildDescription(shop);

//     return res.send(`
//   <!DOCTYPE html>
//   <html>
//   <head>
//     <meta charset="UTF-8" />
//     <meta property="og:title" content="${escape(title)}" />
//     <meta property="og:description" content="${escape(dynamicDescription)}" />
//     <meta property="og:image" content="${escape(image)}" />
//     <meta property="og:image:width" content="1200" />
//     <meta property="og:image:height" content="630" />
//     <meta property="og:url" content="${escape(fullUrl)}" />
//     <meta property="og:type" content="website" />
//     <meta property="og:site_name" content="OnlineShop4U.in" />
//     <meta name="twitter:card" content="summary_large_image" />
//   </head>
//   <body></body>
//   </html>
// `);
//   } catch (err) {
//     console.error("OG Middleware Error:", err);
//     next();
//   }
// });

app.use(async (req, res, next) => {
  try {
    // Skip APIs and static files
    if (req.path.startsWith("/api")) return next();
    if (req.path.includes(".")) return next();

    const userAgent = req.get("user-agent") || "";

    const isCrawler =
      /WhatsApp|facebookexternalhit|Facebot|Twitterbot|TelegramBot|Slackbot|LinkedInBot|MetaExternalAgent|MetaInspector/i.test(
        userAgent,
      );

    if (!isCrawler) return next();

    const hostname = req.hostname.toLowerCase();

    const pathAlias = req.path
      .replace(/^\/+|\/+$/g, "")
      .split("/")[0]
      .toLowerCase();

    const cacheKey = `${hostname}-${pathAlias || "root"}`;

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

      if (shop) {
        shopCache.set(cacheKey, shop);
      }
    }

    const protocol =
      req.headers["x-forwarded-proto"]?.split(",")[0] || req.protocol;

    const escapeHtml = (text = "") =>
      text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    // Image
    let image =
      // shop.banner?.[0]?.url ||
      shop.logo?.url || "https://onlineshop4u.in/default-preview.png";

    if (!image.startsWith("http")) {
      image = `${protocol}://${hostname}${image}`;
    }

    // Description
    const descriptionParts = [];
    const parts = [];
    if (shop.type) parts.push(`🛒 ${shop.type}`);
    if (shop.city) parts.push(`📍 ${shop.city}`);
    if (shop.deliveryPrice) parts.push(`🚚 ₹${shop.deliveryPrice} Delivery`);
    if (shop.freeDeliveryLimit)
      parts.push(`🎁 Free Above ₹${shop.freeDeliveryLimit}`);

    const description =
      parts.join("  •  ") || "🛍️ Fast Delivery • Best Prices • Easy Ordering";
    const title = `${shop.shopName} - ${shop.city || "Online Store"}`;

    const fullUrl =
      shop.isCustomDomainEnabled &&
      shop.customDomain?.toLowerCase() === hostname
        ? `${protocol}://${hostname}`
        : `${protocol}://${hostname}/${shop.shopUsername}`;

    console.log("OG Preview:", {
      hostname,
      path: req.path,
      title,
      image,
    });

    res.setHeader("Content-Type", "text/html");
    res.setHeader("Cache-Control", "public, max-age=600, s-maxage=600");

    return res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>

<title>${escapeHtml(title)}</title>

<meta property="og:title" content="${escapeHtml(title)}"/>
<meta property="og:description" content="${escapeHtml(description)}"/>
<meta property="og:image" content="${escapeHtml(image)}"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:type" content="image/jpeg"/>
<meta property="og:url" content="${escapeHtml(fullUrl)}"/>
<meta property="og:type" content="website"/>
<meta property="og:site_name" content="OnlineShop4U"/>

<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:title" content="${escapeHtml(title)}"/>
<meta name="twitter:description" content="${escapeHtml(description)}"/>
<meta name="twitter:image" content="${escapeHtml(image)}"/>

</head>
<body></body>
</html>
`);
  } catch (error) {
    console.error("OG Middleware Error:", error);
    next();
  }
});
const io = new Server(httpServer, {
  cors: {
    origin: (origin, callback) => {
      if (!origin || isAllowedOrigin(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS not allowed"));
      }
    },
    credentials: true,
  },
  transports: ["websocket", "polling"],
});
app.set("io", io);
// === Socket.IO Events ===
io.on("connection", (socket) => {
  console.log("🔌 Client connected:", socket.id);

  /* ---------- ORDER ROOM ---------- */

  socket.on("joinOrderRoom", (clientId) => {
    if (!clientId) return;
    socket.join(clientId);
    console.log(`Client joined order room: ${clientId}`);
  });

  /* ---------- SHOP ADMIN ROOM ---------- */

  socket.on("joinShopRoom", (shopId) => {
    if (!shopId) return;
    socket.join(shopId);
    console.log(`Admin joined shop room: ${shopId}`);
  });

  /* ---------- CHAT ---------- */

  socket.on("chatMessage", (msg) => {
    io.emit("chatMessage", msg);
  });

  /* ---------- SUPPORT CHAT ---------- */

  socket.on("client:message", (payload) => {
    io.to(payload.room).emit("support:message", payload);
  });

  socket.on("support:message", (payload) => {
    io.to(payload.room).emit("support:message", payload);
  });

  socket.on("client:typing", ({ userId, room }) => {
    io.to(room).emit("support:typing", { userId });
  });

  socket.on("support:typing", ({ userId, room }) => {
    io.to(room).emit("support:typing", { userId });
  });

  socket.on("disconnect", () => {
    console.log("❌ Client disconnected:", socket.id);
  });
});
// === Start Cron ===
import { startCustomDomainCron } from "./cron/customDomain.cron.js";
import CustomDomainModel from "./models/CustomDomain.model.js";
startCustomDomainCron(process.env.VPS_IPV4);
app.use(express.static(path.join(__dirname, "..", "client", "dist")));
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "..", "client", "dist", "index.html"));
});
// === Start Server ===
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

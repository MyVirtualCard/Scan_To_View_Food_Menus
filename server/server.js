// // server.js
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import path from "path";
// import { fileURLToPath } from "url";
// import { createServer } from "http";
// import { Server } from "socket.io";
// import { startCustomDomainCron } from "./cron/customDomain.cron.js";
// import connectDB from "./Database/db.js";
// import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
// import ShopModel from "./models/Shop.model.js";
// import { referralCapture } from "./middleware/referal.js";

// // === Routes ===
// import UserRouter from "./routes/UserAuth.route.js";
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
// import ClientAuthRoute from './routes/ClientsAuth.route.js'
// import clientsRoutes from "./routes/Clients.route.js";

// // === Path setup ===
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // === Load environment ===
// dotenv.config();
// const PORT = process.env.PORT || 5001;

// // === Init app ===
// const app = express();
// connectDB();

// // === Allowed Origins ===
// const allowedOrigins = new Set(
//   [
//     "http://localhost:5173",
//     process.env.BACKEND_URL || "",
//     process.env.FRONTEND_URL || "",
//   ]
//     .filter(Boolean)
//     .map((url) => url.toLowerCase())
// );

// // === Dynamic custom domains cache ===
// const allowedCustomDomains = new Set();
// async function loadCustomDomains() {
//   try {
//     const shops = await ShopModel.find({ customDomain: { $ne: null } }).lean();
//     allowedCustomDomains.clear();
//     shops.forEach((shop) =>
//       allowedCustomDomains.add(shop.customDomain.toLowerCase())
//     );
//     console.log("✅ Loaded custom domains:", [...allowedCustomDomains]);
//   } catch (err) {
//     console.error("❌ Error loading custom domains:", err);
//   }
// }
// await loadCustomDomains();
// setInterval(loadCustomDomains, 5 * 60 * 1000);

// // === Middlewares ===
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());
// app.use(referralCapture);
// app.use((req, res, next) => {
//   res.set("Cache-Control", "no-store");
//   next();
// });

// // Express CORS
// app.use(
//   cors({
//     origin: async (origin, callback) => {
//       if (!origin) return callback(null, true);
//       try {
//         const { hostname } = new URL(origin);
//         const hostLower = hostname.toLowerCase();

//         if (allowedOrigins.has(origin.toLowerCase()))
//           return callback(null, true);
//         if (/^(?:.*\.)?onlineshop4u\.in$/.test(hostLower))
//           return callback(null, true);
//         if (allowedCustomDomains.has(hostLower))
//           return callback(null, true);

//         const shop = await ShopModel.findOne({ customDomain: hostLower }).lean();
//         if (shop) {
//           allowedCustomDomains.add(hostLower);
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

// // === API Routes ===
// app.use("/api/auth", UserRouter);
// app.use("/api/clientAuth", ClientAuthRoute);
// app.use("/api/clients", clientsRoutes);
// app.use("/api/shop", ShopRouter);
// app.use("/api/category", CategoryRouter);
// app.use("/api/item", ItemRouter);
// app.use("/api/products", productRoutes);
// app.use("/api/alldata", GetAllRoute);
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

// app.get("/api/protected", ValidateToken, (req, res) => {
//   res.json({ success: true, user: req.user });
// });

// // === Serve Frontend ===
// const clientDist = path.join(__dirname, "..", "client", "dist");
// app.use(express.static(clientDist));
// app.get(/^\/(?!api).*/, (req, res) => {
//   res.sendFile(path.join(clientDist, "index.html"));
// });

// // === HTTP + Socket.IO ===
// const httpServer = createServer(app);

// const io = new Server(httpServer, {
//   cors: {
//     origin: (origin, callback) => {
//       if (!origin) return callback(null, true);
//       try {
//         const { hostname } = new URL(origin);
//         const hostLower = hostname.toLowerCase();

//         if (allowedOrigins.has(origin.toLowerCase()))
//           return callback(null, true);
//         if (/^(?:.*\.)?onlineshop4u\.in$/.test(hostLower))
//           return callback(null, true);
//         if (allowedCustomDomains.has(hostLower))
//           return callback(null, true);

//         return callback(new Error("CORS not allowed"), false);
//       } catch {
//         return callback(new Error("Invalid origin"), false);
//       }
//     },
//     credentials: true,
//   },
// });

// // === Socket.IO Events (one block only) ===
// io.on("connection", (socket) => {
//   console.log("🔌 A user connected:", socket.id);

//   socket.on("disconnect", () => {
//     console.log("❌ User disconnected:", socket.id);
//   });

//   // Broadcast chat
//   socket.on("chatMessage", (msg) => {
//     console.log("💬 Message received:", msg);
//     io.emit("chatMessage", msg);
//   });

//   // Rooms
//   socket.on("join", ({ room }) => {
//     if (room) socket.join(room);
//   });

//   // Client events
//   socket.on("client:message", (payload) => {
//     io.to(payload.room).emit("support:message", payload);
//   });
//   socket.on("client:typing", ({ userId, room }) => {
//     io.to(room).emit("support:typing", { userId });
//   });

//   // Support events
//   socket.on("support:message", (payload) => {
//     io.to(payload.room).emit("support:message", payload);
//   });
//   socket.on("support:typing", ({ userId, room }) => {
//     io.to(room).emit("support:typing", { userId });
//   });
// });

// // === Start Cron ===
// startCustomDomainCron(process.env.VPS_IPV4);

// // === Start Server ===
// httpServer.listen(PORT, () => {
//   console.log(`✅ Server + Socket.IO running on port ${PORT}`);
// });



//.....................................................................................

// server.js
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import path from "path";
// import { fileURLToPath } from "url";
// import { createServer } from "http";
// import { Server } from "socket.io";

// import connectDB from "./Database/db.js";
// import { startCustomDomainCron } from "./cron/customDomain.cron.js";
// import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
// import { referralCapture } from "./middleware/referal.js";
// import ShopModel from "./models/Shop.model.js";

// // === Routes ===
// import UserRouter from "./routes/UserAuth.route.js";
// import ShopRouter from "./routes/Shop.route.js";
// import CategoryRouter from "./routes/Category.route.js";
// import ItemRouter from "./routes/Item.route.js";
// import GetAllRoute from "./routes/GetAllData.route.js";
// import OrderRoute from "./routes/Orders.route.js";
// import EnquiryRoute from "./routes/Enquiry.route.js";
// import MenuTemplateRoute from "./routes/Template.route.js";
// import CustomDomainRoutes from "./routes/CustomDomain.route.js";
// import SubscriptionRoute from "./routes/Subscription.routes.js";
// import paymentSettingsRoutes from "./routes/PaymentSetting.route.js";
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
// import ClientAuthRoute from "./routes/ClientsAuth.route.js";
// import clientsRoutes from "./routes/Clients.route.js";

// // === Setup ===
// dotenv.config();
// const PORT = process.env.PORT || 5001;
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// connectDB();

// // === Allowed Origins (static) ===
// const allowedOrigins = new Set(
//   [
//     "https://onlineshop4u.in",
//     "http://localhost:5173",
//     process.env.BACKEND_URL,
//     process.env.FRONTEND_URL,
//   ].filter(Boolean).map((url) => url.toLowerCase())
// );

// // === Dynamic Custom Domains Cache ===
// const allowedCustomDomains = new Set();
// async function loadCustomDomains() {
//   try {
//     const shops = await ShopModel.find({ customDomain: { $ne: null } }).lean();
//     allowedCustomDomains.clear();
//     shops.forEach((s) => allowedCustomDomains.add(s.customDomain.toLowerCase()));
//     console.log("✅ Custom domains loaded:", [...allowedCustomDomains]);
//   } catch (err) {
//     console.error("❌ Error loading custom domains:", err.message);
//   }
// }
// await loadCustomDomains();
// setInterval(loadCustomDomains, 5 * 60 * 1000);

// // === Middlewares ===
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());
// app.use(referralCapture);

// // Prevent caching on API responses
// app.use((req, res, next) => {
//   res.set("Cache-Control", "no-store");
//   next();
// });

// // === CORS Middleware ===
// app.use(
//   cors({
//     origin: async (origin, callback) => {
//       if (!origin) return callback(null, true);
//       try {
//         const { hostname } = new URL(origin);
//         const hostLower = hostname.toLowerCase();

//         if (allowedOrigins.has(origin.toLowerCase())) return callback(null, true);
//         if (/^(?:.*\.)?onlineshop4u\.in$/.test(hostLower)) return callback(null, true);
//         if (allowedCustomDomains.has(hostLower)) return callback(null, true);

//         // Check DB fallback
//         const shop = await ShopModel.findOne({ customDomain: hostLower }).lean();
//         if (shop) {
//           allowedCustomDomains.add(hostLower);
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

// // === API Routes ===
// app.use("/api/auth", UserRouter);
// app.use("/api/clientAuth", ClientAuthRoute);
// app.use("/api/clients", clientsRoutes);
// app.use("/api/shop", ShopRouter);
// app.use("/api/category", CategoryRouter);
// app.use("/api/item", ItemRouter);
// app.use("/api/products", productRoutes);
// app.use("/api/alldata", GetAllRoute);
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

// app.get("/api/protected", ValidateToken, (req, res) => {
//   res.json({ success: true, user: req.user });
// });

// // === Serve Frontend ===
// const clientDist = path.join(__dirname, "..", "client", "dist");
// app.use(express.static(clientDist));
// app.get(/^\/(?!api).*/, (req, res) => {
//   res.sendFile(path.join(clientDist, "index.html"));
// });

// // === HTTP + Socket.IO Setup ===
// const httpServer = createServer(app);
// // const io = new Server(httpServer, {
// //   cors: {
// //     origin: [
// //       "https://onlineshop4u.in",
// //       "http://localhost:5173",
// //       process.env.FRONTEND_URL,
// //     ].filter(Boolean),
// //     credentials: true,
// //   },
// // });

// const io = new Server(httpServer, {
//   cors: {
//     origin: (origin, callback) => {
//       if (!origin) return callback(null, true); // allow server-to-server

//       const hostname = new URL(origin).hostname.toLowerCase();

//       if (
//         allowedOrigins.has(origin.toLowerCase()) ||
//         allowedCustomDomains.has(hostname)
//       ) {
//         return callback(null, true);
//       }

//       return callback(new Error("CORS not allowed"));
//     },
//     credentials: true,
//   },
// });

// // Attach io to requests (so controllers can emit)
// app.use((req, res, next) => {
//   req.io = io;
//   next();
// });

// // === Socket.IO Events ===
// io.on("connection", (socket) => {
//   console.log("🔌 User connected:", socket.id);

//   // Join a personal room (userId or clientId)
//   socket.on("join", ({ room }) => {
//     if (room) {
//       socket.join(room);
//       console.log(`✅ User joined room: ${room}`);
//     }
//   });

//   // Chat: client → support
//   socket.on("client:message", (payload) => {
//     io.to(payload.room).emit("support:message", payload);
//   });
//   socket.on("client:typing", ({ userId, room }) => {
//     io.to(room).emit("support:typing", { userId });
//   });

//   // Chat: support → client
//   socket.on("support:message", (payload) => {
//     io.to(payload.room).emit("support:message", payload);
//   });
//   socket.on("support:typing", ({ userId, room }) => {
//     io.to(room).emit("support:typing", { userId });
//   });

//   // Disconnect
//   socket.on("disconnect", () => {
//     console.log("❌ User disconnected:", socket.id);
//   });
// });

// // === Start Cron Jobs ===
// startCustomDomainCron(process.env.VPS_IPV4);

// // === Start Server ===
// httpServer.listen(PORT, () => {
//   console.log(`✅ Server + Socket.IO running on port ${PORT}`);
// });


//...........................................................................



// server.js
// === Imports ===
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import path from "path";
// import { fileURLToPath } from "url";
// import { createServer } from "http";
// import { Server } from "socket.io";

// import connectDB from "./Database/db.js";
// import { startCustomDomainCron } from "./cron/customDomain.cron.js";
// import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
// import { referralCapture } from "./middleware/referal.js";
// import ShopModel from "./models/Shop.model.js";

// // === Routes ===
// import UserRouter from "./routes/UserAuth.route.js";
// import ShopRouter from "./routes/Shop.route.js";
// import CategoryRouter from "./routes/Category.route.js";
// import ItemRouter from "./routes/Item.route.js";
// import GetAllRoute from "./routes/GetAllData.route.js";
// import OrderRoute from "./routes/Orders.route.js";
// import EnquiryRoute from "./routes/Enquiry.route.js";
// import MenuTemplateRoute from "./routes/Template.route.js";
// import CustomDomainRoutes from "./routes/CustomDomain.route.js";
// import SubscriptionRoute from "./routes/Subscription.routes.js";
// import paymentSettingsRoutes from "./routes/PaymentSetting.route.js";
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
// import ClientAuthRoute from "./routes/ClientsAuth.route.js";
// import clientsRoutes from "./routes/Clients.route.js";

// // === Setup ===
// dotenv.config();
// const PORT = process.env.PORT || 5001;
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// connectDB();

// // === Allowed Origins (static + env) ===
// const allowedOrigins = new Set(
//   [
//     "https://onlineshop4u.in",
//     "https://www.onlineshop4u.in",
//     "http://localhost:5173",
//     process.env.BACKEND_URL,
//     process.env.FRONTEND_URL,
//   ]
//     .filter(Boolean)
//     .map((url) => url.toLowerCase())
// );

// // === Dynamic Custom Domains ===
// const allowedCustomDomains = new Set();
// async function loadCustomDomains() {
//   try {
//     const shops = await ShopModel.find({ customDomain: { $ne: null } }).lean();
//     allowedCustomDomains.clear();
//     shops.forEach((s) =>
//       allowedCustomDomains.add(s.customDomain.toLowerCase())
//     );
//     console.log("✅ Custom domains loaded:", allowedCustomDomains.size);
//   } catch (err) {
//     console.error("❌ Error loading custom domains:", err.message);
//   }
// }
// loadCustomDomains();
// setInterval(loadCustomDomains, 5 * 60 * 1000);

// // === Centralized CORS Check ===
// const corsOptionsDelegate = (origin, callback) => {
//   if (!origin) return callback(null, true);

//   try {
//     const { hostname } = new URL(origin);
//     const hostLower = hostname.toLowerCase();

//     if (allowedOrigins.has(origin.toLowerCase())) return callback(null, true);
//     if (/^(?:.*\.)?onlineshop4u\.in$/.test(hostLower)) return callback(null, true);
//     if (allowedCustomDomains.has(hostLower)) return callback(null, true);

//     // Fallback async DB check
//     ShopModel.findOne({ customDomain: hostLower })
//       .lean()
//       .then((shop) => {
//         if (shop) {
//           allowedCustomDomains.add(hostLower);
//           return callback(null, true);
//         }
//         return callback(new Error("CORS not allowed"));
//       })
//       .catch(() => callback(new Error("CORS check failed")));
//   } catch {
//     return callback(new Error("CORS parse error"));
//   }
// };

// // === Middlewares ===
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());
// app.use(referralCapture);

// // Prevent caching ONLY on API
// app.use("/api", (req, res, next) => {
//   res.set("Cache-Control", "no-store");
//   next();
// });

// // Apply CORS globally
// app.use(cors({ origin: corsOptionsDelegate, credentials: true }));

// // === API Routes ===
// app.use("/api/auth", UserRouter);
// app.use("/api/clientAuth", ClientAuthRoute);
// app.use("/api/clients", clientsRoutes);
// app.use("/api/shop", ShopRouter);
// app.use("/api/category", CategoryRouter);
// app.use("/api/item", ItemRouter);
// app.use("/api/products", productRoutes);
// app.use("/api/alldata", GetAllRoute);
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

// app.get("/api/protected", ValidateToken, (req, res) => {
//   res.json({ success: true, user: req.user });
// });

// // === Serve Frontend ===
// const clientDist = path.join(__dirname, "..", "client", "dist");
// app.use(express.static(clientDist));
// app.get(/^\/(?!api).*/, (req, res) => {
//   res.sendFile(path.join(clientDist, "index.html"));
// });

// // === HTTP + Socket.IO Setup ===
// const httpServer = createServer(app);
// const io = new Server(httpServer, {
//   cors: { origin: corsOptionsDelegate, credentials: true },
// });

// io.on("connection", (socket) => {
//   console.log("⚡ Client connected:", socket.id);
//   socket.on("disconnect", () => {
//     console.log("❌ Client disconnected:", socket.id);
//   });
// });

// // Attach io to requests (so controllers can emit)
// app.use((req, res, next) => {
//   req.io = io;
//   next();
// });

// // === Error Handler ===
// app.use((err, req, res, next) => {
//   console.error("❌ Server error:", err.stack || err);
//   res.status(500).json({ success: false, message: "Internal Server Error" });
// });

// // === Start Cron Jobs ===
// startCustomDomainCron(process.env.VPS_IPV4 || "");

// // === Start Server ===
// httpServer.listen(PORT, () => {
//   console.log(`✅ Server + Socket.IO running on port ${PORT}`);
// });




//..........................................................................

// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { Server } from "socket.io";
import { startCustomDomainCron } from "./cron/customDomain.cron.js";
import connectDB from "./Database/db.js";
import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
import ShopModel from "./models/Shop.model.js";
import { referralCapture } from "./middleware/referal.js";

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
import ClientAuthRoute from "./routes/ClientsAuth.route.js";
import clientsRoutes from "./routes/Clients.route.js";

// === Path setup ===
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// === Load environment ===
dotenv.config();
const PORT = process.env.PORT || 5001;

// === Init app ===
const app = express();
connectDB();

// === Allowed Origins ===
const allowedOrigins = new Set(
  [
    process.env.BACKEND_URL || "",
    process.env.FRONTEND_URL || "",
  ]
    .filter(Boolean)
    .map((url) => url.toLowerCase())
);

// === Dynamic custom domains cache ===
const allowedCustomDomains = new Set();
async function loadCustomDomains() {
  try {
    const shops = await ShopModel.find({ customDomain: { $ne: null } }).lean();
    allowedCustomDomains.clear();
    shops.forEach((shop) =>
      allowedCustomDomains.add(shop.customDomain.toLowerCase())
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
  if (!origin) return true; // server-to-server or curl requests
  try {
    const { hostname, origin: fullOrigin } = new URL(origin);
    const hostLower = hostname.toLowerCase();
    const originLower = fullOrigin.toLowerCase();

    if (allowedOrigins.has(originLower)) return true;
    if (/^(?:.*\.)?onlineshop4u\.in$/.test(hostLower)) return true;
    if (allowedCustomDomains.has(hostLower)) return true;

    return false;
  } catch {
    return false;
  }
}

// === Middlewares ===
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(referralCapture);
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

// Express CORS
app.use(
  cors({
    origin: (origin, callback) => {
      if (isAllowedOrigin(origin)) return callback(null, true);
      return callback(new Error("CORS not allowed"), false);
    },
    credentials: true,
  })
);

// === API Routes ===
app.use("/api/auth", UserRouter);
app.use("/api/clientAuth", ClientAuthRoute);
app.use("/api/clients", clientsRoutes);
app.use("/api/shop", ShopRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/item", ItemRouter);
app.use("/api/products", productRoutes);
app.use("/api/alldata", GetAllRoute);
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

app.get("/api/protected", ValidateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

// === Serve Frontend ===
const clientDist = path.join(__dirname, "..", "client", "dist");
app.use(express.static(clientDist));
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(clientDist, "index.html"));
});

// === HTTP + Socket.IO ===
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: (origin, callback) => {
      if (isAllowedOrigin(origin)) return callback(null, true);
      return callback(new Error("CORS not allowed"), false);
    },
    credentials: true,
  },
});

// === Socket.IO Events ===
io.on("connection", (socket) => {
  console.log("🔌 A user connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });

  // Broadcast chat
  socket.on("chatMessage", (msg) => {
    console.log("💬 Message received:", msg);
    io.emit("chatMessage", msg);
  });

  // Rooms
  socket.on("join", ({ room }) => {
    if (room) socket.join(room);
  });

  // Client events
  socket.on("client:message", (payload) => {
    io.to(payload.room).emit("support:message", payload);
  });
  socket.on("client:typing", ({ userId, room }) => {
    io.to(room).emit("support:typing", { userId });
  });

  // Support events
  socket.on("support:message", (payload) => {
    io.to(payload.room).emit("support:message", payload);
  });
  socket.on("support:typing", ({ userId, room }) => {
    io.to(room).emit("support:typing", { userId });
  });
});

// === Start Cron ===
startCustomDomainCron(process.env.VPS_IPV4);

// === Start Server ===
httpServer.listen(PORT, () => {
  console.log(`✅ Server + Socket.IO running on port ${PORT}`);
});

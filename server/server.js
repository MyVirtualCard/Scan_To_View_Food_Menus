// // server.js
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import cookieParser from "cookie-parser";
// import path from "path";
// import { fileURLToPath } from "url";
// import { startCustomDomainCron } from "./cron/customDomain.cron.js";
// import connectDB from "./Database/db.js";
// import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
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

// //Super Admin

// import SuperAdminSpecificUserDetailsRoute from "./routes/SuperAdmin.route.js";

// //support
// import SupportRoute from "./routes/Support.route.js";
// import LiveChatRoute from "./routes/LiveChat.route.js";

// // === Path setup ===
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// // === Load environment ===
// dotenv.config();
// const PORT = process.env.PORT || 5000;

// // === Init app ===
// const app = express();
// connectDB();

// // === Allowed Origins ===
// const allowedOrigins = new Set(
//   [
//     "https://onlineshop4u.in",
//     "http://localhost:5173",
//     process.env.BACKEND_URL || "",
//     process.env.FRONTEND_URL || "",
//   ]
//     .filter(Boolean)
//     .map((url) => url.toLowerCase())
// );

// // === Dynamic custom domains cache ===
// const allowedCustomDomains = new Set();

// // Load from DB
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

// // Load at startup
// await loadCustomDomains();

// // Refresh every 5 minutes
// setInterval(loadCustomDomains, 5 * 60 * 1000);

// // === Middlewares ===
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());
// app.use((req, res, next) => {
//   res.set("Cache-Control", "no-store");
//   next();
// });
// // === CORS Middleware (Single Point) ===
// app.use(
//   cors({
//     origin: async (origin, callback) => {
//       if (!origin) return callback(null, true); // Allow server-to-server

//       try {
//         const { hostname } = new URL(origin);
//         const hostLower = hostname.toLowerCase();

//         // Allow static origins
//         if (allowedOrigins.has(origin.toLowerCase())) {
//           return callback(null, true);
//         }

//         // Allow *.onlineshop4u.in (subdomains + root)
//         if (/^(?:.*\.)?onlineshop4u\.in$/.test(hostLower)) {
//           return callback(null, true);
//         }

//         // Allow cached custom domains
//         if (allowedCustomDomains.has(hostLower)) {
//           return callback(null, true);
//         }

//         // Check DB if not cached
//         const shop = await ShopModel.findOne({
//           customDomain: hostLower,
//         }).lean();
//         if (shop) {
//           allowedCustomDomains.add(hostLower); // cache for next time
//           return callback(null, true);
//         }

//         // Reject if not found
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
// app.use("/api/shop", ShopRouter);
// app.use("/api/category", CategoryRouter);
// app.use("/api/item", ItemRouter);
// app.use("/api/alldata", GetAllRoute);
// app.use("/api/orders", OrderRoute);
// app.use("/api/enquiry", EnquiryRoute);
// app.use("/api/menu_template", MenuTemplateRoute);
// app.use("/api/custom-domain", CustomDomainRoutes);
// app.use("/api/subscription", SubscriptionRoute);
// app.use("/api/super-admin", SuperAdminSpecificUserDetailsRoute);
// app.use("/api/support", SupportRoute);
// app.use("/api/chat", LiveChatRoute);
// // Example protected route
// app.get("/api/protected", ValidateToken, (req, res) => {
//   res.json({ success: true, user: req.user });
// });

// // === Serve Frontend (React SPA) ===
// const clientDist = path.join(__dirname, "..", "client", "dist");
// app.use(express.static(clientDist));

// app.get(/^\/(?!api).*/, (req, res) => {
//   res.sendFile(path.join(clientDist, "index.html"));
// });
// // start cron with your VPS IP
// startCustomDomainCron(process.env.VPS_IPV4); // replace with your server IP
// // === Start Server ===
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
import { createServer } from "http"; // ✅ for Socket.IO
import { Server } from "socket.io"; // ✅ Socket.IO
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
import aiRoute from './routes/ai.routes.js'
import pixabyImageRoutes from "./routes/pixabyImage.route.js";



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
    "https://onlineshop4u.in",
    "http://localhost:5173",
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

// === Middlewares ===
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(referralCapture);
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});
app.use(
  cors({
    origin: async (origin, callback) => {
      if (!origin) return callback(null, true);
      try {
        const { hostname } = new URL(origin);
        const hostLower = hostname.toLowerCase();

        if (allowedOrigins.has(origin.toLowerCase()))
          return callback(null, true);
        if (/^(?:.*\.)?onlineshop4u\.in$/.test(hostLower))
          return callback(null, true);
        if (allowedCustomDomains.has(hostLower)) return callback(null, true);

        const shop = await ShopModel.findOne({
          customDomain: hostLower,
        }).lean();
        if (shop) {
          allowedCustomDomains.add(hostLower);
          return callback(null, true);
        }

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
app.use("/api/subscription", SubscriptionRoute);
app.use("/api/super-admin", SuperAdminSpecificUserDetailsRoute);
app.use("/api/support", SupportRoute);
app.use("/api/chat", LiveChatRoute);
app.use("/api/coupons", CouponRoute);
app.use("/api/ai", aiRoute);
app.use("/api/image", pixabyImageRoutes);
//referal
// server.js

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
    origin: [
      "https://onlineshop4u.in",
      "http://localhost:5173",
      process.env.FRONTEND_URL || "",
    ].filter(Boolean),
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("🔌 A user connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);
  });

  // Example event
  socket.on("chatMessage", (msg) => {
    console.log("💬 Message received:", msg);
    io.emit("chatMessage", msg); // broadcast
  });
});
// server.js (or wherever you init socket.io)
io.on("connection", (socket) => {
  // join personal room
  socket.on("join", ({ room }) => {
    if (room) socket.join(room);
  });

  // client sends a message
  socket.on("client:message", (payload) => {
    // relay to support dashboard & echo back to this user's room
    io.to(payload.room).emit("support:message", payload);
  });

  // client typing -> tell support (and optionally the user’s room so you can test)
  socket.on("client:typing", ({ userId, room }) => {
    // broadcast typing to support UI subscribers for this room
    io.to(room).emit("support:typing", { userId });
  });

  // (Optional) support agent events:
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

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./Database/db.js";
import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
import ShopModel from "./models/Shop.model.js";

// Routes
import UserRouter from "./routes/UserAuth.route.js";
import ShopRouter from "./routes/Shop.route.js";
import CategoryRouter from "./routes/Category.route.js";
import ItemRouter from "./routes/Item.route.js";
import GetAllRoute from "./routes/GetAllData.route.js";
import OrderRoute from "./routes/Orders.route.js";
import EnquiryRoute from "./routes/Enquiry.route.js";
import MenuTemplateRoute from "./routes/Template.route.js";
import CustomDomainRoute from "./routes/CustomDomain.route.js";
import PaymentRoute from "./routes/Payment.route.js";
import CustomDomainModel from "./models/CustomDomain.model.js";

// Required to resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env variables
dotenv.config({ debug: false });

// Initialize app
const app = express();
const PORT = process.env.PORT || 5000;

// ✅ CORS setup
const allowedOrigins = [
  "https://onlineshop4u.in",
  "http://localhost:5173",
  process.env.BACKEND_URL,
  process.env.FRONTEND_URL,
  "https://myvirtualcard.in",
  "https://glamkart.onlineshop4u.in",
];
let allowedCustomDomains = new Set();

// Function to refresh cache from DB every 5 minutes
async function refreshAllowedDomains() {
  const domains = await CustomDomainModel.find({ status: "active" }).select('customDomain').lean();
  allowedCustomDomains = new Set(domains.map(d => d.customDomain.toLowerCase()));
}

// Initial load
refreshAllowedDomains();

// Refresh every 5 minutes
setInterval(refreshAllowedDomains, 5 * 60 * 1000);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // Allow no-origin requests

      try {
        const hostname = new URL(origin).hostname.toLowerCase();

        if (
          allowedOrigins.includes(origin) ||
          /\.onlineshop4u\.in$/.test(hostname) ||
          allowedCustomDomains.has(hostname)
        ) {
          callback(null, true);
        } else {
          callback(new Error("CORS not allowed for this domain"), false);
        }
      } catch {
        callback(new Error("Invalid origin format"), false);
      }
    },
    credentials: true,
  })
);

// ✅ Middleware to detect shop for custom domains
const detectShopDomain = async (req, res, next) => {
  try {
    const host = req.hostname.replace(/^www\./, ""); // normalize

    if (host === "onlineshop4u.in") {
      return next();
    }

    // 1️⃣ Check custom domain mapping
    const customDomainEntry = await CustomDomainModel.findOne({ customDomain: host });
    if (customDomainEntry) {
      req.shopUsername = customDomainEntry.shopUsername;
      return next();
    }

    // 2️⃣ Check subdomain pattern
    if (host.endsWith(".onlineshop4u.in")) {
      req.shopUsername = host.split(".")[0];
    }

    next();
  } catch (err) {
    console.error("Error in detectShopDomain middleware:", err);
    next();
  }
};
// ✅ Essential middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// app.use(detectShopDomain)
app.use(async (req, res, next) => {
  const host = req.hostname.toLowerCase();

  // If it matches main domain
  if (host === 'onlineshop4u.in' || host.endsWith('.onlineshop4u.in')) {
    return next(); // Continue normal routing
  }

  // If it's a custom domain
  const shop = await ShopModel.findOne({ customDomain: host });
  if (shop) {
    req.params.shopUsername = shop.shopUsername; // Inject into request
    return shopStoreHandler(req, res); // Serve the store page
  }

  next();
});

// ✅ Serve static React files
app.use(express.static(path.join(__dirname, "..", "client", "dist")));

// ✅ API Routes
app.use("/api/auth", UserRouter);
app.use("/api/shop", ShopRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/item", ItemRouter);
app.use("/api/alldata", GetAllRoute);
app.use("/api/orders", OrderRoute);
app.use("/api/enquiry", EnquiryRoute);
app.use("/api/menu_template", MenuTemplateRoute);
app.use("/api", CustomDomainRoute);
app.use("/api/payments", PaymentRoute);

// ✅ Auth test route
app.get("/api/protected", ValidateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

// ✅ Catch-all for React & shop pages
app.get(/^\/(?!api).*/, detectShopDomain, async (req, res) => {
  if (req.shopUsername) {
    return res.send(`Serving shop: ${req.shopUsername}`);
  }

  const username = req.path.split("/")[1];
  if (username && username !== "favicon.ico") {
    return res.send(`Serving shop: ${username}`);
  }

  res.sendFile(path.join(__dirname, "..", "client", "dist", "index.html"));
});

// ✅ Start server
app.listen(PORT, () => {
  connectDB();
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});

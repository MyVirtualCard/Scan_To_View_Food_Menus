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
import CustomDomainRoutes from "./routes/CustomDomain.route.js";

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
];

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

// ✅ Essential middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

function shopStoreHandler(req, res) {
  const indexFile = path.join(__dirname, "..", "client", "dist", "index.html");
  res.sendFile(indexFile);
}

app.use(async (req, res, next) => {
  try {
    const host = req.hostname.toLowerCase();

    if (host === "onlineshop4u.in" || host.endsWith(".onlineshop4u.in")) {
      return next();
    }

    const shop = await ShopModel.findOne({ customDomain: host });

    if (shop) {
      req.shopUsername = shop.shopUsername;
      return shopStoreHandler(req, res);
    }

    next();
  } catch (err) {
    console.error("Domain mapping error:", err);
    next(err);
  }
});



// ✅ API Routes
app.use("/api/auth", UserRouter);
app.use("/api/shop", ShopRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/item", ItemRouter);
app.use("/api/alldata", GetAllRoute);
app.use("/api/orders", OrderRoute);
app.use("/api/enquiry", EnquiryRoute);
app.use("/api/menu_template", MenuTemplateRoute);
app.use("/api/custom-domain", CustomDomainRoutes);

// ✅ Auth test route
app.get("/api/protected", ValidateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});



// Serve static files
app.use(express.static(path.join(__dirname, "..", "client", "dist")));





// ✅ Start server
app.listen(PORT, () => {
  connectDB();
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});

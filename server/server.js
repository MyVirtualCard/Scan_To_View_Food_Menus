import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import morgan from "morgan";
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
import PaymentRoute from './routes/Payment.route.js'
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
];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

// ✅ Essential middlewares
// app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ✅ Subdomain or Custom Domain Middleware
app.use(async (req, res, next) => {
  const host = req.headers.host;

  if (host.endsWith(".onlineshop4u.in")) {
    const subdomain = host.split(".")[0];
    req.shopUsername = subdomain;
  } else {
    const shop = await ShopModel.findOne({ customDomain: host });
    if (shop) {
      req.shopUsername = shop.shopUsername;
    }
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
app.use('/api/payment/ccavenue', PaymentRoute);

// ✅ Auth test route
app.get("/api/protected", ValidateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

// // ✅ Catch-all fallback for React SPA (MUST BE LAST)
// app.get("*", (req, res) => {
//   try {
//     res.sendFile(path.resolve(__dirname, "..", "client", "dist", "index.html"));
//   } catch (err) {
//     console.error("Error serving React frontend:", err);
//     res.status(500).send("Something went wrong.");
//   }
// });

// ✅ Start server
app.listen(PORT, () => {
  connectDB();
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});

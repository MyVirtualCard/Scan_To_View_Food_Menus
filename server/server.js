import express from "express";

import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import morgan from 'morgan'
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();

import connectDB from "./Database/db.js";
import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
import striptags from "striptags";
import ShopModel from "./models/Shop.model.js";
//Initialize app
let app = express();

const allowedOrigins = [
  "https://onlineshop4u.in",
  "http://localhost:5173", // Add your local development frontend URL
  process.env.BACKEND_URL,
  process.env.FRONTEND_URL,
  "https://myvirtualcard.in"
];


// Enable CORS first
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));


//Middleware
app.use(morgan('dev'));
// 1. Essential middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(async (req, res, next) => {
  const host = req.headers.host;

  // Case 1: Subdomain (like glamkart.onlineshop4u.in)
  if (host.endsWith(".onlineshop4u.in")) {
    const subdomain = host.split(".")[0];
    req.shopUsername = subdomain;
  }
  // Case 2: Custom domain (like streetstore.com)
  else {
    const shop = await ShopModel.findOne({ customDomain: host });
    if (shop) {
      req.shopUsername = shop.shopUsername;
    }
  }

  next();
});


// app.use(
//   cors({
//     origin: function (origin, callback) {
//       // Allow requests with no origin (like mobile apps or curl requests)
//       if (!origin) return callback(null, true);
      
//       // Check if the origin is in the allowed list or is a local development origin
//       if (
//         allowedOrigins.includes(origin) ||
//         origin.includes("http://localhost:") || // Allow all localhost ports
//         origin.includes("http://127.0.0.1:") // Allow all 127.0.0.1 ports
//       ) {
//         return callback(null, true);
//       }
      
//       callback(new Error("CORS not allowed for this origin"));
//     },
//     credentials: true,
//     methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//     allowedHeaders: ['Content-Type', 'Authorization']
//   })
// );

let PORT = process.env.PORT || 5000;

//Home route

app.get("/", (req, res) => {
  res.send("Server is Running!");
});
app.get("/api/protected", ValidateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

const isBot = (userAgent) => {
  return /bot|crawler|spider|crawling|facebookexternalhit|WhatsApp|twitterbot|linkedinbot/i.test(
    userAgent
  );
};

app.get("/:shopUsername", async (req, res) => {
  const userAgent = req.get("User-Agent") || "";
  const urlAlias = req.params.shopUsername;
  // If not found, fall back to Bussiness_Vcard_URL_model
  let getSpecificData = await ShopModel.findOne({ shopUsername: urlAlias });

  if (!getSpecificData) {
    console.log("Data Not Found in both models!");
    return res.status(400).json({ success: false });
  }

  const image = getSpecificData?.logo?.url;

  const fullUrl = `${process.env.FRONTEND_URL}/${urlAlias}`;
  const cleanDescription = striptags(
    getSpecificData?.description || getSpecificData?.type
  );

  function escapeHtml(text) {
    if (!text) return "";
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  if (isBot(userAgent)) {
    res.set("Content-Type", "text/html");
    return res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>${escapeHtml(getSpecificData?.shopName)}</title>
        <meta property="og:title" content="${escapeHtml(
          getSpecificData?.shopName
        )}" />
        <meta property="og:description" content="${escapeHtml(
          cleanDescription
        )}" />
        <meta property="og:image" content="${escapeHtml(image)}" />
        <meta property="og:url" content="${escapeHtml(fullUrl)}" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
      </head>
      <body>
        <noscript>
          <meta http-equiv="refresh" content="0;url=/${escapeHtml(urlAlias)}" />
        </noscript>
        <script>
          window.location.href = "/${escapeHtml(urlAlias)}";
        </script>
      </body>
      </html>
    `);
  }

  // Serve React app for normal users
  res.sendFile(path.join(__dirname, "..", "client", "dist", "index.html"));
});

//Importing middleware routes
import UserRouter from "./routes/UserAuth.route.js";
import ShopRouter from "./routes/Shop.route.js";
import CategoryRouter from "./routes/Category.route.js";
import ItemRouter from "./routes/Item.route.js";
import GetAllRoute from "./routes/GetAllData.route.js";
import OrderRoute from "./routes/Orders.route.js";
import EnquiryRoute from "./routes/Enquiry.route.js";
import MenuTemplateRoute from "./routes/Template.route.js";
import CustomDomainRoute from "./routes/CustomDomain.route.js";


// 1️⃣ Serve static files first
app.use(express.static(path.join(__dirname, "..", "client", "dist")));
//Creating Middleware Routes
app.use("/api/auth", UserRouter);
app.use("/api/shop", ShopRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/item", ItemRouter);
app.use("/api/alldata", GetAllRoute);
app.use("/api/orders", OrderRoute);
app.use("/api/enquiry", EnquiryRoute);
app.use("/api/menu_template", MenuTemplateRoute);

//customDomain route

app.use('/api',CustomDomainRoute)

// 3️⃣ Catch-all for React routes (after all specific routes)
// app.get("*", (req, res) => {
//   res.sendFile(path.join(__dirname,"..", "client", "dist", "index.html"));
// });

// app.get("*", (req, res) => {
//   try {
//     res.sendFile(path.resolve(__dirname, "..", "client", "dist", "index.html"));
//   } catch (err) {
//     console.error("Error serving React frontend:", err);
//     res.status(500).send("Something went wrong.");
//   }
// });

//Application listening PORT
app.listen(PORT, () => {
  //call mongodb
  connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});

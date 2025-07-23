import express from "express";
import dotenvx from "@dotenvx/dotenvx";
import cors from "cors";
import cookieParser from "cookie-parser";
dotenvx.config();

import connectDB from "./Database/db.js";
import { ValidateToken } from "./middleware/ValidateTokenHandler.js";
//Initialize app
let app = express();

//Middleware
app.use(express.json());
app.use(cookieParser());



// app.use(cors({
//   origin: function (origin, callback) {
//     if (!origin || allowedOrigins.includes(origin)) {
//       callback(null, true);
//     } else {
//       callback(new Error('CORS not allowed for this origin'));
//     }
//   },
//   credentials: true // only if using cookies or authorization headers
// }));
const allowedOrigins = [
  "http://localhost:5173", // your frontend
  "http://localhost:5174", // client frontend
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("CORS blocked: " + origin));
    }
  },
  credentials: true
}));

let PORT = process.env.PORT || 5000;

//Home route
app.get("/", (req, res) => {
  res.send("Server is Running!");
});
app.get("/api/protected", ValidateToken, (req, res) => {
  res.json({ success: true, user: req.user });
});

//Importing middleware routes
import UserRouter from "./routes/UserAuth.route.js";
import ShopRouter from "./routes/Shop.route.js";
import CategoryRouter from "./routes/Category.route.js";
import ItemRouter from "./routes/Item.route.js";
import GetAllRoute from "./routes/GetAllData.route.js";
import OrderRoute from "./routes/Orders.route.js";
import MenuTemplateRoute from "./routes/Template.route.js";
//Creating Middleware Routes
app.use("/api/auth", UserRouter);
app.use("/api/shop", ShopRouter);
app.use("/api/category", CategoryRouter);
app.use("/api/item", ItemRouter);
app.use("/api/alldata", GetAllRoute);
app.use("/api/orders", OrderRoute);
app.use("/api/menu_template", MenuTemplateRoute);
//Application listening PORT
app.listen(PORT, () => {
  //call mongodb
  connectDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});

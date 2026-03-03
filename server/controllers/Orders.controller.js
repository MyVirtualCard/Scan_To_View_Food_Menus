import Order from "../models/Orders.model.js";
import crypto from "crypto";
import nodemailer from "nodemailer";
import Razorpay from "razorpay";
import PaymentSettingModel from "../models/PaymentSetting.model.js";
import mongoose from "mongoose";
import PDFDocument from "pdfkit";

import ShopModel from "../models/Shop.model.js";
import axios from "axios";
import ClientsAuthModel from "../models/ClientsAuth.model.js";
import { ItemModel } from "../models/Item.model.js";

// 🔹 Create Order (COD or Razorpay)
// export const createOrder = async (req, res) => {
//   try {
//     const {
//       clientId,
//       shopId,
//       shopUsername,
//       items,
//       address,
//       subTotal,
//       discount,
//       deliveryCharge,
//       gst,
//       grandTotal,
//       totalAmount,
//       paymentMethod,
//       email,
//       isGuest,
//     } = req.body;

//     if (!items || items.length === 0) {
//       return res
//         .status(400)
//         .json({ success: false, message: "No items in order" });
//     }

//     const otp = crypto.randomInt(100000, 999999).toString();

//     // COD flow
//     if (paymentMethod === "cod") {
//       const newOrder = new Order({
//         clientId,
//         shopId,
//         shopUsername,
//         items,
//         address,
//         subTotal,
//         discount,
//         deliveryCharge,
//         gst,
//         grandTotal,
//         totalAmount,
//         paymentMethod,
//         deliveryOtp: otp,
//         status: "pending",
//         isGuest,
//       });

//       await newOrder.save(); // ✅ orderId auto-generated

//       // Email OTP
//       if (email || address?.email) {
//         const shopUrl = `${process.env.FRONTEND_URL}/${shopUsername}`;
//         const itemsHtml = items
//           .map(
//             (it) => `
//           <tr>
//             <td>${it.itemName}</td>
//             <td>${it.qty}${it.unit}</td>
//             <td>₹${it.price}</td>
//           </tr>`
//           )
//           .join("");

//         const mailHtml = `
//           <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:20px;">
//             <h2>Thank you for your order 🎉</h2>
//             <p>Hello <b>${address?.name || "Customer"}</b>,</p>
//             <p>Use the OTP below for delivery confirmation:</p>
//             <div style="font-size:24px;font-weight:bold;color:#e74c3c;">${otp}</div>
//             <h3>Order Details</h3>
//             <table style="border-collapse:collapse;width:100%">
//               <thead><tr><th>Product</th><th>Qty</th><th>Price</th></tr></thead>
//               <tbody>${itemsHtml}</tbody>
//             </table>
//             <p><b>Grand Total:</b> ₹${grandTotal || totalAmount}</p>
//             <a href="${shopUrl}">Visit Shop</a>
//           </div>`;

//         await transporter.sendMail({
//           from: `"${shopUsername}" <${process.env.SMTP_USER}>`,
//           to: email || address?.email,
//           subject: `Order Confirmation - ${shopUsername}`,
//           html: mailHtml,
//         });
//       }

//       return res.status(201).json({
//         success: true,
//         message: "Order placed (COD)",
//         order: newOrder,
//       });
//     }

//     // Razorpay flow
//     if (paymentMethod === "razorpay") {
//       const shopObjectId = new mongoose.Types.ObjectId(shopId);
//       const paymentSettings = await PaymentSettingModel.findOne({
//         shopId: shopObjectId,
//       });
//       if (!paymentSettings)
//         return res
//           .status(404)
//           .json({ success: false, message: "Payment settings not found!" });

//       const credentials =
//         paymentSettings.mode === "live"
//           ? paymentSettings.liveCredentials
//           : paymentSettings.testCredentials;

//       const razorpay = new Razorpay({
//         key_id: credentials.apiKey,
//         key_secret: credentials.secretKey,
//       });

//       const options = {
//         amount: Math.round((grandTotal || totalAmount) * 100),
//         currency: "INR",
//         receipt: `rcpt_${Date.now()}`,
//         notes: { clientId, shopId, shopUsername, email },
//       };

//       const razorpayOrder = await razorpay.orders.create(options);

//       const newOrder = new Order({
//         clientId,
//         shopId,
//         shopUsername,
//         items,
//         address,
//         subTotal,
//         discount,
//         deliveryCharge,
//         gst,
//         grandTotal,
//         totalAmount,
//         deliveryOtp: otp,
//         status: "pending",
//         isGuest,
//         paymentMethod: "razorpay",
//         paymentInfo: { razorpay_order_id: razorpayOrder.id },
//       });

//       await newOrder.save();

//       return res.status(201).json({
//         success: true,
//         message: "Razorpay order created",
//         order: newOrder,
//         razorpayOrder,
//         key: credentials.apiKey,
//       });
//     }

//     return res
//       .status(400)
//       .json({ success: false, message: "Invalid payment method" });
//   } catch (error) {
//     console.error("Create order error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
const resolveDeliveryAddress = async ({
  isGuest,
  clientId,
  addressId,
  contact,
}) => {
  if (!isGuest) {
    const client = await ClientsAuthModel.findById(clientId);
    if (!client) throw new Error("Client not found");

    const address = client.addresses.id(addressId);
    if (!address || address.isDeleted)
      throw new Error("Invalid delivery address");

    return {
      fullName: address.fullName,
      phone: address.phone,
      line1: address.line1,
      line2: address.line2,
      city: address.city,
      state: address.state,
      country: address.country,
      pincode: address.pincode,
      landmark: address.landmark,
    };
  }

  if (!contact?.fullName || !contact?.phone)
    throw new Error("Invalid guest address");

  return {
    fullName: contact.fullName,
    phone: contact.phone,
    line1: contact.line1,
    city: contact.city,
    state: contact.state,
    pincode: contact.pincode,
  };
};

const calculateOrderFromDB = async (items) => {
  if (!items || !items.length) {
    throw new Error("Cart is empty");
  }

  let subTotal = 0;
  const formattedItems = [];

  for (const item of items) {
    const product = await ItemModel.findById(item.productId);
    if (!product) throw new Error("Product not found");

    const quantity = Number(item.qty || item.quantity || 1);
    if (quantity <= 0) throw new Error("Invalid quantity");

    // 🔥 Find variant securely
    let variant = null;
    if (item.selectedOption?.variantId) {
      variant = product.variants.id(item.selectedOption.variantId);
      if (!variant) throw new Error("Variant not found");
    }

    const unitPrice = variant?.offerPrice || variant?.price || product.price;

    if (variant?.stock < quantity)
      throw new Error(`${product.name} out of stock`);

    subTotal += unitPrice * quantity;

    formattedItems.push({
      productId: product._id,
      name: product.name,
      image: variant?.images?.[0] || product.image,
      quantity,
      unitPrice,
      finalPrice: unitPrice * quantity,
      variant: variant
        ? {
            variantId: variant._id,
            sku: variant.sku,
            size: variant.size,
            colorName: variant.colorName,
            colorCode: variant.colorCode,
          }
        : null,
    });
  }

  const deliveryCharge = subTotal > 1000 ? 0 : 50;
  const gst = Math.round(subTotal * 0.05);
  const discount = 0;
  const totalAmount = subTotal + deliveryCharge + gst - discount;

  return {
    formattedItems,
    subTotal,
    deliveryCharge,
    gst,
    discount,
    totalAmount,
  };
};
export const createCodOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { shopId, items, addressId, contact, isGuest } = req.body;
    const clientId = req.clientId || null;

    const deliveryAddress = await resolveDeliveryAddress({
      isGuest,
      clientId,
      addressId,
      contact,
    });

    const {
      formattedItems,
      subTotal,
      deliveryCharge,
      gst,
      discount,
      totalAmount,
    } = await calculateOrderFromDB(items, session);

    // Deduct stock atomically
    for (const item of formattedItems) {
      await ProductModel.findByIdAndUpdate(
        item.productId,
        { $inc: { stock: -item.quantity } },
        { session },
      );
    }

    const otp = crypto.randomInt(100000, 999999).toString();

    const order = await Order.create(
      [
        {
          clientId,
          shopId,
          items: formattedItems,
          deliveryAddress,
          subTotal,
          deliveryCharge,
          gst,
          discount,
          totalAmount,
          paymentMethod: "cod",
          status: "confirmed",
          deliveryOtp: otp,
          isGuest,
        },
      ],
      { session },
    );

    await session.commitTransaction();
    session.endSession();

    return res.status(201).json({
      success: true,
      order: order[0],
    });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();

    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
};

export const createOrder = async (req, res) => {
  try {
    const {
      shopId,
      shopUsername,
      items,
      addressId,
      subTotal,
      discount,
      deliveryCharge,
      gst,
      grandTotal,
      totalAmount,
      paymentMethod,
      isGuest,
      contact,
    } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    const clientId = req.clientId; // 🔒 from auth middleware

    let deliveryAddress;

    // 🔹 Fetch client & address (if logged in)
    if (!isGuest) {
      const client = await ClientsAuthModel.findById(clientId);

      if (!client) {
        return res.status(404).json({
          success: false,
          message: "Client not found",
        });
      }

      const address = client.addresses.id(addressId);

      if (!address || address.isDeleted) {
        return res.status(400).json({
          success: false,
          message: "Invalid delivery address",
        });
      }

      // Snapshot address
      deliveryAddress = {
        fullName: address.fullName,
        phone: address.phone,
        line1: address.line1,
        line2: address.line2,
        city: address.city,
        state: address.state,
        country: address.country,
        pincode: address.pincode,
        landmark: address.landmark,
      };
    } else {
      // Guest checkout
      deliveryAddress = {
        fullName: contact.fullName,
        phone: contact.phone,
        line1: contact.line1,
        city: contact.city,
        state: contact.state,
        pincode: contact.pincode,
      };
    }

    const otp = crypto.randomInt(100000, 999999).toString();
    const formattedItems = items.map((item) => {
      const productId = item.productId || item._id;
      if (!productId) throw new Error("Missing productId");

      const option = item.selectedOption || null;
      const quantity = Number(item.qty || item.quantity || 1);
      if (quantity <= 0) throw new Error("Invalid quantity");

      const unitPrice = option?.offerPrice || option?.price || item.price;

      return {
        productId,
        productType: option?.type || item.productType || "general",
        name: item.itemName || item.name,
        image: option?.ImageAddress?.[0] || item.image || null,
        quantity,
        unitPrice,
        finalPrice: unitPrice * quantity,

        variant: option
          ? {
              sku: option.sku || null,
              size: option.size || option.label || null,
              colorName: option.colorName || null,
              colorCode: option.colorCode || null,
              label: option.productLabel || null,
              originalPrice: option.price || null,
              discount: option.discount || 0,
              gst: option.gst || 0,
              gstType: option.gstType || null,
            }
          : null,
      };
    });
    // 🔹 COD FLOW
    if (paymentMethod === "cod") {
      const order = new Order({
        clientId,
        shopId,
        shopUsername,
        items: formattedItems,
        deliveryAddress,
        subTotal,
        discount,
        deliveryCharge,
        gst,
        grandTotal,
        totalAmount,
        paymentMethod: "cod",
        deliveryOtp: otp,
        status: "confirmed",
        isGuest,
      });

      await order.save();

      return res.status(201).json({
        success: true,
        message: "Order placed successfully",
        order,
      });
    }

    // 🔹 RAZORPAY FLOW
    if (paymentMethod === "razorpay") {
      const shopObjectId = new mongoose.Types.ObjectId(shopId);
      const paymentSettings = await PaymentSettingModel.findOne({
        shopId: shopObjectId,
      });
      if (!paymentSettings)
        return res
          .status(404)
          .json({ success: false, message: "Payment settings not found!" });

      const credentials =
        paymentSettings.mode === "live"
          ? paymentSettings.liveCredentials
          : paymentSettings.testCredentials;
      const razorpay = new Razorpay({
        key_id: credentials.apiKey,
        key_secret: credentials.secretKey,
      });

      const razorpayOrder = await razorpay.orders.create({
        amount: Math.round(totalAmount * 100),
        currency: "INR",
        receipt: `rcpt_${Date.now()}`,
      });

      const order = new Order({
        clientId,
        shopId,
        shopUsername,
        items: formattedItems,
        deliveryAddress,
        subTotal,
        discount,
        deliveryCharge,
        gst,
        grandTotal,
        totalAmount,
        paymentMethod: "razorpay",
        deliveryOtp: otp,
        status: "pending",
        paymentInfo: {
          razorpay_order_id: razorpayOrder.id,
        },
        isGuest,
      });

      await order.save();

      return res.status(201).json({
        success: true,
        razorpayOrder,
        order,
        key: credentials.apiKey,
      });
    }

    return res.status(400).json({
      success: false,
      message: "Invalid payment method",
    });
  } catch (error) {
    console.error("Create Order Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const resolveVariantAndPrice = (product, rawItem, quantity) => {
  // console.log(rawItem)
  if (!product) throw new Error("Invalid product");

  if (!Number.isFinite(quantity) || quantity <= 0)
    throw new Error("Invalid quantity");

  const variantIdStr = rawItem?.variantId?.toString() || null;

  let variant = null;

  switch (product.productType) {
    /* ==============================
       GROCERY → variants[]
    =============================== */
    case "Grocery": {
      if (!product.variants?.length)
        throw new Error(`No variants configured for ${product.itemName}`);

      if (!variantIdStr)
        throw new Error(`Variant required for ${product.itemName}`);

      variant = product.variants.find((v) => v._id.toString() === variantIdStr);

      break;
    }

    /* ==============================
       CLOTHING → sizes[]
    =============================== */
    case "Clothing": {
      if (!product.sizes?.length)
        throw new Error(`No sizes configured for ${product.itemName}`);

      if (!variantIdStr)
        throw new Error(`Size selection required for ${product.itemName}`);

      variant = product.sizes.find((s) => s._id.toString() === variantIdStr);

      break;
    }

    /* ==============================
       FOOTWEAR → footwearVariants[]
    =============================== */
 case "Footwear": {
  if (!product.footwearVariants?.length)
    throw new Error(`No variants configured for ${product.itemName}`);

  if (!variantIdStr)
    throw new Error(`Variant required for ${product.itemName}`);

  for (const size of product.footwearVariants) {
    const found = size.colors?.find(
      c => c._id.toString() === variantIdStr
    );

    if (found) {
      variant = found;
      break;
    }
  }

  break;
}

    /* ==============================
       ELECTRONICS → electronicVariants[]
    =============================== */
    case "Electronics": {
      if (!product.electronicVariants?.length)
        throw new Error(`No variants configured for ${product.itemName}`);

      if (!variantIdStr)
        throw new Error(`Variant required for ${product.itemName}`);

      variant = product.electronicVariants.find(
        (v) => v._id.toString() === variantIdStr,
      );

      break;
    }

    /* ==============================
       SIMPLE PRODUCT
    =============================== */
    default: {
      if (product.stock == null)
        throw new Error(`Stock not defined for ${product.itemName}`);

      if (product.stock < quantity)
        throw new Error(`${product.itemName} out of stock`);

      const unitPrice =
        product.offerPrice != null
          ? Number(product.offerPrice)
          : Number(product.price);

      if (!Number.isFinite(unitPrice) || unitPrice <= 0)
        throw new Error(`Invalid price for ${product.itemName}`);

      return { variant: null, unitPrice };
    }
  }

  /* ==============================
     COMMON VARIANT VALIDATION
  =============================== */

  if (!variant)
    throw new Error(`Invalid variant selected for ${product.itemName}`);

  if (variant.stock == null)
    throw new Error(`Stock not defined for ${product.itemName}`);

  if (variant.stock < quantity)
    throw new Error(`${product.itemName} out of stock`);

  const unitPrice =
    variant.offerPrice != null
      ? Number(variant.offerPrice)
      : Number(variant.price);

  if (!unitPrice || unitPrice <= 0)
    throw new Error(`Invalid price for ${product.itemName}`);

  return { variant, unitPrice };
};
const buildVariantLabel = (product, variant) => {
  if (!variant) return null;

  switch (product.productType) {
    case "Clothing":
      return variant.size || null;

    case "Grocery":
      return variant.label || null;

    case "Footwear": {
      // Find parent size
      const parentSize = product.footwearVariants.find(size =>
        size.colors?.some(c => c._id.toString() === variant._id.toString())
      );

      return parentSize
        ? `${parentSize.size} / ${variant.colorName}`
        : variant.colorName || null;
    }

    case "Electronics":
      return variant.label || variant.ram || null;

    default:
      return null;
  }
};
const calculateDeliveryCharge = (shop, subTotal) => {
  const deliveryPrice = Number(shop.deliveryPrice) || 0;
  const freeLimit = Number(shop.freeDeliveryLimit) || 0;

  if (shop.deliveryType === "free") return 0;

  if (shop.deliveryType === "fixed") return deliveryPrice;

  if (shop.deliveryType === "custom") {
    return subTotal >= freeLimit ? 0 : deliveryPrice;
  }

  return 0;
};
export const createRazorpayOrder = async (req, res) => {
  try {
    const { shopId, shopUsername, items, addressId, isGuest } = req.body;
    const clientId = req.clientId;

    if (!clientId)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    if (!mongoose.Types.ObjectId.isValid(shopId))
      return res
        .status(400)
        .json({ success: false, message: "Invalid shop ID" });
const shop = await ShopModel.findById({_id:shopId});


if (!shop)
  return res.status(404).json({
    success: false,
    message: "Shop not found",
  });

// Optional strict validation
if (shopUsername && shop.shopUsername !== shopUsername)
  return res.status(400).json({
    success: false,
    message: "Shop mismatch detected",
  });
    if (!mongoose.Types.ObjectId.isValid(addressId))
      return res
        .status(400)
        .json({ success: false, message: "Invalid address ID" });

    if (!Array.isArray(items) || items.length === 0)
      return res.status(400).json({ success: false, message: "Cart is empty" });

    const client = await ClientsAuthModel.findById(clientId);
    if (!client)
      return res
        .status(404)
        .json({ success: false, message: "Client not found" });

    const address = client.addresses.id(addressId);
    if (!address || address.isDeleted)
      return res
        .status(400)
        .json({ success: false, message: "Invalid address" });

    const requiredFields = [
      "fullName",
      "phone",
      "line1",
      "city",
      "state",
      "pincode",
    ];
    for (const field of requiredFields) {
      if (!address[field])
        return res.status(400).json({
          success: false,
          message: "Complete delivery address required",
        });
    }

    let subTotal = 0;
    const formattedItems = [];

    for (const rawItem of items) {
      if (!mongoose.Types.ObjectId.isValid(rawItem.productId))
        return res.status(400).json({
          success: false,
          message: "Invalid product ID",
        });

      const product = await ItemModel.findOne({
        _id: rawItem.productId,
        shopId,
      });

      if (!product)
        return res.status(404).json({
          success: false,
          message: "Product not found in this shop",
        });

      const quantity = Number(rawItem.quantity);
      if (!Number.isFinite(quantity) || quantity <= 0)
        return res.status(400).json({
          success: false,
          message: "Invalid quantity",
        });

      // 🔥 Strict DB-based price + stock resolution
      const { variant, unitPrice } = resolveVariantAndPrice(
        product,
        rawItem,
        quantity,
      );

    
      const finalPrice = unitPrice * quantity;
      subTotal += finalPrice;
const selectedVariant = buildVariantLabel(product, variant);
      // formattedItems.push({
      //   productId: product._id,
      //   productType: product.productType,
      //   quantity,
      //   unitPrice,
      //   finalPrice,
      //   variantId: variant?._id || null,
      //   selectedVariant
      // });
    formattedItems.push({
  productId: product._id,
  productName: product.itemName,
  productSlug: product.slug,
  productType: product.productType,

  variantId: variant?._id || null,
  selectedVariant, // readable like "8 / Gray"

  sku: variant?.sku || product.sku || null,

  quantity,

  unitPrice,               // selling price at time of order
  mrp: variant?.price ?? product.price ?? 0,
  discount: variant?.discount ?? product.discount ?? 0,
  gst: variant?.gst ?? product.gst ?? 0,

  finalPrice,              // unitPrice × quantity

  image:
    variant?.ImageAddress?.[0] ||
    variant?.images?.[0] ||
    product.ImageAddress?.[0] ||
    product.images?.[0] ||
    null,
});
    }

    const generateOrderId = () => {
  const random = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `ORD-${Date.now()}-${random}`;
};

    const orderId = generateOrderId();
const deliveryCharge = calculateDeliveryCharge(shop, subTotal);
    const gst = Math.round(subTotal * 0.05);
    const grandTotal = subTotal + deliveryCharge + gst;

    const paymentSettings = await PaymentSettingModel.findOne({ shopId });
    if (!paymentSettings)
      return res.status(404).json({
        success: false,
        message: "Payment settings not configured",
      });

    const credentials =
      paymentSettings.mode === "live"
        ? paymentSettings.liveCredentials
        : paymentSettings.testCredentials;

    const razorpay = new Razorpay({
      key_id: credentials.apiKey,
      key_secret: credentials.secretKey,
    });

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(grandTotal * 100),
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    });

    const order = await Order.create({
      orderId,
      clientId,
      shopId,
      shopUsername,
      items: formattedItems,
      deliveryAddress: {
        fullName: address.fullName,
        phone: address.phone,
        line1: address.line1,
        line2: address.line2 || "",
        city: address.city,
        state: address.state,
        country: address.country || "India",
        pincode: address.pincode,
        landmark: address.landmark || "",
      },
      subTotal,
      discount: 0,
      deliveryCharge,
      gst,
      grandTotal,
      totalAmount: grandTotal,
      currency: "INR",
      paymentMethod: "razorpay",
      status: "pending",
      isGuest,
      paymentInfo: {
        razorpay_order_id: razorpayOrder.id,
      },
    });

    return res.status(200).json({
      success: true,
      razorpayOrder,
      key: credentials.apiKey,
      orderId: order._id,
    });
  } catch (error) {
    console.error("Create Razorpay Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Order creation failed",
    });
  }
};
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature)
      return res.status(400).json({
        success: false,
        message: "Missing payment details",
      });

    const order = await Order.findOne({
      "paymentInfo.razorpay_order_id": razorpay_order_id,
      status: "pending",
    });

    if (!order)
      return res.status(400).json({
        success: false,
        message: "Order not found or already processed",
      });

    const paymentSettings = await PaymentSettingModel.findOne({
      shopId: order.shopId,
    });

    if (!paymentSettings)
      return res.status(400).json({
        success: false,
        message: "Payment settings missing",
      });

    const credentials =
      paymentSettings.mode === "live"
        ? paymentSettings.liveCredentials
        : paymentSettings.testCredentials;

    const expectedSignature = crypto
      .createHmac("sha256", credentials.secretKey)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      order.status = "failed";
      await order.save();
      return res.status(400).json({
        success: false,
        message: "Invalid payment signature",
      });
    }

    // 🔥 Deduct stock safely
    for (const item of order.items) {
      const product = await ItemModel.findById(item.productId);
      if (!product) throw new Error("Product not found");

      let variant = null;
      switch (product.productType) {
        case "Clothing":
          variant = product.sizes?.id(item.variantId);
          break;
        case "Grocery":
          variant = product.variants?.id(item.variantId);
          break;
        case "Footwear":
          variant = product.footwearVariants?.id(item.variantId);
          break;
        case "Electronics":
          variant = product.electronicVariants?.id(item.variantId);
          break;
      }

      if (variant) {
        if (variant.stock < item.quantity)
          throw new Error(`${product.itemName} out of stock`);
        variant.stock -= item.quantity;
      } else {
        if (product.stock < item.quantity)
          throw new Error(`${product.itemName} out of stock`);
        product.stock -= item.quantity;
      }

      await product.save();
    }

    order.status = "paid";
    order.paymentInfo.razorpay_payment_id = razorpay_payment_id;
    order.paymentInfo.razorpay_signature = razorpay_signature;

    await order.save();

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Verify Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ✅ Utility: Generate Professional Paid Invoice PDF

export const generateInvoicePDF = async (
  orderData,
  shopLogoUrl = null,
  clientData,
) => {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({
        margin: 20,
        size: "A4",
        bufferPages: true,
      });
      const chunks = [];
      doc.on("data", (chunk) => chunks.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(chunks)));

      const pageWidth = doc.page.width - 100;
      const pageHeight = doc.page.height;

      // --- HEADER ---
      let headerY = 30;
      if (shopLogoUrl) {
        try {
          const res = await axios.get(shopLogoUrl, {
            responseType: "arraybuffer",
          });
          const imgBuffer = Buffer.from(res.data, "binary");
          doc.image(imgBuffer, doc.page.width / 2 - 60, headerY, { width: 80 });
          headerY += 85;
        } catch {
          console.log("Logo load failed");
        }
      }

      doc
        .fontSize(18)
        .fillColor("#1f2937")
        .text("ORDER INVOICE", 0, headerY, { align: "center" });
      doc.moveDown(1);

      // --- SHOP INFO & INVOICE META ---
      const startY = doc.y + 10;
      const leftX = 50;
      const rightX = pageWidth / 2 + 50;

      doc.fontSize(9).fillColor("#444");
      doc.text(
        `Shop:\n${orderData?.address?.addressLine1 || ""}\n${
          orderData?.address?.city || ""
        }, ${orderData?.address?.state || ""} - ${
          orderData?.address?.pincode || ""
        }\n${orderData?.address?.country || ""}\nPhone: ${
          orderData?.address?.phone || ""
        }`,
        leftX,
        startY,
      );

      doc.text(
        `Invoice Date: ${new Date().toLocaleString()}\nOrder ID: ${
          orderData?.paymentInfo?.razorpay_order_id
        }\nPayment ID: ${orderData?.paymentInfo?.razorpay_payment_id}`,
        rightX,
        startY,
        { align: "right" },
      );

      // --- CUSTOMER INFO ---
      doc.moveDown(3);
      doc
        .fontSize(10)
        .fillColor("#222")
        .text("Billing Address", 50, doc.y, { underline: true });
      doc.fontSize(9).fillColor("#444");
      doc.text(clientData?.fullName || "Customer Name", 50);
      doc.text(orderData?.address?.line1 || "", 50);
      doc.text(
        `${orderData?.address?.city || ""}, ${
          orderData?.address?.state || ""
        } - ${orderData?.address?.pincode || ""}`,
        50,
      );
      doc.text(`Phone: ${orderData?.address?.phone || ""}`, 50);

      // --- ITEMS TABLE FUNCTION ---
      const drawTable = async (items, title) => {
        if (!items?.length) return doc.y;

        doc.moveDown(1);

        const startX = 50; // reset X for table title
        const startY = doc.y; // current Y
        doc
          .fontSize(10)
          .fillColor("#222")
          .text(title, startX, startY, { underline: true });

        doc.moveDown(0.3);

        const colPercents = [0.05, 0.1, 0.35, 0.15, 0.1, 0.12, 0.13];
        const colWidths = colPercents.map((p) => p * pageWidth);
        const headers = [
          "#",
          "Img",
          "Item",
          "Size/Var",
          "Qty",
          "Price",
          "Offer",
        ];
        let y = doc.y;

        // Table header
        let x = 50;
        headers.forEach((h, i) => {
          doc.rect(x, y, colWidths[i], 18).fill("#007bff").stroke();
          doc
            .fillColor("white")
            .fontSize(8)
            .text(h, x + 2, y + 5, {
              width: colWidths[i] - 4,
              align: "center",
            });
          x += colWidths[i];
        });
        y += 18;

        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          x = 50;
          const rowH = 38;

          doc.fillColor("#000");
          for (let j = 0; j < colWidths.length; j++) {
            doc
              .rect(x, y, colWidths[j], rowH)
              .fill(i % 2 === 0 ? "#f9f9f9" : "#fff")
              .stroke();
            x += colWidths[j];
          }

          x = 50;
          doc
            .fillColor("#333")
            .fontSize(8)
            .text(i + 1, x, y + 14, { width: colWidths[0], align: "center" });
          x += colWidths[0];

          // Image cell
          if (item.image) {
            try {
              const res = await axios.get(item.image, {
                responseType: "arraybuffer",
              });
              const imgBuffer = Buffer.from(res.data, "binary");
              const img = doc.openImage(imgBuffer);
              const maxW = colWidths[1] - 6;
              const maxH = rowH - 6;
              const ratio = Math.min(maxW / img.width, maxH / img.height);
              doc.image(imgBuffer, x + 3, y + 3, {
                width: img.width * ratio,
                height: img.height * ratio,
              });
            } catch {
              doc.rect(x + 3, y + 3, colWidths[1] - 6, rowH - 6).stroke();
            }
          }
          x += colWidths[1];

          const fields = [
            item.itemName || "-",
            item.size || item.label || "-",
            item.quantity?.toString() || "-",
            item.price?.toString() || "-",
            item.offerPrice?.toString() || "-",
          ];

          fields.forEach((text, idx) => {
            doc
              .fontSize(8)
              .fillColor("#333")
              .text(text, x + 2, y + 14, {
                width: colWidths[idx + 2] - 4,
                align: "center",
              });
            x += colWidths[idx + 2];
          });

          y += rowH;
        }

        doc.moveDown(0.5);
        return y + 10;
      };

      // --- DRAW ALL PRODUCT TYPES DYNAMICALLY ---
      const productTypes = [
        { items: orderData.groceryItems, title: "Grocery Items" },
        { items: orderData.clothItems, title: "Clothing Items" },
        { items: orderData.electronicsItems, title: "Electronics Items" }, // add more if needed
      ];

      let tableEndY = doc.y;
      for (const type of productTypes) {
        if (type.items?.length) {
          tableEndY = await drawTable(type.items, type.title);
          doc.y = tableEndY; // ensure Y is updated for next table
        }
      }

      // --- SUMMARY (RIGHT-ALIGNED BOX) ---
      const summaryX = pageWidth - 40;
      const summaryY = Math.min(tableEndY + 10, pageHeight - 120);

      doc.fontSize(9).fillColor("#333");
      doc.text(`Subtotal: ${orderData.subTotal}`, summaryX, summaryY);
      doc.text(
        `Delivery: ${
          orderData.deliveryCharge != 0 ? orderData.deliveryCharge : "Free"
        }`,
        summaryX,
        summaryY + 12,
      );
      doc.text(`GST: ${orderData.gst}`, summaryX, summaryY + 24);
      doc
        .font("Helvetica-Bold")
        .text(`Grand Total: ${orderData.grandTotal}`, summaryX, summaryY + 36);
      doc.font("Helvetica");

      // --- FOOTER ---
      doc.moveDown(2);
      doc
        .moveTo(50, doc.y)
        .lineTo(doc.page.width - 50, doc.y)
        .strokeColor("#ddd")
        .stroke();
      doc.moveDown(1);

      const footerWidth = doc.page.width - 100;
      doc
        .fontSize(8)
        .fillColor("#555")
        .text("Thank you for shopping with us!", 50, doc.y, {
          width: footerWidth,
          align: "center",
        });
      doc
        .fontSize(7)
        .fillColor("#999")
        .text(
          `${orderData.shopUsername} | Powered by OnlineShop4U.in`,
          50,
          doc.y + 12,
          { width: footerWidth, align: "center" },
        );

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
};

// export const verifyRazorpayPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       shopId,
//       items
//     } = req.body;

//     if (
//       !razorpay_order_id ||
//       !razorpay_payment_id ||
//       !razorpay_signature
//     ) {
//       throw new Error("Missing payment details");
//     }

//     const order = await Order.findOne({
//       "paymentInfo.razorpay_order_id": razorpay_order_id,
//       status: "pending",
//     });

//     if (!order) {
//       throw new Error("Order not found or already processed!");
//     }

//     const paymentSettings = await PaymentSettingModel.findOne({
//       shopId:shopId,
//     });

//     if (!paymentSettings) {
//       throw new Error("Payment settings missing!");
//     }

//     const credentials =
//       paymentSettings.mode === "live"
//         ? paymentSettings.liveCredentials
//         : paymentSettings.testCredentials;

//     const expectedSignature = crypto
//       .createHmac("sha256", credentials.secretKey)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     if (expectedSignature !== razorpay_signature) {
//       order.status = "failed";
//       await order.save();
//       throw new Error("Invalid payment signature");
//     }

//     for (const item of order.items) {
//       const product = await ItemModel.findById(item.productId);
//       if (!product) throw new Error("Product not found");

//       const quantity = item.quantity;
//       let variant = null;

//       switch (product.productType) {
//         case "Clothing":
//           variant = product.sizes?.id(item.variantId);
//           break;
//         case "Grocery":
//           variant = product.variants?.id(item.variantId);
//           break;
//         case "Footwear":
//           variant = product.footwearVariants?.id(item.variantId);
//           break;
//         case "Electronics":
//           variant = product.electronicVariants?.id(item.variantId);
//           break;
//       }

//       if (variant) {
//         if (variant.stock < quantity)
//           throw new Error(`${product.itemName} out of stock`);
//         variant.stock -= quantity;
//       } else {
//         if (product.stock < quantity)
//           throw new Error(`${product.itemName} out of stock`);
//         product.stock -= quantity;
//       }

//       await product.save();
//     }

//     order.status = "paid";
//     order.paymentInfo.razorpay_payment_id = razorpay_payment_id;
//     order.paymentInfo.razorpay_signature = razorpay_signature;

//     await order.save();

//     return res.status(200).json({
//       success: true,
//       order,
//     });

//   } catch (error) {
//     console.error("Verify Error:", error);
//     return res.status(400).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

//.................................

// export const verifyRazorpayPayment = async (req, res) => {
//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//       shopId,
//       items,
//       addressId,
//       contact,
//       isGuest,
//     } = req.body;

//     const clientId = req.clientId || null;

//     const paymentSettings = await PaymentSettingModel.findOne({ shopId });
//     if (!paymentSettings)
//       throw new Error("Payment settings missing");

//     const credentials =
//       paymentSettings.mode === "live"
//         ? paymentSettings.liveCredentials
//         : paymentSettings.testCredentials;

//     const generatedSignature = crypto
//       .createHmac("sha256", credentials.secretKey)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     if (generatedSignature !== razorpay_signature)
//       throw new Error("Invalid payment signature");

//     // Prevent duplicate processing
//     const existing = await Order.findOne({
//       "paymentInfo.razorpay_payment_id": razorpay_payment_id,
//     });

//     if (existing) {
//       await session.abortTransaction();
//       session.endSession();
//       return res.status(200).json({
//         success: true,
//         message: "Already processed",
//         order: existing,
//       });
//     }

//     const deliveryAddress = await resolveDeliveryAddress({
//       isGuest,
//       clientId,
//       addressId,
//       contact,
//     });

//     const {
//       formattedItems,
//       subTotal,
//       deliveryCharge,
//       gst,
//       discount,
//       totalAmount,
//     } = await calculateOrderFromDB(items, session);

//     // Deduct stock
//     for (const item of formattedItems) {
//       await ProductModel.findByIdAndUpdate(
//         item.productId,
//         { $inc: { stock: -item.quantity } },
//         { session }
//       );
//     }

//     const otp = crypto.randomInt(100000, 999999).toString();

//     const order = await Order.create(
//       [
//         {
//           clientId,
//           shopId,
//           items: formattedItems,
//           deliveryAddress,
//           subTotal,
//           deliveryCharge,
//           gst,
//           discount,
//           totalAmount,
//           paymentMethod: "razorpay",
//           status: "paid",
//           deliveryOtp: otp,
//           isGuest,
//           paymentInfo: {
//             razorpay_order_id,
//             razorpay_payment_id,
//             razorpay_signature,
//           },
//         },
//       ],
//       { session }
//     );

//     await session.commitTransaction();
//     session.endSession();

//     return res.status(200).json({
//       success: true,
//       order: order[0],
//     });
//   } catch (err) {
//     await session.abortTransaction();
//     session.endSession();

//     return res.status(400).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };

const htmlInvoiceEmail = (orderData, shopLogoUrl, shopData, clientData) => `
<div style="font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif; color:#333; width:100%; margin:auto; border:1px solid #e0e0e0; border-radius:12px; overflow:hidden; background:#fdfdfd; box-shadow:0 2px 10px rgba(0,0,0,0.05);">

<!-- Header -->
<div style="
  background: linear-gradient(135deg, #e8f5e9, #c8e6c9, #a5d6a7);
  padding: 35px 15px;
  text-align: center;
  color: #2e7d32;
  border-bottom: 3px solid #81c784;
">
  <div style="
    background: #fff;
    display: inline-block;
    padding: 12px;
    border-radius: 50%;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  ">
    <img src="${shopLogoUrl || "https://via.placeholder.com/150"}" 
         alt="${orderData?.shopUsername}" 
         style="width:100px; height:100px; border-radius:50%; object-fit:cover;" />
  </div>

  <h1 style="
    margin: 18px 0 6px;
    font-size: 26px;
    font-weight: 600;
    color: #2e7d32;
    letter-spacing: 0.5px;
  ">
    ${orderData?.shopUsername}
  </h1>

  <p style="
    margin: 0;
    font-size: 15px;
    color: #558b2f;
    font-weight: 500;
  ">
    Your trusted online store
  </p>
</div>


  <!-- Body -->
  <div style="padding:25px;">
    <p style="font-size:16px;">Hi <b>${
      clientData?.fullName || "Valued Customer"
    }</b>,</p>
    <p style="font-size:15px; color:#555;">Thank you for shopping with us! Below are your order details.</p>

    <!-- Order Summary -->
    <div style="margin-top:20px; background:#f9f9f9; border-radius:8px; padding:15px; border:1px solid #eee;">
      <h3 style="font-size:18px; margin-bottom:10px; color:#333;">🧾 Order Summary</h3>
      <table style="width:100%; border-collapse:collapse; font-size:14px;">
        <tr><td><b>Order ID:</b></td><td>${
          orderData?.orderId || "N/A"
        }</td></tr>
        <tr><td><b>Grand Total:</b></td><td>₹${orderData?.grandTotal}</td></tr>
        <tr><td><b>Payment Status:</b></td><td><span style="color:green;">Paid ✅</span></td></tr>
        <tr><td><b>Delivery OTP:</b></td><td>${orderData?.deliveryOtp}</td></tr>
        <tr><td><b>Date:</b></td><td>${new Date().toLocaleDateString()}</td></tr>
      </table>
    </div>

    

    <!-- CTA Buttons -->
    <div style="text-align:center; margin:15px 0;">
      <a href="${
        process.env.FRONTEND_URL
          ? `${process.env.FRONTEND_URL}/${shopData?.shopUsername}/orders`
          : "#"
      }"
      style="display:inline-block; margin:8px; padding:12px 25px; font-size:15px; color:#fff; background: linear-gradient(90deg, #3498db, #2980b9); border-radius:6px; text-decoration:none; font-weight:600;">View Order</a>

      <a href="${
        process.env.FRONTEND_URL
          ? `${process.env.FRONTEND_URL}/${shopData?.shopUsername}`
          : "#"
      }"
      style="display:inline-block; margin:8px; padding:12px 25px; font-size:15px; color:#fff; background: linear-gradient(90deg, #2ecc71, #27ae60); border-radius:6px; text-decoration:none; font-weight:600;">Visit Store</a>
    </div>

    <!-- Footer -->
    <div style="text-align:center; margin-top:30px; font-size:13px; color:#777; border-top:1px solid #eee; padding-top:15px;">
      <p>Thank you for choosing <b>${
        orderData?.shopUsername
      }</b>! We hope to serve you again soon.</p>
      <p style="margin:5px 0;">Need help? <a href="tel:${
        shopData?.phone
      }" style="color:#3498db;">+91-${shopData?.phone}</a></p>
      <div style="margin-top:10px;">
        <a href="#" style="margin:0 5px; color:#2ecc71; text-decoration:none;">Facebook</a> |
        <a href="#" style="margin:0 5px; color:#2ecc71; text-decoration:none;">Instagram</a> |
        <a href="#" style="margin:0 5px; color:#2ecc71; text-decoration:none;">Twitter</a>
      </div>
    </div>
  </div>
</div>
`;

// ✅ Email Transporter (Hostinger SMTP)
const transporter = nodemailer.createTransport({
  host: "smtp.hostinger.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

// export const verifyRazorpayPayment = async (req, res) => {
//   try {
//     const {
//       razorpay_order_id,
//       razorpay_payment_id,
//       razorpay_signature,
//     } = req.body;

//     // ---------------------------------------------------------
//     // 1️⃣ Basic Validation
//     // ---------------------------------------------------------
//     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing payment details",
//       });
//     }

//     // ---------------------------------------------------------
//     // 2️⃣ Find Existing Order
//     // ---------------------------------------------------------
//     const existingOrder = await Order.findOne({
//       "paymentInfo.razorpay_order_id": razorpay_order_id,
//     });

//     if (!existingOrder) {
//       return res.status(404).json({
//         success: false,
//         message: "Order not found",
//       });
//     }

//     // ---------------------------------------------------------
//     // 3️⃣ Prevent Duplicate Verification (Idempotent)
//     // ---------------------------------------------------------
//     if (existingOrder.paymentInfo?.status === "paid") {
//       return res.status(200).json({
//         success: true,
//         message: "Order already verified",
//         order: existingOrder,
//       });
//     }

//     // ---------------------------------------------------------
//     // 4️⃣ Get Payment Credentials
//     // ---------------------------------------------------------
//     const paymentSettings = await PaymentSettingModel.findOne({
//       shopId: existingOrder.shopId,
//     });

//     if (!paymentSettings) {
//       return res.status(404).json({
//         success: false,
//         message: "Payment settings not found",
//       });
//     }

//     const credentials =
//       paymentSettings.mode === "live"
//         ? paymentSettings.liveCredentials
//         : paymentSettings.testCredentials;

//     // ---------------------------------------------------------
//     // 5️⃣ Verify Razorpay Signature
//     // ---------------------------------------------------------
//     const generatedSignature = crypto
//       .createHmac("sha256", credentials.secretKey)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     if (generatedSignature !== razorpay_signature) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid payment signature",
//       });
//     }

//     // ---------------------------------------------------------
//     // 6️⃣ Update Order Status
//     // ---------------------------------------------------------
//     existingOrder.paymentInfo.razorpay_payment_id = razorpay_payment_id;
//     existingOrder.paymentInfo.razorpay_signature = razorpay_signature;
//     existingOrder.paymentInfo.status = "paid";

//     // Order lifecycle
//     existingOrder.status = "confirmed";

//     await existingOrder.save();

//     // ---------------------------------------------------------
//     // 7️⃣ Generate Invoice (Optional)
//     // ---------------------------------------------------------
//     const shopData = await ShopModel.findById(existingOrder.shopId).lean();

//     const clientData = existingOrder.clientId
//       ? await ClientsAuthModel.findById(existingOrder.clientId)
//           .select("fullName email phone")
//           .lean()
//       : null;

//     const shopLogoUrl =
//       shopData?.logo?.url || paymentSettings.logoUrl || null;

//     const pdfBuffer = await generateInvoicePDF(
//       existingOrder.toObject(),
//       shopLogoUrl,
//       clientData
//     );

//     // ---------------------------------------------------------
//     // 8️⃣ Send Email (Safe)
//     // ---------------------------------------------------------
//     if (existingOrder.email) {
//       await transporter.sendMail({
//         from: `"${shopData.shopName}" <${process.env.SMTP_USER}>`,
//         to: existingOrder.email,
//         subject: `Order Confirmation - ${shopData.shopName}`,
//         html: htmlInvoiceEmail(
//           existingOrder,
//           shopLogoUrl,
//           shopData,
//           clientData
//         ),
//         attachments: [
//           {
//             filename: `invoice_${razorpay_order_id}.pdf`,
//             content: pdfBuffer,
//           },
//         ],
//       });
//     }

//     // ---------------------------------------------------------
//     // 9️⃣ Response
//     // ---------------------------------------------------------
//     return res.status(200).json({
//       success: true,
//       message: "Payment verified & order confirmed",
//       order: existingOrder,
//     });

//   } catch (error) {
//     console.error("Verify Razorpay Payment error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error: " + error.message,
//     });
//   }
// };

export const verifyCodOtp = async (req, res) => {
  try {
    const { orderId, otp } = req.body;
    const order = await Order.findById(orderId);
    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });

    if (order.paymentMethod !== "cod")
      return res
        .status(400)
        .json({ success: false, message: "Not a COD order" });

    if (order.deliveryOtp !== otp)
      return res.status(400).json({ success: false, message: "Invalid OTP" });

    order.status = "Delivered";
    order.deliveryOtp = null;
    order.deliveryLog.push({ deliveredAt: new Date() });
    await order.save();

    res.json({ success: true, message: "Order delivered successfully", order });
  } catch (error) {
    console.error("Verify COD OTP error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Get Orders
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("clientId shopId");

    // Calculate totals
    let totalAmount = 0;
    let grandTotal = 0;

    orders.forEach((order) => {
      totalAmount += order.totalAmount || 0; // assuming you have a field totalAmount
      grandTotal += order.grandTotal || order.totalAmount || 0;
      // if grandTotal is stored, use it, else fallback to totalAmount
    });

    res.json({
      success: true,
      orders,
      totalAmount,
      grandTotal,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔹 Get Single Order
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById({ shopId: req.params.shopId }).populate(
      "clientId shopId",
    );
    if (!order)
      return res.json({
        success: true,
        order: null,
        message: "No orders found!",
      });
    res.json({ success: true, order });
  } catch (error) {
    console.error("getOrderById Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
// export const getOrdersByShopId = async (req, res) => {
//   try {
//     const orders = await Order.find({ shopId: req.params.shopId }).populate(
//       "clientId shopId"
//     );

//     if (!orders || orders.length === 0) {
//       return res.json({
//         success: true,
//         orders: [],
//         message: "No orders found for this shop!",
//       });
//     }

//     res.json({ success: true, orders });
//   } catch (error) {
//     console.error("getOrdersByShopId Error:", error);
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// 🔹 Update order status
// export const updateOrderStatus = async (req, res) => {
//   try {
//     const { status, otp } = req.body;
//     const order = await Order.findById(req.params.id);

//     if (!order)
//       return res
//         .status(404)
//         .json({ success: false, message: "Order not found" });

//     const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
//     const currentIndex = STATUS_FLOW.indexOf(order.status);
//     const nextIndex = STATUS_FLOW.indexOf(status);

//     // ❌ Validate status transition
//     if (nextIndex === -1 || nextIndex !== currentIndex + 1) {
//       return res.status(400).json({
//         success: false,
//         message: `Invalid status transition from ${order.status} to ${status}`,
//       });
//     }

//     // 🔹 OTP check for Delivered status
//     if (status === "Delivered") {
//       if (!otp) {
//         return res.status(400).json({
//           success: false,
//           message: "OTP is required to mark as Delivered",
//         });
//       }
//       if (otp !== order.deliveryOtp) {
//         return res.status(400).json({ success: false, message: "Invalid OTP" });
//       }
//     }

//     order.status = status;
//     // Clear OTP if delivered
//     if (status === "Delivered") order.deliveryOtp = null;

//     await order.save();

//     res.json({ success: true, message: `Order marked as ${status}`, order });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
// 🔹 Update order status controller
export const getOrdersByShopId = async (req, res) => {
  try {
    const orders = await Order.find({ shopId: req.params.shopId });

    if (!orders || orders.length === 0) {
      return res.json({
        success: true,
        orders: [],
        message: "No orders found for this shop!",
      });
    }

    // Fetch all client details and map by ID
    const clientIds = orders.map((o) => o.clientId);
    const clients = await ClientsAuthModel.find({ _id: { $in: clientIds } });

    const clientMap = clients.reduce((acc, client) => {
      acc[client._id] = client;
      return acc;
    }, {});

    // Merge client details into each order
    const ordersWithClient = orders.map((order) => ({
      ...order.toObject(),
      clientDetails: clientMap[order.clientId] || null,
    }));

    res.json({ success: true, orders: ordersWithClient });
  } catch (error) {
    console.error("getOrdersByShopId Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status, otp } = req.body;
    const { id } = req.params;

    // 🔍 Fetch order
    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    const STATUS_FLOW = ["Confirmed", "Shipped", "Delivered"];
    const currentIndex = STATUS_FLOW.indexOf(order.status);
    const nextIndex = STATUS_FLOW.indexOf(status);

    // ❌ Invalid transition
    if (nextIndex === -1 || nextIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from "${order.status}" to "${status}"`,
      });
    }

    // 🔐 OTP validation for Delivered status
    if (status === "Delivered") {
      if (!otp) {
        return res.status(400).json({
          success: false,
          message: "OTP is required to mark as Delivered",
        });
      }
      if (otp !== order.deliveryOtp) {
        return res.status(400).json({
          success: false,
          message: "Invalid OTP",
        });
      }
      order.deliveryOtp = null; // Clear OTP after delivery
    }

    // ✅ Update status
    order.status = status;
    await order.save();

    // 🔔 Emit event via socket.io if integrated
    if (req.io) {
      req.io.to(order.userId.toString()).emit("orderStatusUpdated", {
        orderId: order._id,
        status: order.status,
      });
    }

    return res.json({
      success: true,
      message: `Order marked as ${status}`,
      order,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while updating order status",
      error: error.message,
    });
  }
};

export const confirmDelivery = async (req, res) => {
  try {
    const { otp, deliveryPerson, note } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });

    if (order.deliveryOtp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP!" });
    }

    order.status = "Delivered";
    order.deliveryLog.push({
      deliveredAt: new Date(),
      deliveryPerson,
      note,
    });

    await order.save();

    res.json({ success: true, message: "Order delivered successfully", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
export const verifyOrderOtp = async (req, res) => {
  try {
    const { orderId, otp } = req.body;

    const order = await Order.findById({ _id: orderId });
    if (!order)
      return res
        .status(404)
        .json({ success: false, message: "Order not found" });

    if (order.deliveryOtp === otp) {
      order.status = "Delivered";
      order.deliveryOtp = null; // clear otp after success
      await order.save();
      return res.json({
        success: true,
        message: "OTP Verified, Order Delivered",
        order,
      });
    } else {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

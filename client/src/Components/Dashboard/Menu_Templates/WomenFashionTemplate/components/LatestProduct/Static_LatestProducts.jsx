import Slider from "react-slick";
import { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { Eye, Heart,ShoppingBasket } from "lucide-react";
// staticImages.js
const STATIC_IMAGES = {
  Grocery: [
    "https://img.freepik.com/free-psd/fresh-red-apple-with-single-green-leaf-stem-sits-isolated-against-solid-black-background_84443-59661.jpg?ga=GA1.1.870031494.1768617188&semt=ais_hybrid&w=740&q=80",
    "https://img.freepik.com/free-photo/delicious-red-apples-studio_23-2150811013.jpg?ga=GA1.1.870031494.1768617188&semt=ais_hybrid&w=740&q=80",
  ],
  Clothing: ["/static/clothing-1.png", "/static/clothing-2.png"],
  Footwear: ["/static/footwear-1.png", "/static/footwear-2.png"],
  Electronics: ["/static/electronics-1.png", "/static/electronics-2.png"],
};

const ProductImageGallery = ({
  images = [],
  enableHover = true,
  onQuickView,
  onWishlist,
}) => {
  const hasMultiple = images.length > 1;

  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);

  // Auto slide (desktop only)
  useEffect(() => {
    if (!enableHover || !hovered || paused || !hasMultiple) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 1200);

    return () => clearInterval(timer);
  }, [hovered, paused, enableHover, hasMultiple, images.length]);

  return (
    <div
      className="relative h-44 w-full overflow-hidden bg-white group"
      onMouseEnter={() => enableHover && setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPaused(false);
      }}
    >
      {/* IMAGE */}
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index]}
          className="absolute inset-0 w-full h-full object-contain"
          initial={{ opacity: 0.3, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        />
      </AnimatePresence>

      {/* IMAGE INDICATORS */}
      {hasMultiple && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full transition
                ${i === index ? "bg-black" : "bg-gray-300"}
              `}
            />
          ))}
        </div>
      )}

      {/* DESKTOP HOVER ACTIONS */}

      {enableHover && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={hovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2
               gap-1 bg-white/95 backdrop-blur-md
               px-1 py-1 rounded-full shadow-lg border border-gray-200"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* PRIMARY ACTION */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onQuickView}
            className="flex items-center gap-1 px-2 py-1
                 text-xs font-medium text-white
                 bg-black rounded-full"
          >
            <Eye size={14} />
            Quick View
          </motion.button>

          {/* SECONDARY ACTION */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onWishlist}
            className="flex items-center gap-1 px-3 py-1.5
                 text-xs font-medium text-gray-700
                 bg-gray-100 hover:bg-gray-200
                 rounded-full"
          >
            <Heart size={14} />
            Wishlist
          </motion.button>
        </motion.div>
      )}

      {/* MOBILE ACTION BAR (ALWAYS VISIBLE) */}
      <div className="md:hidden absolute bottom-0 left-0 w-full flex">
        <button
          onClick={onQuickView}
          className="flex-1 bg-black text-white text-xs py-2"
        >
          View
        </button>
        <button onClick={onWishlist} className="w-12 border-l text-xs">
          ♡
        </button>
      </div>
    </div>
  );
};

const GroceryVariantSelector = ({ variants, selected, onChange }) => (
  <div className="flex gap-4 flex-wrap">
    {variants.map((v) => (
      <button
        key={v._id}
        disabled={v.stock === 0}
        onClick={() => onChange(v)}
        className={`
          px-2 py-1 text-xs border rounded
          ${selected?._id === v._id ? "bg-blue-600 text-white font-semibold" : "border-gray-300"}
          ${v.stock === 0 ? "opacity-40 line-through" : ""}
        `}
      >
        {v.label}
      </button>
    ))}
  </div>
);
const ElectronicsVariantSelector = ({ variants, selected, onChange }) => (
  <div className="flex gap-4 overflow-x-auto no-scrollbar">
    {variants.map((v) => (
      <button
        key={v._id}
        disabled={v.stock === 0}
        onClick={() => onChange(v)}
        className={`
          px-3 py-1 text-xs rounded-sm border whitespace-nowrap
          ${selected?._id === v._id ? "bg-blue-600 text-white font-semibold" : "border-gray-300"}
          ${v.stock === 0 ? "opacity-40" : ""}
        `}
      >
        {v.label}
      </button>
    ))}
  </div>
);

const SizeSelector = ({ sizes, selected, onChange }) => (
  <div className="flex gap-4 flex-wrap">
    {sizes.map((s) => (
      <button
        key={s.size}
        disabled={s.stock === 0}
        onClick={() => onChange(s)}
        className={`px-3 py-1 text-xs border rounded
          ${
            selected?.size === s.size
              ? "bg-blue-600 text-white font-semibold"
              : "border-gray-300"
          }
          ${s.stock === 0 && "opacity-40 line-through"}
        `}
      >
        {s.size}
      </button>
    ))}
  </div>
);

const FootwearSelector = ({ variants, selected, onChange }) => (
  <div className="flex gap-4 overflow-x-auto no-scrollbar">
    {variants.map((v) => (
      <button
        key={v._id}
        onClick={() => onChange(v)}
        disabled={v.stock === 0}
        className={`px-3 py-1 w-7 h-7 text-xs rounded-full border flex place-items-center justify-center
          ${selected?._id === v._id ? "bg-blue-600 text-white font-semibold" : "border-gray-300"}
          ${v.stock === 0 && "opacity-40"}
        `}
      >
        {v.size}
      </button>
    ))}
  </div>
);

const getPriceData = (item, ...variants) => {
  const active = variants.find(Boolean) || item;
  if (!active) return null;

  const mrp = active.price;
  const price = active.offerPrice || active.price;

  return {
    price,
    mrp,
    discount: active.offerPrice
      ? Math.round(((mrp - active.offerPrice) / mrp) * 100)
      : 0,
  };
};

const ProductCard = ({ item }) => {
  const hasSizes = item.productType === "Clothing" && item.sizes?.length;
  const hasFootwear =
    item.productType === "Footwear" && item.footwearVariants?.length;
  const hasGrocery =
    item.productType === "Grocery" && item.groceryVariants?.length;
  const hasElectronics =
    item.productType === "Electronics" && item.electronicsVariants?.length;

  const isRealProduct =
    item.images?.length > 1 ||
    hasSizes ||
    hasFootwear ||
    hasGrocery ||
    hasElectronics;

  const images = isRealProduct
    ? item.images
    : STATIC_IMAGES[item.productType] || [];

  /* =====================
     ACTIVE VARIANT STATES
  ====================== */
  const [selectedSize, setSelectedSize] = useState(
    hasSizes ? item.sizes.find((s) => s.stock > 0) : null,
  );

  const [selectedFootwear, setSelectedFootwear] = useState(
    hasFootwear ? item.footwearVariants.find((v) => v.stock > 0) : null,
  );

  const [selectedGrocery, setSelectedGrocery] = useState(
    hasGrocery ? item.groceryVariants.find((v) => v.stock > 0) : null,
  );

  const [selectedElectronics, setSelectedElectronics] = useState(
    hasElectronics ? item.electronicsVariants.find((v) => v.stock > 0) : null,
  );

  /* =====================
     PRICE RESOLUTION
  ====================== */
  const priceData = getPriceData(
    item,
    selectedSize,
    selectedFootwear,
    selectedGrocery,
    selectedElectronics,
  );

  const activeVariant =
    selectedSize || selectedFootwear || selectedGrocery || selectedElectronics;

  const isOutOfStock = activeVariant?.stock === 0;
const [qty, setQty] = useState(0);

  return (
    <div
      className="
        bg-white
        h-[380px] min-h-[380px] max-h-[380px]
         shadow-sm 
        flex flex-col overflow-hidden relative p-3 overflow-x-hidden
        rounded-xl border border-gray-200

hover:-translate-y-[1px]
hover:shadow-xl
transition-all duration-200

      "
    >
      {/* BADGES */}
      {/* <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {item._meta?.isNew && (
          <span className="bg-black text-white text-[10px] px-2 py-1 rounded">
            NEW
          </span>
        )}
        {priceData?.discount > 0 && (
          <span className="bg-red-500 text-white text-[10px] px-2 py-1 rounded">
            {priceData.discount}% OFF
          </span>
        )}
      </div> */}

      {/* IMAGE */}
     <div className="h-[180px] shrink-0 bg-gray-50 rounded-lg flex items-center justify-center">

        <ProductImageGallery images={images} enableHover={isRealProduct} />
      </div>

      {/* TITLE (LOCKED HEIGHT) */}
      <h4 className="text-sm font-semibold leading-snug min-h-[40px] max-h-[40px] line-clamp-2">
        {item.itemName}
      </h4>

      {/* VARIANTS (RESERVED SPACE) */}
      <div className="min-h-[44px]">
        {hasSizes && (
          <SizeSelector
            sizes={item.sizes}
            selected={selectedSize}
            onChange={setSelectedSize}
          />
        )}

        {hasFootwear && (
          <FootwearSelector
            variants={item.footwearVariants}
            selected={selectedFootwear}
            onChange={setSelectedFootwear}
          />
        )}

        {hasGrocery && (
          <GroceryVariantSelector
            variants={item.groceryVariants}
            selected={selectedGrocery}
            onChange={setSelectedGrocery}
          />
        )}

        {hasElectronics && (
          <ElectronicsVariantSelector
            variants={item.electronicsVariants}
            selected={selectedElectronics}
            onChange={setSelectedElectronics}
          />
        )}
      </div>

      {/* PRICE (NO REMOUNTING) */}
  <div className="min-h-[32px] flex items-center gap-3 place-items-center">
  <span className="text-lg font-bold text-green-700">
    ₹{priceData.price}
  </span>

  {priceData.discount > 0 && (
    <>
      <span className="text-md line-through text-gray-400">
        ₹{priceData.mrp}
      </span>
      {/* <span className="text-xs text-emerald-700 font-medium">
        ({priceData.discount}% OFF)
      </span> */}
    </>
  )}
</div>


      {/* CTA */}
 <div className="mt-auto">
  {isOutOfStock ? (
    <button
      disabled
      className="w-full h-[40px] rounded-lg bg-gray-100 text-gray-400 text-sm cursor-not-allowed"
    >
      Out of Stock
    </button>
  ) : qty === 0 ? (
    <button
      onClick={() => setQty(1)}
      className="
        w-full h-[40px]
        rounded-sm text-sm font-semibold
        text-white
        hover:text-white
        transition
        bg-gray-600
        flex place-items-center justify-center gap-1
        hover:bg-gray-700
      "
    >
    <ShoppingBasket/>  ADD TO CART
    </button>
  ) : (
    <div className="h-[40px] rounded-lg border flex items-center justify-between px-2">
      <button
        onClick={() => setQty(q => Math.max(0, q - 1))}
        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200"
      >
        −
      </button>

      <span className="text-sm font-semibold">{qty}</span>

      <button
        onClick={() => setQty(q => q + 1)}
        className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200"
      >
        +
      </button>
    </div>
  )}
</div>

    </div>
  );
};

const Static_LatestProducts = ({ items }) => {
  const settings = {
    slidesToShow: 5,
    speed: 500,
    arrows: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 3 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  const baseImages = {
    Grocery: [
      "https://img.freepik.com/free-psd/fresh-red-apple-with-single-green-leaf-stem-sits-isolated-against-solid-black-background_84443-59661.jpg?ga=GA1.1.870031494.1768617188&semt=ais_hybrid&w=740&q=80",
      "https://img.freepik.com/free-photo/delicious-red-apples-studio_23-2150811013.jpg?ga=GA1.1.870031494.1768617188&semt=ais_hybrid&w=740&q=80",
      "https://img.freepik.com/free-photo/apples-red-fresh-mellow-juicy-perfect-whole-white-desk_179666-271.jpg?ga=GA1.1.870031494.1768617188&semt=ais_hybrid&w=740&q=80",
    ],
    Clothing: [
      "https://m.media-amazon.com/images/I/61D9gC4+LML.jpg",
      "https://m.media-amazon.com/images/I/61ieb2WcWbL.jpg",
      "https://m.media-amazon.com/images/I/61EdiQkLQVL.jpg",
    ],
    Footwear: [
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRlxKEl0BDTROQEUceZbphxQQiKQUt4DlKGT4lgu2XDxgq9I-ASV11KCFEJgeKpuLaXMERtxdYAlFjEgw5kQk9DJ7X951UOCoovYSlTg6k2VOPe3x4vHP014e8",
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQG4yWFa763iXcZvN_6VuI5S7Hf-CiCBWocdI-tlHo0lKv7MsU0YAEjHQ8Qiv0zuqo7cNNg2bkQ6H4HkWBs57jRHk3RGXfyOYHeZj3sDslBE6VEKRAIIJek",
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSLkfnpYkGd7KflKl3h-_k8kNcBu6qSu4nNvK2XS1oR4B69b7-MUconJILOBdQneZ2aPG_e15kHGcvQTU0ClsdvRZ5E1LaaqXDWaBN2UEzWOcNcisJeMH03",
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQq0hn48Jh5EbeQzjdzTx07plKRJl3ISzo7IkVbimZuATTh-lu0PeQEBDgOkBFhVKszXG03r2wyusNAhRTN-WXvzDbSp9H_PJ6JWwAMLZfzWrrPynFmzz0Y",
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTe2bTthWxTw1rY5NH9mU0-eIQfKQRLz52TcPnPx-hJZaX3Vl0MmVIB9MgerdecXvKkZqD7JhKI4IHinQxv2f4EoBtuKEoXMTRNi7XqIYT2rt68XUnS7ZHKow",
    ],
    Electronics: [
      "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSz4R1CQkT8f3BH48sAQcz-ZUZcVaYAmpiePe450kQgP6QUy9XCULwfnnVJpV_EvHcpfTHv6VO6IzybezrWO9VcEmgiyiESOskQzJNhkIOQ2Gnly8VMMnQj",
      "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcS6QrsAZ8WgGWieP22VgjrDX4Hk2JuYWUYbwVvufqtfv6liGPAVfc7s2f5fZowLy0SKPQaj7DtaCO4jAQO_gwYxCXdIabo19nIP0g9EyRDh_v7sMrVVKXv5",
      "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRC8blV-nmtm-Ol-U2l_i0Mj4haKM3L8Qjjd55s44mQ_3kwfZ7lOn4Q9R32YAVTbP6NZjbuK-NDKrUd2Ft39torMIGG8nps-tOh-_qyo2M",
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSrMC_i-EBfbpGnlaM5pqjdHMK9kvSwNqG2FTN5zVO0t476OGbCdcFXOXfgzJdNyK_K6NqPmpHpEYs1-_tI68HcGApADOSWD2vp6ttUePC8",
    ],
  };
  const createDummyProduct = (type = "Grocery") => {
    const now = Date.now();

    switch (type) {
      /* =====================
       👕 CLOTHING
    ====================== */
      case "Clothing":
        return {
          _id: `dummy-${now}`,
          itemName: "Premium Cotton T-Shirt",
          productType: "Clothing",
          images: baseImages.Clothing,
          sizes: [
            { size: "S", price: 999, offerPrice: 799, stock: 5 },
            { size: "M", price: 999, offerPrice: 799, stock: 8 },
            { size: "L", price: 1099, offerPrice: 899, stock: 3 },
          ],
          createdAt: new Date().toISOString(),
          isDummy: true,
        };

      /* =====================
       👟 FOOTWEAR
    ====================== */
      case "Footwear":
        return {
          _id: `dummy-${now}`,
          itemName: "Casual Running Shoes",
          productType: "Footwear",
          images: baseImages.Footwear,
          footwearVariants: [
            { _id: "8", size: "8", price: 2499, offerPrice: 1999, stock: 4 },
            { _id: "9", size: "9", price: 2499, offerPrice: 1999, stock: 6 },
            { _id: "10", size: "10", price: 2599, offerPrice: 2099, stock: 2 },
          ],
          createdAt: new Date().toISOString(),
          isDummy: true,
        };

      /* =====================
       🔌 ELECTRONICS
    ====================== */
      case "Electronics":
        return {
          _id: `dummy-${now}`,
          itemName: "Wireless Bluetooth Headphones",
          productType: "Electronics",
          images: baseImages.Electronics,
          electronicsVariants: [
            {
              _id: "white",
              label: "White",
              price: 2999,
              offerPrice: 2299,
              stock: 5,
            },
            {
              _id: "blue",
              label: "Blue",
              price: 2999,
              offerPrice: 2399,
              stock: 3,
            },
          ],
          createdAt: new Date().toISOString(),
          isDummy: true,
        };

      /* =====================
       🥦 GROCERY (DEFAULT)
    ====================== */
      default:
        return {
          _id: `dummy-${now}`,
          itemName: "Fresh Kerala Apple",
          productType: "Grocery",
          images: baseImages.Grocery,
          groceryVariants: [
            {
              _id: "500g",
              label: "500 g",
              price: 120,
              offerPrice: 99,
              stock: 10,
            },
            {
              _id: "1kg",
              label: "1 Kg",
              price: 220,
              offerPrice: 179,
              stock: 6,
            },
          ],
          createdAt: new Date().toISOString(),
          isDummy: true,
        };
    }
  };

  const normalizeProduct = (item) => {
    if (!item || typeof item !== "object") {
      return createDummyProduct("Grocery");
    }

    const hasImages = Array.isArray(item.images) && item.images.length > 0;
    const hasVariants =
      item.sizes?.length ||
      item.footwearVariants?.length ||
      item.groceryVariants?.length ||
      item.electronicsVariants?.length;

    if (!hasImages || !hasVariants) {
      return createDummyProduct(item.productType || "Grocery");
    }

    return item;
  };

  const safeItems =
    items?.length > 0
      ? items
      : [
          createDummyProduct("Grocery"),
          createDummyProduct("Clothing"),
          createDummyProduct("Footwear"),
          createDummyProduct("Electronics"),
        ];

  return (
    <div className="px-4 py-6 bg-[#eef4ff] overflow-x-hidden">
      <h2 className="text-2xl font-bold mb-4">Latest Products</h2>
      <Slider {...settings}>
        {safeItems?.map((item) => {
          const safeItem = normalizeProduct(item);
          return <ProductCard key={safeItem._id} item={safeItem} />;
        })}
      </Slider>
    </div>
  );
};

export default Static_LatestProducts;

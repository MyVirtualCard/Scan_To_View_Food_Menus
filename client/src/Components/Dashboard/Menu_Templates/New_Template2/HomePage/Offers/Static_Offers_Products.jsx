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
       
          {/* SECONDARY ACTION */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onWishlist}
            className="flex items-center gap-1 w-6 h-6 p-1
              font-medium text-red-700
                 bg-red-00 hover:bg-gray-200
                 rounded-full text-2xl absolute top-1 right-1 z-10 "
          >
            <Heart className="text-4xl" />
       
          </motion.button> 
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
               gap-1 
               px-1 py-1 shadow-lg "
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* PRIMARY ACTION */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onQuickView}
            className="items-center gap-1 w-6 h-6 flex place-items-center justify-center
                 text-xs font-medium text-black bg-white
                 rounded-full"
          >
            <Eye size={14} />
    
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
  <div className="flex gap-2 flex-wrap">
    {variants.map((v) => (
      <button
        key={v._id}
        disabled={v.stock === 0}
        onClick={() => onChange(v)}
        className={`
          px-2 py-1 text-xs border rounded-sm
          ${selected?._id === v._id ? "bg-green-700 text-white font-semibold" : "border-gray-300"}
          ${v.stock === 0 ? "opacity-40 line-through" : ""}
        `}
      >
        {v.label}
      </button>
    ))}
  </div>
);
const ElectronicsVariantSelector = ({ variants, selected, onChange }) => (
  <div className="flex gap-2 overflow-x-auto no-scrollbar">
    {variants.map((v) => (
      <button
        key={v._id}
        disabled={v.stock === 0}
        onClick={() => onChange(v)}
        className={`
          px-3 py-1 text-xs rounded-sm border whitespace-nowrap
          ${selected?._id === v._id ? "bg-green-700 text-white font-semibold" : "border-gray-300"}
          ${v.stock === 0 ? "opacity-40" : ""}
        `}
      >
        {v.label}
      </button>
    ))}
  </div>
);

const SizeSelector = ({ sizes, selected, onChange }) => (
  <div className="flex gap-2 flex-wrap">
    {sizes.map((s) => (
      <button
        key={s.size}
        disabled={s.stock === 0}
        onClick={() => onChange(s)}
        className={`px-2 py-1 text-xs font-semibold border rounded
          ${
            selected?.size === s.size
              ? "bg-green-700 text-white"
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
  <div className="flex gap-2 overflow-x-auto no-scrollbar">
    {variants.map((v) => (
      <button
        key={v._id}
        onClick={() => onChange(v)}
        disabled={v.stock === 0}
        className={`px-3 py-1 text-xs rounded-full w-6 h-6 flex place-items-center justify-center border
          ${selected?._id === v._id ? "bg-green-700 text-white font-semibold" : "border-gray-300"}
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
        h-[350px] min-h-[350px] max-h-[350px]
         shadow-sm 
        flex flex-col overflow-hidden relative p-3 overflow-x-hidden
        rounded-sm border border-gray-300

hover:-translate-y-[1px]
hover:shadow-xl
transition-all duration-200

      "
    >
      {/* BADGES */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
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
      </div>

      {/* IMAGE */}
     <div className="h-[180px] shrink-0 bg-gray-50 rounded-lg flex items-center justify-center">

        <ProductImageGallery images={images} enableHover={isRealProduct} />
      </div>

      {/* TITLE (LOCKED HEIGHT) */}
      <h4 className="text-sm font-semibold leading-snug min-h-[50px] max-h-[50px] line-clamp-2">
        {item.itemName.slice(0,55)+'...'}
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
  <div className="min-h-[32px] flex items-end gap-2">
  <span className="text-lg font-bold text-emerald-600">
    ₹{priceData.price}
  </span>

  {priceData.discount > 0 && (
    <div className="flex place-items-center gap-3">
      <span className="text-md line-through text-gray-500">
        ₹{priceData.mrp}
      </span>
      <span className="text-sm text-emerald-700 font-medium">
        ({priceData.discount}% OFF)
      </span>
    </div>
  )}
</div>


    </div>
  );
};

const Static_Offers_Products = ({ items }) => {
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
      "https://rukminim2.flixcart.com/image/612/612/xif0q/toothpaste/o/n/i/-original-imahcgdpfsddhgfa.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/toothpaste/8/q/3/-original-imahcgdpytby6kuz.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/toothpaste/r/q/l/-original-imahcgdpnzftkqed.jpeg?q=70",
    ],
    Clothing: [
      "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/6/o/p/xxl-jiobble-jackbella-original-imahbzhnhtrby9wj.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/6/e/o/xxl-jiobble-jackbella-original-imahbzhnkx2hfceu.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/shirt/7/t/w/xxl-jiobble-jackbella-original-imahbzhn6efxrph5.jpeg?q=70",
    ],
    Footwear: [
      "https://rukminim2.flixcart.com/image/612/612/xif0q/slipper-flip-flop/y/z/h/-original-imahjysr9b4h4fgv.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/slipper-flip-flop/y/j/v/-original-imahkycxjjjpfxzm.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/slipper-flip-flop/p/l/n/-original-imahjyssz9x8pyfd.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/slipper-flip-flop/d/f/l/-original-imahjyzypk9h2phe.jpeg?q=70",
      
    ],
    Electronics: [
      "https://rukminim2.flixcart.com/image/612/612/xif0q/electrical-wire/o/f/n/cabone-1-0-red-300-16-1-cabone-0-9-original-imahk3x4khhdjydc.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/electrical-wire/8/u/r/cabone-1-5-red-300-22-1-5-cabone-0-9-original-imahk3x4bfyzjd34.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/electrical-wire/l/v/u/cabone-2-5red-300-22-2-5-cabone-0-9-original-imahjst2urpwtjqc.jpeg?q=70",
      "https://rukminim2.flixcart.com/image/612/612/xif0q/electrical-wire/y/m/q/cabone-1-5-red-300-22-1-5-cabone-0-9-original-imahk3x4b8zmpxhn.jpeg?q=70",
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
          itemName: "Men Regular Fit Self Design Spread Collar Casual Shirt",
          productType: "Clothing",
          images: baseImages.Clothing,
          sizes: [
            { size: "S", price: 1500, offerPrice: 899, stock: 5 },
            { size: "M", price: 1999, offerPrice: 999, stock: 8 },
            { size: "L", price: 1200, offerPrice: 1099, stock: 3 },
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
          itemName: "Men Slippers (Green , 8)",
          productType: "Footwear",
          images: baseImages.Footwear,
          footwearVariants: [
            { _id: "8", size: "8", price: 250, offerPrice: 150, stock: 4 },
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
          itemName: "CabONE COPPER 1.0 sqmm| 90 MTR |FR PVC |Multi Strand |Electric Electrical Wire Cable 1 sq/mm Red 300 ft. Wire (Red)",
          productType: "Electronics",
          images: baseImages.Electronics,
          electronicsVariants: [
            {
              _id: "red",
              label: "Red",
              price: 1250,
              offerPrice: 899,
              stock: 5,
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
          itemName: "Colgate Kids, Fun Squeezy Bottle, Strawberry Flavor, Safe, Age 2-6yrs Toothpaste (100 ml)",
          productType: "Grocery",
          images: baseImages.Grocery,
          groceryVariants: [
            {
              _id: "100ml",
              label: "100 ml",
              price: 220,
              offerPrice: 170,
              stock: 10,
            },
            {
              _id: "500ml",
              label: "500 ml",
              price: 900,
              offerPrice: 788,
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
    <div className="px-4 py-6 bg-[#eec8ff] overflow-x-hidden">
      <h2 className="text-2xl font-bold mb-4">Deal Of the Week</h2>
      <Slider {...settings}>
        {safeItems?.map((item) => {
          const safeItem = normalizeProduct(item);
          return <ProductCard key={safeItem._id} item={safeItem} />;
        })}
      </Slider>
    </div>
  );
};

export default Static_Offers_Products;

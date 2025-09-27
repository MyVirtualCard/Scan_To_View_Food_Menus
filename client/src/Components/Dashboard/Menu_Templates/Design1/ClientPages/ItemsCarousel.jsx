import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight, FaEye } from "react-icons/fa";

const ItemsCarousel = ({ order, navigate }) => {
  if (!order?.items?.length) return null;

  // Custom Arrow Components
  const PrevArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg p-3 rounded-full hover:bg-gray-100 hidden sm:flex"
    >
      <FaChevronLeft />
    </button>
  );

  const NextArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white shadow-lg p-3 rounded-full hover:bg-gray-100 hidden sm:flex"
    >
      <FaChevronRight />
    </button>
  );

  // Slick settings
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 3, // desktop
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024, // tablet
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 640, // mobile
        settings: {
          slidesToShow: 2, // ✅ two items on mobile
          slidesToScroll: 1,
          arrows: false, // hide arrows on mobile
          centerMode: true, // keep spacing balanced
          centerPadding: "1px", // adjust padding
        },
      },
    ],
  };

  return (
    <div className="relative py-6 w-full">
      {/* Total Items Badge */}
      <div className="absolute top-3 right-6 bg-gradient-to-r from-indigo-500 to-indigo-700 text-white px-3 py-1 rounded-full font-medium shadow-md z-20 text-sm">
        {order.items.length} {order.items.length > 1 ? "Items" : "Item"}
      </div>

      {/* Carousel */}
      <Slider {...settings} className="sm:px-8">
        {order.items.map((item) => (
          <div key={item._id} className="px-1 sm:px-2">
            <div className="bg-white rounded-2xl p-1 sm:p-2 shadow-md hover:shadow-xl transition duration-300 relative border border-gray-300 group">
              {/* Image Wrapper */}
              <div className="relative w-full h-36 sm:h-40 rounded-xl overflow-hidden border border-gray-200 mb-3">
                <img
                  src={
                    item.ImageType === "Paste_Image_Address"
                      ? item.ImageAddress
                      : item?.image?.url || "/placeholder.png"
                  }
                  alt={item.itemName}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Darken effect on hover (desktop only) */}
                <div className="hidden sm:block absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition" />

                {/* Eye Icon */}
                <button
                  onClick={() =>
                    navigate(`/${item?.shopUsername}/product/${item?.slug || item?._id}`)
                  }
                  className="
                    absolute flex items-center justify-center
                    text-white transition
                    sm:opacity-0 sm:group-hover:opacity-100
                    sm:bottom-2 sm:right-2 sm:bg-black/40 sm:rounded-full sm:p-2
                    inset-0 sm:inset-auto
                  "
                >
                  <FaEye className="text-2xl" />
                </button>
              </div>

              {/* Info */}
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-semibold text-gray-900 truncate">
                  {item.itemName}
                </p>

                {item.selectedSize?.size && (
                  <p className="text-xs text-gray-500">Size: {item.selectedSize.size}</p>
                )}

                <p className="text-xs text-gray-500">
                  Qty: {item.quantity} × {item.packOf}
                  {item?.unit}
                </p>
              </div>

              {/* Price + Status */}
              <div className="mt-2 sm:mt-3 flex items-center justify-between">
                <p className="text-green-600 font-bold text-sm sm:text-base">
                  ₹{(
                    (item.selectedSize?.offerPrice || item.finalPrice) *
                    item.quantity
                  ).toFixed(2)}
                </p>

                <span
                  className={`px-2 py-0.5 text-[10px] sm:text-xs font-semibold rounded-full ${
                    item.outofStock
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {item.outofStock ? "Out of Stock" : "Purchased"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ItemsCarousel;

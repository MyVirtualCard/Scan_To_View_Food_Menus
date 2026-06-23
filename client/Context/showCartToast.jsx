import { CheckCircle2, ShoppingBasket, X } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

// export const showCartToast = ({
//   image,
//   name,
//   label,
//   quantity = 1,
//   navigate,
//   cleanBasePath,
//   mobileNavbarStyle
// }) => {

//   toast.custom(
//     (t) => (
        
//       <div
//         className={`
//           w-[360px]
//           bg-white/95 backdrop-blur-md
//           rounded-xl
//           shadow-[0_10px_40px_rgba(0,0,0,0.12)]
//           border border-gray-100
//           overflow-hidden
//           transition-all duration-500 ease-out
//           ${
//             t.visible
//               ? "translate-x-0 opacity-100 scale-100"
//               : "translate-x-8 opacity-0 scale-95"
//           }
//         `}
//       >
//         {/* Header */}
//         <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-emerald-50 border-b border-emerald-100 px-4 py-3 flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center">
//               <CheckCircle2
//                 size={16}
//                 className="text-emerald-600"
//               />
//             </div>

//             <div>
//               <p className="text-sm font-semibold text-emerald-800">
//                 Added to Cart
//               </p>
//               <p className="text-[11px] text-emerald-600">
//                 Ready for checkout
//               </p>
//             </div>
//           </div>

//           <button
//             onClick={() => toast.dismiss(t.id)}
//             className="p-1 rounded-full hover:bg-white/70 transition"
//           >
//             <X size={14} className="text-gray-500" />
//           </button>
//         </div>

//         {/* Body */}
//         <div className="p-4">
//           <div className="flex gap-4">
//             {/* Product Image */}
//             <div className="relative shrink-0">
//               <img
//                 src={image}
//                 alt={name}
//                 className="
//                   w-15 h-15
//                   object-cover
//                   rounded-md
//                   border
//                   border-gray-100
//                   shadow-sm
//                 "
//               />

//               <div className="absolute -top-2 -right-2 min-w-[24px] h-6 px-2 rounded-full bg-emerald-700 text-white text-xs font-bold flex items-center justify-center shadow-lg">
//                 {quantity}
//               </div>
//             </div>

//             {/* Product Info */}
//             <div className="flex-1 min-w-0">
//               <h3 className="font-semibold text-gray-800 text-xs line-clamp-2 leading-5">
//                 {name}
//               </h3>

//               {label && (
//                 <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-600">
//                   {label}
//                 </div>
//               )}

//               <div className="mt-3 flex items-center gap-2">
//                 <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />

//                 <span className="text-xs text-gray-500">
//                   Successfully added to your cart
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Footer */}
//           <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2 justify-center place-items-center">
//             <button
//               onClick={() => {
//                 toast.dismiss(t.id);
//         navigate(`${cleanBasePath}/view-cart`)
//               }}
//               className="
//                 flex-1
//                 h-10
//                 rounded-sm
//                 bg-gradient-to-r
//                 from-emerald-700
//                 to-green-800
//                 text-white
//                 text-sm
//                 font-medium
//                 hover:scale-[1.02]
//                 active:scale-[0.98]
//                 transition-all
//                 flex place-items-center justify-center gap-5
//               "
//                     style={{
//         background:
//           mobileNavbarStyle?.backgroundColor || "#111",
//         color:
//           mobileNavbarStyle?.color || "#fff",
//       }}
//             >
//            <ShoppingBasket/>   View Cart
//             </button>

//             {/* <button
//               onClick={() => toast.dismiss(t.id)}
//               className="
//                 px-4
//                 h-10
//                 rounded-xl
//                 border
//                 border-gray-200
//                 text-sm
//                 font-medium
//                 text-gray-600
//                 hover:bg-gray-50
//                 transition
//               "
//             >
//               Continue
//             </button> */}
//           </div>
//         </div>
//       </div>
//     ),
//     {
//       duration: 3500,
//       position: "top-right",
//     }
//   );
// };


const CART_TOAST_ID = "cart-toast";

export const showCartToast = ({
  image,
  name,
  label,
  quantity = 1,
  navigate,
  cleanBasePath,
  mobileNavbarStyle,
}) => {
  // Remove existing cart toast
  toast.dismiss(CART_TOAST_ID);

  toast.custom(
    (t) => (
      <div
        className={`
          w-[360px]
          bg-white/95 backdrop-blur-md
          rounded-xl
          shadow-[0_10px_40px_rgba(0,0,0,0.12)]
          border border-gray-100
          overflow-hidden
          transition-all duration-500 ease-out
          ${
            t.visible
              ? "translate-x-0 opacity-100 scale-100"
              : "translate-x-8 opacity-0 scale-95"
          }
        `}
      >
     <div
        className={`
          w-[360px]
          bg-white/95 backdrop-blur-md
          rounded-xl
          shadow-[0_10px_40px_rgba(0,0,0,0.12)]
          border border-gray-100
          overflow-hidden
          transition-all duration-500 ease-out
          ${
            t.visible
              ? "translate-x-0 opacity-100 scale-100"
              : "translate-x-8 opacity-0 scale-95"
          }
        `}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-emerald-50 border-b border-emerald-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center">
              <CheckCircle2
                size={16}
                className="text-emerald-600"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-emerald-800">
                Added to Cart
              </p>
              <p className="text-[11px] text-emerald-600">
                Ready for checkout
              </p>
            </div>
          </div>

          <button
            onClick={() => toast.dismiss(t.id)}
            className="p-1 rounded-full hover:bg-white/70 transition"
          >
            <X size={14} className="text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4">
          <div className="flex gap-4">
            {/* Product Image */}
            <div className="relative shrink-0">
              <img
                src={image}
                alt={name}
                className="
                  w-15 h-15
                  object-cover
                  rounded-md
                  border
                  border-gray-100
                  shadow-sm
                "
              />

              <div className="absolute -top-2 -right-2 min-w-[24px] h-6 px-2 rounded-full bg-emerald-700 text-white text-xs font-bold flex items-center justify-center shadow-lg">
                {quantity}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-800 text-xs line-clamp-2 leading-5">
                {name}
              </h3>

              {label && (
                <div className="mt-2 inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-600">
                  {label}
                </div>
              )}

              <div className="mt-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />

                <span className="text-xs text-gray-500">
                  Successfully added to your cart
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-gray-100 flex gap-2 justify-center place-items-center">
            <button
              onClick={() => {
                toast.dismiss(t.id);
        navigate(`${cleanBasePath}/view-cart`)
              }}
              className="
                flex-1
                h-10
                rounded-sm
                bg-gradient-to-r
                from-emerald-700
                to-green-800
                text-white
                text-sm
                font-medium
                hover:scale-[1.02]
                active:scale-[0.98]
                transition-all
                flex place-items-center justify-center gap-5
              "
                    style={{
        background:
          mobileNavbarStyle?.backgroundColor || "#111",
        color:
          mobileNavbarStyle?.color || "#fff",
      }}
            >
           <ShoppingBasket/>   View Cart
            </button>

            {/* <button
              onClick={() => toast.dismiss(t.id)}
              className="
                px-4
                h-10
                rounded-xl
                border
                border-gray-200
                text-sm
                font-medium
                text-gray-600
                hover:bg-gray-50
                transition
              "
            >
              Continue
            </button> */}
          </div>
        </div>
      </div>
      </div>
    ),
    {
      id: CART_TOAST_ID, // Important
      duration: 2500,
      position: "top-right",
    }
  );
};
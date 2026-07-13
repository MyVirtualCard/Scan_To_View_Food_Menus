
// function PageLoader({Shop}) {
//   console.log(Shop)
//   return (
//     <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-white/60 backdrop-blur-md">

//       <div className="flex flex-col items-center">

//         {/* Animated Loader */}
//         <div className="relative h-24 w-24">

//           {/* Outer Ring */}
//           <div className="absolute inset-0 rounded-full border-[3px] border-violet-100"></div>

//           {/* Rotating Ring */}
//           <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-violet-600 border-r-violet-500 animate-spin"></div>

//           {/* Pulsing Center */}
//           <div className="absolute inset-4 rounded-full bg-violet-50 flex items-center justify-center shadow-lg">

           
//   {Shop?.logo?.url ? (
//             <img
//               src={Shop?.logo?.url}
//               alt={Shop?.shopName}
//               className="w-full h-full object-contain rounded-full"
//             />
//           ) : (
//             <ShoppingBag className="text-green-600" size={36} />
//           )}

//           </div>



//         </div>

//             <h2 className="mt-2 text-xl font-bold text-gray-800">
//           {Shop?.shopName}
//         </h2>

//         <p className="text-sm text-gray-500 mt-1">
//           Preparing your next page...
//         </p>

//         {/* Progress Dots */}
//         <div className="mt-6 flex gap-2">

//           <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.3s]" />

//           <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.15s]" />

//           <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce" />

//         </div>

//       </div>

//     </div>
//   );
// };
import { ShoppingBag, Package, ShoppingCart, Search, User } from "lucide-react";
import { useLocation } from "react-router-dom";

function PageLoader({ Shop }) {
  const { pathname } = useLocation();

  let title = "Loading...";
  let subtitle = "Please wait while we prepare your page.";
  let Icon = ShoppingBag;

  if (pathname === "/") {
    title = "Welcome";
    subtitle = "Loading your store...";
    Icon = ShoppingBag;
  } else if (pathname.includes("/category")) {
    title = "Categories";
    subtitle = "Loading categories...";
    Icon = Package;
  } else if (pathname.includes("/product")) {
    title = "Product";
    subtitle = "Preparing product details...";
    Icon = Package;
  } else if (pathname.includes("/cart")) {
    title = "Shopping Cart";
    subtitle = "Opening your cart...";
    Icon = ShoppingCart;
  } else if (pathname.includes("/search")) {
    title = "Search";
    subtitle = "Searching products...";
    Icon = Search;
  } else if (pathname.includes("/profile")) {
    title = "My Account";
    subtitle = "Loading your account...";
    Icon = User;
  }

  return (
    <div className="fixed inset-0 z-[99999] bg-white/50 backdrop-blur-md flex items-center justify-center overflow-hidden">

      <div className="text-center flex flex-col place-items-center items-center justify-center ">

        {/* Logo */}
        <div className="relative mx-auto h-24 w-24">

          <div className="absolute inset-0 rounded-full border-2 border-green-100"></div>

          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-green-600 animate-spin"></div>

          <div className="absolute inset-3 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">

            {Shop?.logo?.url ? (
              <img
                src={Shop.logo.url}
                alt={Shop.shopName}
                className="w-full h-full object-cover"
              />
            ) : (
              <Icon className="text-green-600" size={34} />
            )}

          </div>

        </div>

        <h2 className="mt-6 text-sm font-semibold text-gray-800">
          {Shop?.shopName}
        </h2>

        {/* <p className="mt-2 text-lg font-medium text-gray-700">
          {title}
        </p> */}

        <p className="text-gray-500 mt-1">
          {subtitle}
        </p>

            {/* Progress Dots */}
     <div className="mt-6 flex gap-2">
       <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.3s]" />

         <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.15s]" />

     <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce" />

        </div>

      </div>

    </div>
  );
}
export default PageLoader;


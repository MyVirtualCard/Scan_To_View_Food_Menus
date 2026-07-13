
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
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function PageLoader({ Shop }) {
  const { pathname } = useLocation();
  useEffect(() => {
    // Disable scrolling
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      // Enable scrolling again
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);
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
    // <div className="fixed inset-0 z-[99999] bg-white/50 backdrop-blur-sm flex items-center justify-center overflow-hidden">

    //   <div className="text-center flex flex-col place-items-center items-center justify-center ">

    //     {/* Logo */}
    //     <div className="relative mx-auto h-20 w-20">

    //       <div className="absolute inset-0 rounded-full border-2 border-green-100"></div>

    //       <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-green-600 animate-spin"></div>

    //       <div className="absolute inset-3 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">

    //         {Shop?.logo?.url ? (
    //           <img
    //             src={Shop.logo.url}
    //             alt={Shop.shopName}
    //             className="w-full h-full object-cover"
    //           />
    //         ) : (
    //           <Icon className="text-green-600" size={34} />
    //         )}

    //       </div>

    //     </div>


    //     <p className="text-gray-500 mt-1">
    //       {subtitle}
    //     </p>

    //         {/* Progress Dots */}
    //  <div className="mt-2 flex gap-2">
    //    <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.3s]" />

    //      <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce [animation-delay:-0.15s]" />

    //  <span className="h-2 w-2 rounded-full bg-violet-500 animate-bounce" />

    //     </div>

    //   </div>

    // </div>
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-white/45 backdrop-blur-md">

  {/* Background Glow */}
  <div className="absolute h-72 w-72 rounded-full bg-green-200/40 blur-3xl animate-pulse" />

  {/* Loader Card */}
  <div className="relative w-[300px]border border-white p-8 text-center">

    {/* Logo */}
    <div className="relative mx-auto flex h-20 w-20 items-center justify-center">

      {/* Soft Glow */}
      <div className="absolute inset-0 rounded-full bg-green-400/20 animate-ping"></div>

      {/* Rotating Ring */}
      <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-green-600 border-r-green-500 animate-spin"></div>

      {/* Logo */}
      <div className="relative h-16 w-16 rounded-full overflow-hidden bg-white shadow-lg">

        {Shop?.logo?.url ? (
          <img
            src={Shop.logo.url}
            alt={Shop.shopName}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Icon className="text-green-600" size={28} />
          </div>
        )}

      </div>
    </div>

    {/* Store Name */}
    <h3 className="mt-6 text-lg font-bold text-gray-800">
      {Shop?.shopName || "Loading Store"}
    </h3>

    {/* Dynamic Status */}
    <p className="mt-2 text-sm text-gray-500">
      {subtitle}
    </p>

    {/* Progress Line */}
    <div className="mt-3 h-1 overflow-hidden rounded-full bg-gray-200">
      <div className="h-full w-1/3 rounded-full bg-gradient-to-r from-green-500 via-green-400 to-green-500 animate-[loader_1.2s_linear_infinite]" />
    </div>

    {/* Loading Dots */}
    {/* <div className="mt-5 flex justify-center gap-2">
      <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-bounce [animation-delay:-0.3s]" />
      <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-bounce [animation-delay:-0.15s]" />
      <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-bounce" />
    </div> */}

  </div>
</div>
  );
}
export default PageLoader;


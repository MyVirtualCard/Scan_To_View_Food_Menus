import {
  Facebook,
  Instagram,
  Phone,
  Mail,
  MapPin,
  Youtube,
} from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
const STORE_FOOTER_DATA = {
  storeName: "GlobalKart",
  tagline: "Smart shopping. Trusted delivery.",
  supportEmail: "https://aristostechindia.com",
  supportPhone: "+91 93444 82370",
  address: "Chennai,T-Nagar, Tamil Nadu, India",
  socials: {
    facebook: "https://www.facebook.com/aristostechindiapvt",
    instagram: "https://www.instagram.com/aristostech_india_/",
    whatsapp: "https://api.whatsapp.com/send?phone=+919344482370",
    youtube: "#",
  },
  features: {
    cod: true,
    freeDelivery: true,
    returns: true,
  },
};

const Dynamic_Footer = ({Shop,isShopBasePage}) => {
  const store = STORE_FOOTER_DATA;

  return (

//     <footer className="bg-gray-950 text-gray-300 pt-14">
//       <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
//         {/* BRAND */}
//         <div>
//           <h3 className="text-white text-2xl font-bold mb-2">
//             {Shop?.shopName}
//           </h3>
//           <p className="text-sm text-gray-400 leading-relaxed line-clamp-4">
//             {Shop?.description}
//           </p>
//         </div>
// {/* QUICK LINKS */}
// <div>
//   <h4 className="text-white font-semibold mb-4">Quick Links</h4>

//   <ul className="space-y-3 text-sm">
//     {["Shop", "Orders", "Wishlist", "Track Order"].map((item) => (
//       <li
//         key={item}
//         className="group flex items-center gap-2 cursor-pointer
//                    text-gray-400 hover:text-white transition-all duration-200"
//       >
//         <span
//           className="opacity-100 -translate-x-2
//                      group-hover:opacity-100 group-hover:translate-x-0
//                      transition-all duration-200"
//         >
//           →
//         </span>

//         <span className="group-hover:translate-x-1 transition-all duration-200">
//           {item}
//         </span>
//       </li>
//     ))}
//   </ul>
// </div>


//         {/* SUPPORT */}
//         <div>
//           <h4 className="text-white font-semibold mb-4">Support</h4>
//           <ul className="space-y-3 text-sm text-gray-400">
//             <li className="flex items-center gap-2">
//               <Mail size={15} /> {store.supportEmail}
//             </li>
//             <li className="flex items-center gap-2">
//               <Phone size={15} /> {store.supportPhone}
//             </li>
//             <li className="flex items-start gap-2">
//               <MapPin size={15} /> {store.address}
//             </li>
//           </ul>
//         </div>

//         {/* SOCIAL + TRUST */}
//         <div>
//           <h4 className="text-white font-semibold mb-4">Connect</h4>

//           <div className="flex gap-4 mb-6">
//             <a
//               target="_blank"
//               href={store.socials.facebook}
//               className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
//             >
//               <Facebook size={18} />
//             </a>
//             <a
//               target="_blank"
//               href={store.socials.instagram}
//               className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
//             >
//               <Instagram size={18} />
//             </a>
//             <a
//               target="_blank"
//               href={store.socials.whatsapp}
//               className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
//             >
//               <BsWhatsapp size={18} />
//             </a>
//             <a
//               target="_blank"
//               href={store.socials.youtube}
//               className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
//             >
//               <Youtube size={18} />
//             </a>
//           </div>

//           <div className="text-xs space-y-1 text-gray-400">
//             {store.features.cod && <p>✔ Cash on Delivery</p>}
//             {store.features.freeDelivery && <p>✔ Free Delivery</p>}
//             {store.features.returns && <p>✔ Secure Payment</p>}
//           </div>
//         </div>
//       </div>

//       {/* BOTTOM BAR */}
//       <div className="border-t border-gray-800 mt-12 py-4 text-center text-xs text-gray-500">
//         © {new Date().getFullYear()} {Shop?.shopName}. All rights reserved.
//       </div>
//     </footer>
<footer className={`bg-gray-950 text-gray-300 ${isShopBasePage? 'pt-14 sm:pt-20' : 'pt-10'} absolute bottom-0 left-0 w-full max-w-9xl`}>
  <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-10">

{/* BRAND */}
<div>
  <Link to={`/${Shop?.shopUsername}`}
    className="flex items-center gap-3 mb-3 group"
    aria-label="Go to shop home"
  >
    {/* LOGO */}
    {Shop?.logo?.url ? (
      <img
        src={Shop.logo.url}
        alt={Shop.shopName}
        className="
          w-10 h-10
          object-contain
          rounded
      
          p-1
          transition-transform
          group-hover:scale-105
        "
      />
    ) : (
      <div
        className="
          w-10 h-10
          rounded
          bg-gray-800
          flex items-center justify-center
          text-white font-bold
        "
      >
        {Shop?.shopName?.charAt(0)}
      </div>
    )}

    {/* NAME */}
    <h3 className="text-white text-2xl font-bold">
      {Shop?.shopName}
    </h3>
  </Link>

  <p className="text-sm text-gray-400 leading-relaxed line-clamp-4">
    {Shop?.description}
  </p>

  <p className="text-xs text-gray-500 mt-3">
    {Shop?.type} · {Shop?.city}, {Shop?.state}
  </p>
</div>


    {/* QUICK LINKS */}
    <div>
      <h4 className="text-white font-semibold mb-4">Quick Links</h4>

      <ul className="space-y-3 text-sm">
        {[
          { label: "Shop", href: `/${Shop?.shopUsername}` },
          { label: "Categories", href: "/categories" },
          { label: "Track Order", href: "/track-order" },
          { label: "Contact Us", href: "#contact" },
        ].map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="
                flex items-center gap-2
                text-gray-400 hover:text-white
                transition-all duration-200
                group
              "
            >
              <span className="group-hover:translate-x-1 transition">→</span>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>

    {/* SUPPORT */}
    <div>
      <h4 className="text-white font-semibold mb-4">Contact & Support</h4>

      <ul className="space-y-3 text-sm text-gray-400">
        {Shop?.phone && (
          <li className="flex items-center gap-2">
            <Phone size={15} /> {Shop.phone}
          </li>
        )}

        <li className="flex items-start gap-2">
          <MapPin size={15} />
          {Shop?.addressLine1}, {Shop?.city} – {Shop?.pincode}
        </li>

        {Shop?.upiId && (
          <li className="flex items-center gap-2">
            <CreditCard size={15} />
            UPI Accepted
          </li>
        )}
      </ul>
    </div>

    {/* SOCIAL + TRUST */}
    <div>
      <h4 className="text-white font-semibold mb-3">Connect & Trust</h4>

      {/* SOCIALS */}
      <div className="flex gap-3 mb-5">
{Shop?.whatsapp && (
  <a
    href={`https://wa.me/${Shop?.whatsapp?.countryCode}${Shop?.whatsapp?.number}?text=Hi%20I%20have%20a%20question%20about%20your%20store`}
    target="_blank"
    rel="noopener noreferrer"
    className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
  >
    <FaWhatsapp size={16} />
  </a>
)}


        {Shop?.facebook && (
          <a
            href={Shop.facebook}
            target="_blank"
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
          >
            <Facebook size={16} />
          </a>
        )}
        {Shop?.instagram && (
          <a
            href={Shop.instagram}
            target="_blank"
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
          >
            <Instagram size={16} />
          </a>
        )}
        {Shop?.youtube && (
          <a
            href={Shop.youtube}
            target="_blank"
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
          >
            <Youtube size={16} />
          </a>
        )}
      </div>

      {/* TRUST BADGES */}
      <ul className="text-xs text-gray-400 space-y-2">
        <li className="flex items-center gap-2">
          ✔ Secure Payments
        </li>
        <li className="flex items-center gap-2">
          ✔ Local Trusted Seller
        </li>
        {Shop?.freeDeliveryLimit && (
          <li className="flex items-center gap-2">
            ✔ Free delivery above ₹{Shop.freeDeliveryLimit}
          </li>
        )}
      </ul>
    </div>
  </div>

  {/* BOTTOM BAR */}
  <div className="border-t border-gray-800 mt-12 py-4 text-center text-xs text-gray-500">
    © {new Date().getFullYear()} {Shop?.shopName}. All rights reserved.
  </div>
</footer>

  );
};

export default Dynamic_Footer;

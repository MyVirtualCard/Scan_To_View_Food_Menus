import {
  Facebook,
  Instagram,
  Phone,
  Mail,
  MapPin,
  Youtube,
} from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";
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

const Static_Footer = () => {
  const store = STORE_FOOTER_DATA;

  return (
    <footer className="bg-gray-950 text-gray-300 pt-14">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* BRAND */}
        <div>
          <h3 className="text-white text-2xl font-bold mb-2">
            {store.storeName}
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            {store.tagline}
          </p>
        </div>
{/* QUICK LINKS */}
<div>
  <h4 className="text-white font-semibold mb-4">Quick Links</h4>

  <ul className="space-y-3 text-sm">
    {["Shop", "Orders", "Wishlist", "Track Order"].map((item) => (
      <li
        key={item}
        className="group flex items-center gap-2 cursor-pointer
                   text-gray-400 hover:text-white transition-all duration-200"
      >
        <span
          className="opacity-0 -translate-x-2
                     group-hover:opacity-100 group-hover:translate-x-0
                     transition-all duration-200"
        >
          →
        </span>

        <span className="group-hover:translate-x-1 transition-all duration-200">
          {item}
        </span>
      </li>
    ))}
  </ul>
</div>


        {/* SUPPORT */}
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <Mail size={15} /> {store.supportEmail}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} /> {store.supportPhone}
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={15} /> {store.address}
            </li>
          </ul>
        </div>

        {/* SOCIAL + TRUST */}
        <div>
          <h4 className="text-white font-semibold mb-4">Connect</h4>

          <div className="flex gap-4 mb-6">
            <a
              target="_blank"
              href={store.socials.facebook}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
            >
              <Facebook size={18} />
            </a>
            <a
              target="_blank"
              href={store.socials.instagram}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
            >
              <Instagram size={18} />
            </a>
            <a
              target="_blank"
              href={store.socials.whatsapp}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
            >
              <BsWhatsapp size={18} />
            </a>
            <a
              target="_blank"
              href={store.socials.youtube}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition"
            >
              <Youtube size={18} />
            </a>
          </div>

          <div className="text-xs space-y-1 text-gray-400">
            {store.features.cod && <p>✔ Cash on Delivery</p>}
            {store.features.freeDelivery && <p>✔ Free Delivery</p>}
            {store.features.returns && <p>✔ Secure Payment</p>}
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 mt-12 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {store.storeName}. All rights reserved.
      </div>
    </footer>
  );
};

export default Static_Footer;

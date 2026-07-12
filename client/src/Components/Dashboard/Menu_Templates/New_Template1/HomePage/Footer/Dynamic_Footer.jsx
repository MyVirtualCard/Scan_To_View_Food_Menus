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
import { color, motion } from "framer-motion";
import { Store, BadgeCheck } from "lucide-react";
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

const Dynamic_Footer = ({ Shop, isShopBasePage, mobileNavbarStyle }) => {
  const primary = mobileNavbarStyle?.backgroundColor || "#1f2937";

  return (
    <footer
      className={`z-850 w-full ${isShopBasePage ? "pt-10" : "pt-10"}`}
      style={{
        background: `linear-gradient(to bottom, ${primary}, ${primary})`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 pb-10">
        {/* 🔥 TOP GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* BRAND */}
          <div>
            <div className="flex gap-3 mb-3">
              {/* <Link to={`/${Shop?.shopUsername}`} className="block mb-4">
                {Shop?.logo?.url ? (
                  <img src={Shop.logo.url} className="h-12 object-contain" />
                ) : (
                  <div className="w-12 h-12 bg-white text-black flex items-center justify-center rounded font-bold">
                    {Shop?.shopName?.[0]}
                  </div>
                )}
              </Link> */}
{/* 
              <div className="flex flex-col">
                <div
                  className="flex  font-bold"
                  style={{
                    // background: `${mobileNavbarStyle?.backgroundColor || "#ffffff"}`,
                    color: `${mobileNavbarStyle?.iconColor || "#fff"}`,
                  }}
                >
                  {Shop?.shopName}
                </div>
                <small
                  className="flex  font-semibold"
                  style={{
        
                    color: `${mobileNavbarStyle?.text || "#fff"}`,
                  }}
                >
                  {Shop?.type}
                </small>
              </div> */}




              {/* SHOP INFO */}

<motion.div

initial={{
  opacity:0,
  x:-15
}}

animate={{
  opacity:1,
  x:0
}}

transition={{
  duration:.4
}}

className="
  flex
  items-center
  gap-2

  min-w-0
"
>


{/* Store Icon */}

<motion.div

animate={{
  scale:[1,1.08,1]
}}

transition={{
  duration:2,
  repeat:Infinity
}}

style={{
  background:
    `${mobileNavbarStyle?.iconColor}20`
}}

className="
  w-9
  h-9

  rounded-full

  flex
  items-center
  justify-center

  shrink-0
"
>

<Store
size={18}

style={{
 color:
 mobileNavbarStyle?.iconColor || "#35A853"
}}

/>

</motion.div>





{/* TEXT */}


<div
className="
flex
flex-col

overflow-hidden
"
>



{/* SHOP NAME */}


<div
className="
flex
items-center
gap-1

font-black

text-sm
sm:text-base

truncate
"

style={{
color:
mobileNavbarStyle?.iconColor ||
"#111827"
}}

>


<span className="truncate">

{Shop?.shopName}

</span>



<motion.span

initial={{
scale:0
}}

animate={{
scale:1
}}

transition={{
delay:.3
}}

>


<BadgeCheck

size={15}

className="
text-blue-500
bg-white rounded-full
"

/>


</motion.span>


</div>





{/* SHOP TYPE */}


<div
className="
flex
items-center
gap-1
pt-2
"
>



<span
className="
text-[10px]

bg-green-50

text-green-600

px-1.5
py-[1px]

rounded-full

font-bold
"
>

OPEN

</span>


</div>



</div>



</motion.div>
            </div>

            <p className="text-sm leading-relaxed"   style={{
        
                    color: `${mobileNavbarStyle?.text || "#fff"}`,
                  }}>
              {Shop?.description || "Shop with confidence and fast delivery."}
            </p>

            <p className="text-xs  mt-3"   style={{
        
                    color: `${mobileNavbarStyle?.iconColor || "#fff"}`,
                  }}>
              {Shop?.type} · {Shop?.city}
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Explore
            </h4>

            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", href: `/${Shop?.shopUsername}` },
                { label: "Categories", href: `/${Shop?.shopUsername}/categories` },
                { label: "Top Picks", href: `/${Shop?.shopUsername}/top-picks` },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className=" hover:text-white transition"
                      style={{
        
                    color: `${mobileNavbarStyle?.iconColor || "#fff"}`,
                  }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wide">
              Contact
            </h4>

            <div className="space-y-2 text-sm "   style={{
        
                    color: `${mobileNavbarStyle?.iconColor || "#fff"}`,
                  }}>
              {Shop?.phone && (
                <div className="flex items-center gap-2">
                  <Phone size={14} /> {Shop.phone}
                </div>
              )}

              <div className="flex items-start gap-2">
                <MapPin size={14} />
                <span>
                  {Shop?.addressLine1}, {Shop?.city}
                </span>
              </div>
            </div>
          </div>

          {/* SOCIAL + TRUST */}
          <div>
            <h4 className="text-white font-semibold mb-1 text-sm uppercase tracking-wide">
              Stay Connected
            </h4>

            {/* SOCIAL */}
            <div className="flex gap-3 mb-4">
              {Shop?.whatsapp && (
                <a
                  href={`https://wa.me/${Shop?.whatsapp?.countryCode}${Shop?.whatsapp?.number}`}
                  target="_blank"
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition"
                       style={{
                    background: `${mobileNavbarStyle?.backgroundColor || "#ffffff"}`,
                    color: `${mobileNavbarStyle?.text || "#fff"}`,
                  }}
                >
                  <FaWhatsapp size={16} />
                </a>
              )}

              {Shop?.instagram && (
                <a
                  href={Shop.instagram}
                  target="_blank"
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20"
                >
                  <Instagram size={16} />
                </a>
              )}

              {Shop?.facebook && (
                <a
                  href={Shop.facebook}
                  target="_blank"
                  className="p-2 bg-white/10 rounded-full hover:bg-white/20"
                >
                  <Facebook size={16} />
                </a>
              )}
            </div>

            {/* TRUST */}
           {/* TRUST BADGES */}

<div
  className="
    mt-4
    grid
    grid-cols-1
    gap-2

    text-xs
  
  "
    style={{
        
                    color: `${mobileNavbarStyle?.iconColor || "#fff"}`,
                  }}
>

  {/* Payment */}

  <div
    className="
      flex
      items-center
      gap-2
    "
  >

    <span className="text-green-600">
      🔒
    </span>

    <span>
      Safe & Secure Payments
    </span>

  </div>




  {/* Seller */}

  <div
    className="
      flex
      items-center
      gap-2
    "
  >

    <span className="text-green-600">
      ✅
    </span>

    <span>
      Verified Trusted Store
    </span>

  </div>





  {/* Delivery */}

  {
    Shop?.freeDeliveryLimit > 0 && (

      <div
        className="
          flex
          items-center
          gap-2
        "
      >

        <span>
          🚚
        </span>


        <span>

          Free delivery on orders above 

          <b className="text-gray-700">
            {" "}₹{Shop.freeDeliveryLimit}
          </b>

        </span>


      </div>

    )
  }





  {/* Support */}

  <div
    className="
      flex
      items-center
      gap-2
    "
  >

    <span>
      💬
    </span>

    <span>
      Customer support available
    </span>

  </div>



</div>
          </div>
        </div>

        {/* 🔥 BOTTOM BAR */}
        <div className="mt-10 border-t border-gray-300 pt-4 flex flex-col sm:flex-row justify-between items-center text-xs" style={{color:mobileNavbarStyle?.iconColor}}>
          <span>
            © {new Date().getFullYear()} {Shop?.shopName}
          </span>

          <span className="mt-2 sm:mt-0">Powered by OnlineShop4U</span>
        </div>
      </div>
    </footer>
  );
};

export default Dynamic_Footer;

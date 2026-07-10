// import React from "react";
// import { motion } from "framer-motion";
// import {
//   Truck,
//   RotateCcw,
//   Lock,
//   Headphones,
//   PackageSearch,
// } from "lucide-react";

// const features = [
//   {
//     icon: Lock,
//     title: "Secure Payments",
//     desc: "All transactions are protected with industry-grade encryption.",
//     color: "text-blue-600 bg-blue-50",
//   },
//   {
//     icon: Truck,
//     title: "Free & Fast Delivery",
//     desc: "Enjoy free shipping on eligible orders with quick doorstep delivery.",
//     color: "text-emerald-600 bg-emerald-50",
//   },
 
//   {
//     icon: PackageSearch,
//     title: "Order Tracking",
//     desc: "Track your order status in real-time from dispatch to delivery.",
//     color: "text-purple-600 bg-purple-50",
//   },
//   {
//     icon: Headphones,
//     title: "24/7 Support",
//     desc: "Our support team is available anytime to help you.",
//     color: "text-pink-600 bg-pink-50",
//   },
// ];

// const containerVariants = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.15,
//     },
//   },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.5, ease: "easeOut" },
//   },
// };
// const hexToRGBA = (hex, alpha = 0.5) => {
//   if (!hex) return `rgba(0,0,0,${alpha})`;

//   const clean = hex.replace("#", "");
//   const bigint = parseInt(clean, 16);

//   const r = (bigint >> 16) & 255;
//   const g = (bigint >> 8) & 255;
//   const b = bigint & 255;

//   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// };
// export default function FeatureSection({mobileNavbarStyle}) {
//   return (
//     <div className="w-full px-2 pt-10 pb-15  bg-gradient-to-br from-[#c6c9c4] via-[#ffffff] to-[#c6c9c4] mx-auto flex flex-col place-items-center justify-center"   style={{
//     background: `${hexToRGBA(mobileNavbarStyle?.iconColor, 0.5) || "#ffffff"}`,
//     color:`${mobileNavbarStyle?.color || '#000'}`
//   }}>
//       <div className="text-center mb-5 sm:mb-10 sm:px-4 px-2">
//   <h3 className="text-2xl font-bold text-gray-900">
//     Why Shop With Us
//   </h3>
//   <p className="mt-2 text-sm text-gray-500 w-full sm:max-w-xl mx-auto">
//     Trusted services designed to give you a safe, fast, and hassle-free shopping experience.
//   </p>
// </div>

//       <motion.div
//         variants={containerVariants}
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, margin: "-100px" }}
//         className="
//          w-full sm:max-w-9xl place-content-center
//           grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3
//           sm:gap-6 sm:px-4 place-items-center mx-auto
//         "
//       >
//         {features.map((item, index) => {
//           const Icon = item.icon;

//           return (
//             <motion.div
//               key={index}
//               variants={itemVariants}
//               className="
//                 bg-white
//                 border border-gray-300
//                 sm:rounded-xl
//                 p-2
//                 sm:p-5
//                 text-center
//                 shadow-sm
//                 hover:shadow-md
//                 transition-shadow
//                 sm:min-h-[200px] sm:max-h-[200px]
//               "
//             >
//               <div
//                 className={`
//                   mx-auto w-14 h-14
//                   rounded-full
//                   flex items-center justify-center
//                   ${item.color}
//                 `}
//               >
//                 <Icon size={window.innerWidth>767 ? 40 : 35}  strokeWidth={1.8} />
//               </div>

//               <h4 className="mt-4 text-sm font-semibold text-gray-900">
//                 {item.title}
//               </h4>

//               <p className="mt-2 text-xs text-gray-500 leading-relaxed">
//                 {item.desc}
//               </p>
//             </motion.div>
//           );
//         })}
//       </motion.div>
//     </div>
//   );
// }


import React from "react";
import { motion } from "framer-motion";

import {
  Truck,
  Lock,
  Headphones,
  PackageSearch,
  BadgeCheck,
  BadgePercent,
} from "lucide-react";


const features = [
  {
    icon: Lock,
    title: "Safe Payments",
    desc: "Shop confidently with secure and protected transactions.",
  },

  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Get your favourite products delivered quickly.",
  },

  {
    icon: PackageSearch,
    title: "Order Updates",
    desc: "Stay informed with your latest order progress.",
  },

  {
    icon: BadgeCheck,
    title: "Quality Checked",
    desc: "Products are verified to give you a better experience.",
  },

  {
    icon: BadgePercent,
    title: "Best Deals",
    desc: "Enjoy exciting offers and special discounts.",
  },

  {
    icon: Headphones,
    title: "Customer Help",
    desc: "Get assistance whenever you need support.",
  },
];



const hexToRGBA = (hex, alpha = 0.2) => {

  if (!hex) return `rgba(53,168,83,${alpha})`;

  const clean = hex.replace("#","");

  const value = parseInt(clean,16);


  return `rgba(
    ${(value >> 16) & 255},
    ${(value >> 8) & 255},
    ${value & 255},
    ${alpha}
  )`;

};





export default function FeatureSection({
  mobileNavbarStyle
}){


const theme =
mobileNavbarStyle?.backgroundColor || "#35A853";



return (

<section

style={{
background:
`
linear-gradient(
135deg,
${hexToRGBA(theme,.18)},
#ffffff,
${hexToRGBA(theme,.10)}
)
`
}}


className="
relative

overflow-hidden

px-3

py-4
"
>


{/* decoration */}
<div
style={{
background:hexToRGBA(theme,.35)
}}

className="
absolute
-top-20
-right-10

w-56
h-56

rounded-full

blur-3xl
"
/>





{/* Header */}

<motion.div

initial={{
opacity:0,
y:20
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

className="
relative

text-center

mb-8
"
>


<span

style={{
color:theme,
background:hexToRGBA(theme,.12)
}}

className="
inline-flex

px-4
py-1.5

rounded-full

text-xs

font-bold

mb-3
"
>

⭐ Shopping Benefits


</span>




<h2
className="
text-2xl
sm:text-4xl

font-black

text-gray-900
"
>

Why Shop With Us

</h2>



<p
className="
mt-3

text-sm

text-gray-500

max-w-xl

mx-auto
"
>

Everything designed for a smooth and trusted shopping experience.

</p>


</motion.div>







{/* Features */}

<div
className="
grid

grid-cols-2
md:grid-cols-3
lg:grid-cols-6

gap-3
sm:gap-5
"
>


{
features.map((item,index)=>{


const Icon=item.icon;


return (

<motion.div

key={index}


initial={{
opacity:0,
scale:.9,
y:30
}}

whileInView={{
opacity:1,
scale:1,
y:0
}}

transition={{
delay:index*.08
}}


whileHover={{
y:-6
}}


viewport={{
once:true
}}


className="
bg-white/90

rounded-2xl

border
border-gray-100


p-4


text-center


shadow-[0_8px_25px_rgba(0,0,0,.08)]


transition-all
"
>




<motion.div

animate={{
scale:[1,1.08,1]
}}

transition={{
duration:2,
repeat:Infinity
}}


style={{
background:hexToRGBA(theme,.12),
color:theme
}}


className="
mx-auto

w-14
h-14

rounded-full

flex
items-center
justify-center

mb-4
"
>


<Icon
size={30}
strokeWidth={1.8}
/>


</motion.div>





<h4
className="
text-sm

font-bold

text-gray-900
"
>

{item.title}

</h4>



<p
className="
mt-2

text-xs

leading-relaxed

text-gray-500
"
>

{item.desc}

</p>




</motion.div>

)


})

}


</div>



</section>

)

}
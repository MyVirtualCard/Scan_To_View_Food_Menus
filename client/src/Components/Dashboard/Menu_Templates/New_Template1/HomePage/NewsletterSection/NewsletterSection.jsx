// import { motion } from "framer-motion";
// import { Mail, CheckCircle } from "lucide-react";

// const DUMMY_NEWSLETTER_CONFIG = {
//   enabled: true,
//   title: "Get Deals & Updates",
//   subtitle: "Subscribe to receive special offers, price drops, and new arrivals.",
//   perks: [
//     "Exclusive subscriber discounts",
//     "Early access to sales",
//     "New product alerts",
//   ],
//   ctaText: "Subscribe",
// };

// export default function NewsletterSection({ config,mobileNavbarStyle }) {
//   // 🔑 Decide final config
//   const finalConfig =
//     config === undefined || config === null
//       ? DUMMY_NEWSLETTER_CONFIG
//       : config;

//   // ❌ Explicitly disabled by admin
//   if (finalConfig?.enabled === false) return null;

//   return (
//     <div className="w-full bg-gray-50 pb-16 sm:py-16 sm:px-4">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.6 }}
//         viewport={{ once: true }}
//         className="
//           w-full sm:max-w-9xl mx-auto
//           bg-white
//           border border-gray-200
//           rounded-none
//           shadow-sm
//           p-4 md:p-12
//           grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-10
//         "
//       >
//         {/* LEFT – VALUE */}
//         <div>
//           <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
//             {finalConfig.title}
//           </h3>

//           <p className="text-gray-600 mt-3 max-w-md">
//             {finalConfig.subtitle}
//           </p>

//           <ul className="mt-5 space-y-2">
//             {finalConfig.perks.map((perk, i) => (
//               <li
//                 key={i}
//                 className="flex items-center gap-2 text-sm text-gray-700"
//               >
//                 <CheckCircle size={16}  style={{
//     color:`${mobileNavbarStyle?.backgroundColor || '#000'}`
//   }}/>
//                 {perk}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* RIGHT – ACTION */}
//         <div className="flex flex-col justify-center">
//           <form
//             className="
//               flex flex-col sm:flex-row
//               gap-3
//               bg-gray-100
//               p-2
//               rounded-xl
//             "
//           >
//             <div className="flex items-center gap-2 sm:px-3 bg-white rounded-lg flex-1 relative">
//               <Mail size={18} className="text-gray-400 absolute left-2 sm:left-5" />
//               <input
//                 type="email"
//                 required
//                 placeholder="Enter your email"
//                 className="w-full py-3 px-8 text-sm text-gray-700 focus:outline-none border border-gray-300"
//               />
//             </div>

//           <p className="text-xs text-gray-500 sm:mt-3 pl-1 sm:pl-5 block sm:hidden">
//             No spam. Unsubscribe anytime.
//           </p>
//             <button
//               type="submit"
//               className="
//                 px-6 py-3
//                 rounded-sm
//                 bg-gray-900 text-white
//                 text-sm font-semibold
//                 hover:bg-black
//                 transition
//               "
//                 style={{
//     background:`${mobileNavbarStyle?.backgroundColor || '#000'}`,
//         color:`${mobileNavbarStyle?.color || '#000'}`,
//   }}
//             >
//               {finalConfig.ctaText} Now
//             </button>
//           </form>

//           <p className="text-xs text-gray-500 sm:mt-3 pl-3 sm:pl-5 hidden sm:block">
//             No spam. Unsubscribe anytime.
//           </p>
//         </div>
//       </motion.div>
//     </div>
//   );
// }


import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Mail,
  CheckCircle,
  Send,
  Bell,
  Gift,
  ShieldCheck,
} from "lucide-react";


const DEFAULT_CONFIG = {
  enabled:true,

  title:"Never Miss a Deal",

  subtitle:
  "Join our shopping community and get exclusive offers, new arrivals and updates.",

  perks:[
    "Member only discounts",
    "Latest product updates",
    "Special festival offers",
  ],

  ctaText:"Subscribe"
};





const hexToRGBA=(hex,alpha=.15)=>{

if(!hex) return `rgba(53,168,83,${alpha})`;

let value=parseInt(
hex.replace("#",""),
16
);


return `
rgba(
${(value>>16)&255},
${(value>>8)&255},
${value&255},
${alpha}
)
`;

};





export default function NewsletterSection({
config,
mobileNavbarStyle
}){


const finalConfig =
config || DEFAULT_CONFIG;


if(finalConfig.enabled===false)
return null;



const theme =
mobileNavbarStyle?.backgroundColor ||
"#35A853";



const [email,setEmail]=useState("");

const [loading,setLoading]=useState(false);

const [success,setSuccess]=useState(false);





const handleSubmit=(e)=>{

e.preventDefault();


if(!email) return;


setLoading(true);


// API call here

setTimeout(()=>{


setLoading(false);

setSuccess(true);

setEmail("");


},1000);



};







return (

<section

style={{
background:
`
linear-gradient(
135deg,
${hexToRGBA(theme,.18)},
#fff,
${hexToRGBA(theme,.08)}
)
`
}}


className="
relative

overflow-hidden

px-3

py-14
"
>




{/* glow */}

<div

style={{
background:hexToRGBA(theme,.35)
}}

className="
absolute
-bottom-20
-right-10

w-56
h-56

rounded-full

blur-3xl
"
/>







<motion.div

initial={{
opacity:0,
y:40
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

max-w-6xl

mx-auto


bg-white/90

backdrop-blur-xl


rounded-xl


border
border-white


shadow-[0_15px_45px_rgba(0,0,0,.10)]


p-5
md:p-10


grid
grid-cols-1
md:grid-cols-2

gap-8
"
>






{/* LEFT */}



<div>



<div

style={{
background:hexToRGBA(theme,.12),
color:theme
}}

className="
inline-flex
items-center
gap-2


px-4
py-1.5

rounded-full

text-xs

font-bold

mb-4
"
>


<Gift size={15}/>

Special Offers


</div>






<h2
className="
text-3xl

md:text-4xl

font-black

text-gray-900
"
>

{finalConfig.title}

</h2>





<p
className="
mt-3

text-sm

leading-6

text-gray-500

max-w-md
"
>

{finalConfig.subtitle}

</p>








<div

className="
mt-6

space-y-3
"
>


{
finalConfig.perks.map((item,index)=>(


<div

key={index}


className="
flex
items-center
gap-3

text-sm

font-medium

text-gray-700
"
>


<CheckCircle

size={18}

style={{
color:theme
}}

/>


{item}


</div>


))

}



</div>




</div>









{/* RIGHT */}



<div

className="
flex
flex-col

justify-center
"
>




<form

onSubmit={handleSubmit}


className="
bg-gray-50

border
border-gray-100

rounded-2xl

p-3


space-y-3
"
>



<div

className="
relative
"
>


<Mail

size={18}

className="
absolute

left-4
top-1/2

-translate-y-1/2

text-gray-400
"
/>



<input

value={email}


onChange={(e)=>
setEmail(e.target.value)
}


type="email"

placeholder="Enter your email address"


className="
w-full

rounded-xl

border
border-gray-200


py-4
pl-12
pr-4


text-sm


outline-none


focus:border-green-400
"

/>



</div>






<motion.button

whileTap={{
scale:.95
}}


disabled={loading}


style={{
background:theme,
color:
mobileNavbarStyle?.color ||
"#fff"
}}


className="
w-full

flex
items-center
justify-center
gap-2


py-4


rounded-sm


font-bold


shadow-lg


transition
"
>



{
loading

?

"Subscribing..."

:

<>

{finalConfig.ctaText}

<Send size={17}/>

</>

}



</motion.button>





</form>






<AnimatePresence>

{
success && (


<motion.div

initial={{
opacity:0,
y:10
}}

animate={{
opacity:1,
y:0
}}


className="
mt-4

flex
items-center
gap-2

text-sm

text-green-600

font-bold
"
>


<ShieldCheck size={18}/>

Subscribed successfully


</motion.div>


)

}


</AnimatePresence>






<p
className="
mt-4

text-xs

text-gray-500

flex
items-center
gap-1
"
>


<Bell size={14}/>

No spam. Only useful updates.


</p>





</div>




</motion.div>


</section>

)

}
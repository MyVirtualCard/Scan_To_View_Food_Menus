import { Check, CheckCircle, Info, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Dialog } from "@headlessui/react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Gift,
  Clock3,
  CheckCircle2,
  Rocket,
  Store,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { AppContext } from "../../../../Context/Global_Context";
const PLAN_MAP = {
  "Welcome Plan": {
    monthly: { price: 999, duration: "1M" },
    yearly: { price: 6999, duration: "1Y" },
  },
  "Starter Plan": {
    monthly: { price: 1999, duration: "1M" },
    yearly: { price: 9999, duration: "1Y" },
  },
  "Business Plan": {
    monthly: { price: 3999, duration: "1M" },
    yearly: { price: 14999, duration: "1Y" },
  },
  "Premium Plan": {
    monthly: { price: 4999, duration: "1M" },
    yearly: { price: 24999, duration: "1Y" },
  },
};

const BASE_PLANS = [

  {
    name: "Welcome Plan",
    color: "bg-orange-100",
    textColor: "text-orange-700",
    btnColor: "bg-orange-500",
    features: [
        "Sub Domain",
        "1 Online Store",
        "30 Products",
        "5 Categories",
        "Email / WhatsApp Enquiry",
        "Product Management",
        "Categories & Filters",
        "Shopping Cart",
        "Customer Registration & Login",
        "Wishlist",
        "SEO Features",
        "Analytics & Reports",
        "Mobile Responsive Design",
        "Pre-built templates",
        "Seller panel",
        "WhatsApp chat integration",

      ],
    note: "* Great for Growing Brands",
  },
  {
    name: "Starter Plan",
    color: "bg-violet-100",
    textColor: "text-violet-700",
    btnColor: "bg-violet-500",
        features: [
        "Custom Domain",
        "1 Online Store",
        "75 Products",
        "10 Categories",
        "Product Management",
        "Categories & Filters",
        "Shopping Cart",
        "Customer Registration & Login",
        "Wishlist",
        "Coupon Management",
        "Payment Gateway Integration",
        "Order Management & Tracking",
        "SEO Features",
        "Analytics & Reports",
        "Mobile Responsive Design",
        "Pre-built templates",
        "With Android app",
        "Seller panel",
        "WhatsApp chat integration",
        "App publishing support",
        "Dynamic Theme setup",
        "Custom Domain & Sub-Domain Management",
             "Easy to handle Orders",
        "Secure deliver With OTP for Out Of Delivery",
        "Razorpay Payment Gateway",
        "Android App Integration",
      ],
    note: "* Great for Startups",
  },
  {
    name: "Business Plan",
    color: "bg-lime-100",
    textColor: "text-lime-700",
    btnColor: "bg-lime-500",
    label: "POPULAR",
    features: [
        "Custom Domain",
        "1 Online Store",
        "150 Products",
        "15 Categories",
        "Product Management",
        "Categories & Filters",
        "Shopping Cart",
        "Customer Registration & Login",
        "Wishlist",
        "Coupon Management",
        "Payment Gateway Integration",
        "Order Management & Tracking",
        "SEO Features",
        "Analytics & Reports",
        "Mobile Responsive Design",
        "Pre-built templates",
        "With Android app",
        "Seller panel",
        "WhatsApp chat integration",
        "App publishing support",
        "Dynamic Theme setup",
        "Custom Domain & Sub-Domain Management",
        "Easy to handle Orders",
        "Secure deliver With OTP for Out Of Delivery",
        "Razorpay Payment Gateway",
        "Android App Integration",
      ],
    note: "* Best for Small Businesses",
  },
  {
    name: "Premium Plan",
    color: "bg-cyan-100",
    textColor: "text-cyan-700",
    btnColor: "bg-cyan-500",
    label: "LIMITED",
   features: [
        "Custom Domain",
        "1 Online Store",
        "300 Products",
        "25 Categories",
        "Product Management",
        "Categories & Filters",
        "Shopping Cart",
        "Customer Registration & Login",
        "Wishlist",
        "Coupon Management",
        "Payment Gateway Integration",
        "Order Management & Tracking",
        "SEO Features",
        "Analytics & Reports",
        "Mobile Responsive Design",
        "Pre-built templates",
        "With Android app",
        "Seller panel",
        "WhatsApp chat integration",
        "App publishing support",
        "Dynamic Theme setup",
        "Custom Domain & Sub-Domain Management",
        "Easy to handle Orders",
        "Secure deliver With OTP for Out Of Delivery",
        "Razorpay Payment Gateway",
        "Android App Integration",
      ],
    note: "* Built for Scaling Businesses",
  },
];

export default function PlanComponent() {
  let{Shop}=useContext(AppContext)
  const [billingMode, setBillingMode] = useState("yearly");
  const [compareModal, setCompareModal] = useState(false);
  const navigate = useNavigate();

  const priceFor = (planName) => PLAN_MAP[planName][billingMode];

const handleSelectPlan = (plan) => {
  const { price: basePrice, duration } = priceFor(plan.name);
  const gst = Math.round(basePrice * 0.18);
  const total = basePrice + gst;

  // Save checkout details for the checkout page
  localStorage.setItem("checkoutPlan", JSON.stringify({
    planName: plan.name,
    basePrice,
    gst,
    total,
    duration,   // ✅ Save duration properly
    billingMode, // (optional: keep track of monthly/yearly for later)
  }));

  navigate("/client/checkout");
};
// Example: Demo expires after July 4, 2026 11:59 PM
// Demo valid for 30 days from now
const DEMO_END_DATE = new Date();
DEMO_END_DATE.setDate(DEMO_END_DATE.getDate() + 30);

const isDemoActive = new Date() < DEMO_END_DATE;

const handleFreeDemo = () => {
  if (!isDemoActive) return;

  // Navigate to demo signup page or open modal
  navigate("/client/free-demo");

  // or
  // setDemoModal(true);
};
const [freeTrial, setFreeTrial] = useState(false);


  const path = location.pathname;

  // normalize
  const shopBasePath = `/${Shop?.shopUsername}`;

  const isHome = path === "/" || path === shopBasePath;

  const isAllowedPage =
    path.includes("/client/pricing")
  return (
    <section className="px-2 pb-10 pt-5 lg:px-2 relative">

{/* Header */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
  className="text-center mb-10"
>

  {/* Title */}
  <div className="flex justify-center items-center gap-2">

    <Sparkles
      className="
        w-7 h-7 
        text-[#35A853]
      "
    />

    <h2
      className="
        text-3xl 
        md:text-4xl 
        font-extrabold 
        text-gray-900
      "
    >
      Choose Your Store Plan
    </h2>

  </div>


  <p
    className="
      mt-3 
      text-gray-500 
      text-sm 
      md:text-base
    "
  >
    Start free today. Upgrade when your online business grows.
  </p>



  {/* Billing Toggle */}
{/* 
  <div
    className="
      mt-6 
      flex 
      justify-center 
      items-center 
      gap-4
    "
  >

    <span
      className={`
        text-sm 
        font-semibold
        ${
          billingMode === "monthly"
            ? "text-gray-900"
            : "text-gray-400"
        }
      `}
    >
      Monthly
    </span>


    <label className="relative inline-flex cursor-pointer">

      <input
        type="checkbox"
        className="sr-only peer"
        checked={billingMode === "yearly"}
        onChange={() =>
          setBillingMode(
            billingMode === "yearly"
              ? "monthly"
              : "yearly"
          )
        }
      />

      <div
        className="
          w-14
          h-7
          bg-gray-300
          rounded-full

          peer-checked:bg-[#35A853]

          after:absolute
          after:top-[3px]
          after:left-[3px]
          after:w-5
          after:h-5
          after:bg-white
          after:rounded-full
          after:transition-all

          peer-checked:after:translate-x-7
        "
      />

    </label>


    <span
      className={`
        text-sm 
        font-semibold
        ${
          billingMode === "yearly"
          ? "text-[#35A853]"
          :"text-gray-400"
        }
      `}
    >
      Yearly
    </span>

  </div>


  {billingMode === "yearly" && (
    <p
      className="
        mt-2 
        text-xs 
        font-semibold 
        text-green-600
      "
    >
      🎉 Best value for growing sellers
    </p>
  )} */}



{/* Plan Options */}

<div
  className="
    mt-6
    flex
    justify-center
    items-center
    gap-6
    flex-wrap
  "
>


  {/* Billing Toggle */}

  <div className="flex items-center gap-3">

    <span
      className={`
        text-sm font-semibold
        ${
          billingMode === "monthly"
          ? "text-gray-900"
          :"text-gray-400"
        }
      `}
    >
      Monthly
    </span>


    <label className="relative inline-flex cursor-pointer">

      <input
        type="checkbox"
        className="sr-only peer"

        checked={billingMode === "yearly"}

        onChange={() =>
          setBillingMode(
            billingMode === "yearly"
            ?"monthly"
            :"yearly"
          )
        }
      />


      <div
        className="
          w-14
          h-7
          bg-gray-300
          rounded-full

          peer-checked:bg-[#35A853]

          after:absolute
          after:top-[3px]
          after:left-[3px]

          after:w-5
          after:h-5

          after:bg-white
          after:rounded-full

          after:transition-all

          peer-checked:after:translate-x-7
        "
      />

    </label>


    <span
      className={`
        text-sm font-semibold
        ${
          billingMode==="yearly"
          ?"text-[#35A853]"
          :"text-gray-400"
        }
      `}
    >
      Yearly
    </span>


  </div>





{!isAllowedPage && <>


  {/* Divider */}

  <div className="hidden sm:block h-6 w-px bg-gray-300"/>
  {/* Free Trial Toggle */}

  <div className="flex items-center gap-3">


    <span
      className={`
        text-sm
        font-bold

        ${
          freeTrial
          ?"text-[#35A853]"
          :"text-gray-500"
        }
      `}
    >
      🎁 Free Trial
    </span>



    <label className="relative inline-flex cursor-pointer">


      <input
        type="checkbox"
        className="sr-only peer"


        checked={freeTrial}


        onChange={(e)=>{

          setFreeTrial(e.target.checked)


          if(e.target.checked){

            handleFreeDemo()

          }

        }}

      />


      <div
        className="
          w-14
          h-7

          bg-gray-300

          rounded-full


          peer-checked:bg-[#35A853]


          after:absolute
          after:top-[3px]
          after:left-[3px]


          after:w-5
          after:h-5

          after:bg-white

          after:rounded-full

          after:transition-all


          peer-checked:after:translate-x-7

        "
      />


    </label>


  </div>

</>}


</div>



{/* Messages */}

<div className="mt-3 text-center">


{
billingMode==="yearly" && (

<p
className="
text-xs
font-semibold
text-green-600
"
>
🎉 Best value for growing sellers
</p>

)
}


{
freeTrial && (

<p
className="
mt-1
text-xs
font-semibold
text-[#35A853]
"
>

🚀 Your free store activation is ready

</p>

)
}


</div>
  {/* Free Activation Box */}

  {/* <div
    className="
      mt-8
      flex
      justify-center
    "
  >

    <div
      className="
        bg-white
        border
        border-green-200

        shadow-xl
        shadow-green-100

        rounded-3xl

        px-6
        py-5

        max-w-xl
        w-full
      "
    >


      <div
        className="
          inline-flex
          bg-green-50
          text-green-700

          px-4
          py-1

          rounded-full

          text-xs
          font-bold

          mb-4
        "
      >
        🎁 30 Days Free Access
      </div>


      <h3
        className="
          text-xl
          font-bold
          text-gray-900
        "
      >
        Launch Your Online Store Today
      </h3>


      <p
        className="
          mt-2
          text-sm
          text-gray-500
        "
      >
        Create products, manage orders and explore all seller tools.
      </p>



      <button
        onClick={handleFreeDemo}

        className="
          mt-5

          inline-flex
          items-center
          justify-center
          gap-2

          w-full
          sm:w-auto

          px-10
          py-3

          rounded-full

          bg-gradient-to-r
          from-[#35A853]
          to-[#4CC766]

          text-white
          font-bold

          shadow-lg
          shadow-green-200

          hover:-translate-y-1
          hover:shadow-green-300

          active:scale-95

          transition-all
        "
      >

        <Store size={20}/>

        Activate Free Store

      </button>



      <div
        className="
          mt-5

          flex
          justify-center
          flex-wrap
          gap-2
        "
      >

        {[
          "No Card Required",
          "Instant Setup",
          "Full Access"
        ].map((item)=>(

          <span
            key={item}

            className="
              bg-gray-50
              border

              px-3
              py-1

              rounded-full

              text-xs
              text-gray-600
            "
          >

            ✓ {item}

          </span>

        ))}


      </div>


    </div>

  </div> */}


</motion.div>
      {/* Plans */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {BASE_PLANS.map((plan, i) => {
          const { price } = priceFor(plan.name);
          return (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className={`${plan.color} rounded-xl shadow-lg p-6 relative flex flex-col justify-between hover:shadow-2xl border border-gray-300 transition`}
            >
              {plan.label && (
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">{plan.label}</div>
              )}
              <div>
                <h3 className={`text-xl font-bold mb-1 ${plan.textColor}`}>{plan.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{plan.note}</p>
                <div className="text-2xl font-bold mb-1">₹{price}</div>
                <div className="text-sm text-gray-600 mb-4">
                  {billingMode === "yearly" ? "1 YEAR" : "1 MONTH (billed monthly)"}
                </div>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <button
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full ${plan.btnColor} text-white py-2 rounded-md font-semibold hover:opacity-90 transition`}
                >
                  Get Started
                </button>
                <p className="text-xs text-center mt-2 text-gray-600">{plan.note}</p>
              </div>
            </motion.div>
          );
        })}
      </div> */}
{/* Plans */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 ">
  {BASE_PLANS.map((plan, i) => {
    const { price } = priceFor(plan.name);

    const isRecommended = plan.label;

    return (
      <motion.div
        key={i}
        whileHover={{ y: -4 }}
        className={`
          relative bg-white rounded-3xl
          border 
          ${
            isRecommended
              ? "border-1 border-[#45995c]"
              : "border-gray-300"
          }
          shadow-[0_8px_30px_rgb(0,0,0,0.08)]
          hover:shadow-2xl
          transition-all duration-300
          px-4 py-10
          flex flex-col
          min-h-[650px]
        `}
      >

{/* Recommended Badge */}
{isRecommended && (
  <div
    className="
      absolute 
      -top-5 
      left-1/2 
      -translate-x-1/2
      z-20
    "
  >
    <div
      className="
        relative
        flex
        items-center
        gap-1.5
        bg-gradient-to-r 
        from-[#579969]
        via-[#579969]
        to-[#73ca8a]
        text-white
        text-xs
        font-bold
        px-4
        py-2
        rounded-full
        shadow-lg
        shadow-green-300/50
        border-1
        border-white
      "
    >

      <span className="text-sm">
        ⭐
      </span>

      Recommended


      {/* bottom arrow */}
      <span
        className="
          absolute
          left-1/2
          -bottom-1.5
          -translate-x-1/2
          w-3
          h-3
          bg-[#257437]
          rotate-45
          -z-10
        "
      />

    </div>
  </div>
)}

        {/* Header */}
        <div className="text-center">

          <h3
            className="
              text-3xl
              font-semibold
              text-blue-900
              mb-2
            "
          >
            {plan.name}
          </h3>

          <p className="text-gray-500 text-sm mb-3">
            {plan.note}
          </p>


          {/* Price */}
          <div className="flex justify-center items-end">

            <span className="text-xl font-bold mr-1 text-green-800">
              ₹
            </span>

            <span
              className="
                text-4xl
                font-bold
                text-green-800
              "
            >
              {price}/
            </span>
      <p
            className="
              mt-0
              font-bold
              text-xl
              text-green-800
            "
          >
            {billingMode === "yearly"
              ? "Yearly"
              : "Monthly"}
          </p>
          </div>


          {/* <p
            className="
              mt-2
              font-semibold
              text-lg
              text-black
            "
          >
            {billingMode === "yearly"
              ? "Yearly"
              : "Monthly"}
          </p> */}

        </div>

{/* Button */}
<button
  onClick={() => handleSelectPlan(plan)}
  className="
    group
    relative
    mt-6
    overflow-hidden

    flex
    items-center
    justify-center
    gap-2

    w-full

    bg-gradient-to-r
    from-[#579969]
    via-[#579969]
    to-[#73ca8a]

    hover:from-[#73ca8a]
    hover:to-[#579969]

    text-white
    py-4

    rounded-full

    font-bold
    text-md

    shadow-xl
    shadow-green-200

    hover:shadow-green-300
    hover:-translate-y-1

    active:scale-95

    transition-all
    duration-300
  "
>

  {/* Shine animation */}
  <span
    className="
      absolute
      inset-0
      -translate-x-full
      bg-gradient-to-r
      from-transparent
      via-white/30
      to-transparent

      group-hover:translate-x-full
      transition-transform
      duration-700
    "
  />

  <span className="relative">
    Pay & Activate
  </span>

  <span
    className="
      relative
      transition-transform
      group-hover:translate-x-1
    "
  >
    🚀
  </span>

</button>

        {/* Features */}
        {/* <ul className="space-y-2 mt-5 flex-grow">

          {plan.features.map((feature, index) => (

            <li
              key={index}
              className="
                flex
                items-start
                gap-2
                text-[14px]
                text-gray-900
              "
            >

              <Check
                className="
                  w-4 h-4
                  text-emerald-600
                  flex-shrink-0
                  mt-1
                "
              />

              <span>
                {feature}
              </span>

            </li>

          ))}

        </ul> */}
{/* Features */}
<ul className="mt-6 space-y-2 flex-grow">

  {plan.features.map((feature, index) => (

    <motion.li
      key={index}

      whileHover={{
        x: 6,
      }}

      transition={{
        duration: 0.2,
      }}

      className="
        group
        flex
        items-center
        gap-3

        rounded-xl

        bg-green-50/50
        hover:bg-green-50

        border
        border-green-100/70

        px-0
        py-0

        text-[14px]
        text-gray-700

        transition-all
        duration-300
      "
    >

      {/* Icon */}
      <div
        className="
          flex
          items-center
          justify-center

          w-6
          h-6

          rounded-full

          bg-green-100

          group-hover:bg-[#35A853]

          transition
        "
      >

        <Check
          className="
            w-4
            h-4

            text-[#35A853]
            group-hover:text-white

            transition
          "
        />

      </div>


      {/* Text */}
      <span
        className="
          font-medium
          leading-relaxed
          group-hover:text-black
        "
      >

        {feature}

      </span>


    </motion.li>

  ))}

</ul>


      </motion.div>
    );
  })}
</div>
      {/* Compare Plans Modal */}
      <Dialog open={compareModal} onClose={() => setCompareModal(false)}>
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-4xl w-full">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" /> Compare All Plans
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full border text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-2 text-left">Features</th>
                    {BASE_PLANS.map((p, i) => (
                      <th key={i} className="p-2 text-center">{p.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {["Custom Domain", "Products", "Categories", "WhatsApp Integration", "Payment Gateway"].map((feature, i) => (
                    <tr key={i} className="border-t">
                      <td className="p-2">{feature}</td>
                      {BASE_PLANS.map((p, j) => (
                        <td key={j} className="p-2 text-center">
                          {p.features.some((f) => f.toLowerCase().includes(feature.toLowerCase())) 
                            ? <CheckCircle className="w-4 h-4 text-green-600 mx-auto" /> 
                            : "-"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 text-right">
              <button onClick={() => setCompareModal(false)} className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">
                Close
              </button>
            </div>
          </div>
        </div>
      </Dialog>
    </section>
  );
}

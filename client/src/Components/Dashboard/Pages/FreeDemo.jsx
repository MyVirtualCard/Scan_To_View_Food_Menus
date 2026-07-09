import React, { useContext, useState } from "react";
import {
  CheckCircle,
  Clock,
  Store,
  ShoppingBag,
  Smartphone,
  Globe,
  ArrowRight,
  Gift,
} from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { useNavigate } from "react-router-dom";
import {
  
  Clock3,
  CheckCircle2,
  Rocket,
  
  ShieldCheck,
  
} from "lucide-react";
import {motion} from 'framer-motion'
import { BiCloset } from "react-icons/bi";
import { GrClose } from "react-icons/gr";
const demoFeatures = [
  "Create your online store",
  "Add products & categories",
  "Receive customer enquiries",
  "Responsive mobile-friendly store",
  "Store management dashboard",
  "Share your store with customers",
];

const FreeDemo = () => {
  let{backendUrl,user}=useContext(AppContext);
  console.log(user)
  let navigate=useNavigate();
const DEMO_END_DATE = new Date();
DEMO_END_DATE.setDate(DEMO_END_DATE.getDate() + 30);

const isDemoActive = new Date() < DEMO_END_DATE;
const [activatingDemo, setActivatingDemo] = useState(false);

const handleFreeDemo = async () => {
  try {
    setActivatingDemo(true);

    const { data } = await axios.post(
      `${backendUrl}/api/subscription/activate-free-demo`,
      {    userId: user.id,
    username: user.username,},
      {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    if (data.success) {
      toast.success("🎉 Free Demo Activated Successfully!");
      navigate("/client/My-Shop");
    } else {
      toast.error(data.message);
    }
  } catch (err) {
    toast.error(
      err.response?.data?.message || "Unable to activate free demo."
    );
    console.error(err);
  } finally {
    setActivatingDemo(false);
  }
};
  return (
    <div className="min-h-screen bg-slate-50 m-0 sm:m-0">

      
{/* Free Demo */}
<section className=" max-w-6xl mx-auto justify-center place-items-center flex">
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
className="
overflow-hidden 
relative 
bg-gradient-to-br 
from-[#eeeeee]
via-[#f0f1f0]
to-[#ececec]
border border-green-50
shadow-xl
"

  >
    <button
  type="button"
  onClick={() => navigate("/client/My-Shop")}
  className="absolute z-900 top-5 right-5 rounded-full bg-white/10 p-2 text-white transition-all duration-200 hover:bg-white/20 hover:rotate-90 focus:outline-none focus:ring-2 focus:ring-white/50"
  aria-label="Close Free Demo"
>
  <GrClose size={24} />
</button>
    <div className="absolute inset-0 overflow-hidden">
  <motion.div
    animate={{
      x: [0, 80, 0],
      y: [0, -50, 0],
    }}
    transition={{
      repeat: Infinity,
      duration: 14,
    }}
className="
absolute 
-left-20 
-top-20 
h-72 
w-72 
blur-3xl
"
  />

  <motion.div
    animate={{
      x: [0, -60, 0],
      y: [0, 60, 0],
    }}
    transition={{
      repeat: Infinity,
      duration: 12,
    }}
className="
absolute 
right-0 
bottom-0 
h-80 
w-80 
rounded-full 
bg-green-400/20 
blur-3xl
"
  />
</div>
    <div className="grid lg:grid-cols-2 ">


{/* Left */}
<div className="
relative 
z-10 
flex 
flex-col 
justify-start 
p-3 
md:p-2
text-gray-800
">

  {/* Badge */}
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    className="
inline-flex 
w-fit 
items-center 
gap-2 
rounded-full 
bg-gray-100 
px-0
py-2 
border 
border-green-100

"
  >
    <Gift size={18} className="text-yellow-600" />
    <span className="text-sm font-semibold tracking-wide text-green-700">
      🎉 30-Day Free Demo
    </span>
  </motion.div>

  {/* Heading */}
  <motion.h1
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
className="
mt-3 
text-3xl 
sm:text-4xl 
md:text-4xl 
font-semibold 
leading-tight
text-gray-700
"
  >
    Build Your
<span className="block text-[#35A853] font-bold">
      Online Store in Minutes
    </span>
  </motion.h1>

  {/* Description */}
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.4 }}
className="
mt-4
max-w-xl 
text-gray-600
text-sm 
sm:text-base 
leading-8
"
  >
    Experience the complete OnlineShop4u platform with a
    <span className="font-semibold text-[#35A853]"> FREE 30-Day Demo.</span>
    Create your store, upload products, manage orders, and share your
    shop with customers—no payment required.
  </motion.p>
{/* Right */}
<div className="flex sm:hidden relative  items-center justify-center p-0 md:p-10 my-5 sm:mb-0">

  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
    className="w-full max-w-md rounded-3xl sm:rounded-3xl bg-white/95 backdrop-blur-xl shadow-2xl border border-white/30 overflow-hidden"
  >
    {/* Header */}
    <div className="bg-gradient-to-r from-[#559E83] to-[#559E83] via-[#559E83] p-6 text-center text-white">


      <motion.div
        animate={{
          y: [0, -8, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/20"
      >
        <Rocket size={40} />
      </motion.div>

      <h3 className="text-2xl font-bold">
        Activate Your Demo
      </h3>

      <p className="mt-2 text-sm text-indigo-100">
        Explore every feature before choosing a subscription.
      </p>

    </div>

    {/* Demo Stats */}

    <div className="grid grid-cols-2 gap-4 p-2">

      <div className="rounded-xl bg-indigo-50 p-4 text-center">
        <Clock3 className="mx-auto text-indigo-600" size={26} />
        <h4 className="mt-2 text-2xl font-bold">30</h4>
        <p className="text-sm text-gray-500">Demo Days</p>
      </div>

      <div className="rounded-xl bg-green-50 p-4 text-center">
        <Store className="mx-auto text-green-600" size={26} />
        <h4 className="mt-2 text-2xl font-bold">100%</h4>
        <p className="text-sm text-gray-500">Store Access</p>
      </div>

      <div className="rounded-xl bg-yellow-50 p-4 text-center">
        <Gift className="mx-auto text-yellow-600" size={26} />
        <h4 className="mt-2 text-2xl font-bold">₹0</h4>
        <p className="text-sm text-gray-500">Activation Cost</p>
      </div>

      <div className="rounded-xl bg-cyan-50 p-4 text-center">
        <ShieldCheck className="mx-auto text-cyan-600" size={26} />
        <h4 className="mt-2 text-2xl font-bold">Safe</h4>
        <p className="text-sm text-gray-500">Secure Access</p>
      </div>

    </div>

    {/* Process */}

    <div className="border-t px-6 py-5">

      <h4 className="font-semibold text-gray-800 mb-4">
        What happens after activation?
      </h4>

      <div className="space-y-3">

        {[
          "Demo account activates instantly",
          "Create your online store",
          "Add products & categories",
          "Receive customer orders",
          "Upgrade anytime without losing data",
        ].map((item) => (
          <motion.div
            key={item}
            whileHover={{ x: 5 }}
            className="flex items-center gap-3"
          >
            <CheckCircle2
              className="text-green-500"
              size={18}
            />
            <span className="text-sm text-gray-700">
              {item}
            </span>
          </motion.div>
        ))}

      </div>

    </div>

    {/* CTA */}

    <div className="px-3 pt-0">

      {isDemoActive ? (
        <>
          <motion.button
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.96,
            }}
            animate={{
              boxShadow: [
                "0 0 0px rgba(99,102,241,.3)",
                "0 0 30px rgba(99,102,241,.7)",
                "0 0 0px rgba(99,102,241,.3)",
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            onClick={handleFreeDemo}
     
            className="w-full rounded-sm bg-gradient-to-r from-[#559E83] to-[#53daa8] via-[#559E83] py-4 text-lg font-semibold text-white"
          >
            <div className="flex items-center justify-center gap-2">
              Start Free Demo
              <ArrowRight size={18} />
            </div>
          </motion.button>

          <p className="mt-4 text-center text-sm text-[#16432E] font-medium">
            ⏳ Offer valid until{" "}
            {DEMO_END_DATE.toLocaleDateString()}
          </p>

          <div className="mt-5 flex justify-center gap-2 flex-wrap">

            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
              No Credit Card
            </span>

            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
              Instant Activation
            </span>

            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
              Upgrade Anytime
            </span>

          </div>
        </>
      ) : (
        <>
          <button
            disabled
            className="w-full rounded-xl bg-gray-300 py-4 font-semibold text-gray-600"
          >
            Free Demo Expired
          </button>

          <p className="mt-4 text-center text-sm text-red-500">
            Subscribe to continue building your online business.
          </p>
        </>
      )}

    </div>

  </motion.div>

</div>
  {/* Seller Benefits */}
  <div className="mt-8 grid gap-4 sm:grid-cols-2">

    {[
      "🏪 Create Your Store Instantly",
      "📦 Add Unlimited Products",
      "🛒 Manage Orders Easily",
      "📈 Track Order Easily",
      "🎨 Premium Store Design",
      "📱 Mobile Friendly Store",
      "📊 Seller Dashboard",
      "🚀 Upgrade Anytime Without Losing Data",
    ].map((item) => (
      <motion.div
        key={item}
        whileHover={{ scale: 1.03, x: 6 }}
      className="
flex 
items-center 
gap-3 
rounded-sm 
bg-white/70
border 
border-gray-200
px-4 
py-3 
backdrop-blur
"
      >
        <CheckCircle2 className="text-green-700 flex-shrink-0" size={18} />
        <span className="text-xs md:text-[0.8rem] text-[#184d25]">{item}</span>
      </motion.div>
    ))}

  </div>

  {/* Trust Section */}
  <div className="mt-8 flex flex-wrap gap-3 mb-20 sm:mb-0">

    <div className="rounded-full bg-white border border-green-100 text-green-700 px-4 py-2 text-sm font-medium backdrop-blur" >
      ✅ No Credit Card Required
    </div>

    <div className="rounded-full bg-white border border-green-100 text-green-700 px-4 py-2 text-sm font-medium backdrop-blur">
      ⚡ Instant Activation
    </div>

    <div className="rounded-full bg-white border border-green-100 text-green-700 px-4 py-2 text-sm font-medium backdrop-blur">
      🔒 Safe & Secure
    </div>

  </div>

</div>
{/* Right */}
<div className="hidden sm:flex relative  items-center justify-center p-2 md:p-10 mb-20 sm:mb-0">

  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5 }}
   className="
w-full 
max-w-md 
bg-white/90
backdrop-blur-xl 
border 
border-gray-300 
overflow-hidden
"
  >
    {/* Header */}
    <div className="
bg-gradient-to-br
from-[#eeeeee]
to-[#e7e9e7]
p-6 
text-center 
text-green-800
">

      <motion.div
        animate={{
          y: [0, -8, 0],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
     className="
mx-auto 
mb-4 
flex 
h-20 
w-20 
items-center 
justify-center 
rounded-full 
bg-green-100
text-green-600
border 
border-green-200
"
      >
        <Rocket size={40} />
      </motion.div>

      <h3 className="text-2xl font-bold">
        Activate Your Demo
      </h3>

      <p className="mt-2 text-sm text-gray-700">
        Explore every feature before choosing a subscription.
      </p>

    </div>

    {/* CTA */}

    <div className="p-6 pt-0">

      {isDemoActive ? (
        <>
          <motion.button
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.96,
            }}
            animate={{
              boxShadow: [
                "0 0 0px rgba(99,102,241,.3)",
                "0 0 30px rgba(99,102,241,.7)",
                "0 0 0px rgba(99,102,241,.3)",
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            onClick={handleFreeDemo}
 className="
w-full 
rounded-md
bg-gradient-to-r 
from-[#388d49]
to-[#64D878]
py-3
text-lg 
font-bold 
text-white
shadow-lg
hover:shadow-green-300/50
"
          >
            <div className="flex items-center justify-center gap-2">
              Start Free Demo
              <ArrowRight size={18} />
            </div>
          </motion.button>

          <p className="mt-4 text-center text-sm text-[#3a8547] font-medium">
            ⏳ Offer valid until{" "}
            {DEMO_END_DATE.toLocaleDateString()}
          </p>

          <div className="mt-5 flex justify-center gap-2 flex-wrap">

            <span className="rounded-full bg-white border font-semibold border-green-100 text-gray-700 px-3 py-1 text-xs">
              No Credit Card
            </span>

            <span className="rounded-full bg-white border font-semibold border-green-100 text-gray-700 px-3 py-1 text-xs">
              Instant Activation
            </span>

            <span className="rounded-full bg-white border font-semibold border-green-100 text-gray-700 px-3 py-1 text-xs">
              Upgrade Anytime
            </span>

          </div>
        </>
      ) : (
        <>
          <button
            disabled
            className="w-full rounded-xl bg-gray-300 py-4 font-semibold text-gray-600"
          >
            Free Demo Expired
          </button>

          <p className="mt-4 text-center text-sm text-red-500">
            Subscribe to continue building your online business.
          </p>
        </>
      )}

    </div>
    {/* Demo Stats */}

    <div className="grid grid-cols-2 gap-4 p-6">

      <div className="rounded-xl bg-indigo-50 p-4 text-center">
        <Clock3 className="mx-auto text-green-700" size={26} />
        <h4 className="mt-2 text-2xl font-semibold">30</h4>
        <p className="text-sm text-gray-500">Demo Days</p>
      </div>

      <div className="rounded-xl bg-green-50 p-4 text-center">
        <Store className="mx-auto text-green-700" size={26} />
        <h4 className="mt-2 text-2xl font-semibold">100%</h4>
        <p className="text-sm text-gray-500">Store Access</p>
      </div>

      <div className="rounded-xl bg-yellow-50 p-4 text-center">
        <Gift className="mx-auto text-yellow-600" size={26} />
        <h4 className="mt-2 text-2xl font-semibold">₹0</h4>
        <p className="text-sm text-gray-500">Activation Cost</p>
      </div>

      <div className="rounded-xl bg-cyan-50 p-4 text-center">
        <ShieldCheck className="mx-auto text-cyan-600" size={26} />
        <h4 className="mt-2 text-2xl font-semibold">Safe</h4>
        <p className="text-sm text-gray-500">Secure Access</p>
      </div>

    </div>

    {/* Process */}

    <div className="border-t border-gray-300 px-6 py-5">

      <h4 className="font-semibold text-gray-800 mb-4">
        What happens after activation?
      </h4>

      <div className="space-y-3">

        {[
          "Demo account activates instantly",
          "Create your online store",
          "Add products & categories",
          "Receive customer orders",
          "Upgrade anytime without losing data",
        ].map((item) => (
          <motion.div
            key={item}
            whileHover={{ x: 5 }}
            className="flex items-center gap-3"
          >
            <CheckCircle2
              className="text-green-700"
              size={18}
            />
            <span className="text-sm text-gray-700">
              {item}
            </span>
          </motion.div>
        ))}

      </div>

    </div>


  </motion.div>

</div>

    </div>
  </motion.div>
</section>
 

    </div>
  );
};

export default FreeDemo;
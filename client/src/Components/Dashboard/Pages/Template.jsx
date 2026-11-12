// import React, { useContext, useState, useEffect } from "react";
// import "./styles/Template.scss";
// import Template1 from "../../../assets/Template_Image/new4.png";
// import { AppContext } from "../../../../Context/Global_Context";
// import toast from "react-hot-toast";
// import { useFormik } from "formik";
// import axios from "axios";
// import { RxUpdate } from "react-icons/rx";
// import { FaRegSave } from "react-icons/fa";

// import Lottie from "lottie-react";
// import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
// import { FaArrowLeft } from "react-icons/fa";
// import { Link, useNavigate } from "react-router-dom";
// import { MdOutlineProductionQuantityLimits } from "react-icons/md";
// import { motion } from "framer-motion";
// let Templates = [
//   {
//     id: 1,
//     name: "Template-1",
//     cat: "Hotel",
//     image: Template1,
//     note: "Place the Order to Shop Owner With Bill...",
//   },
// ];

// const Template = () => {
//   let navigate = useNavigate();
//   let { SelectedTemplate, setSelectedTemplate, backendUrl, shop, items } =
//     useContext(AppContext);
//   let [TemplateAdded, setTemplateAdded] = useState(0);

//   async function fetchCurrentTemplate() {
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/menu_template/${shop[0]?.shopUsername}`,
//         { withCredentials: true },
//       );

//       const template = res.data?.data;

//       if (!template) {
//         setTemplateAdded(false); // no template found
//         setSelectedTemplate(null);
//       } else {
//         setTemplateAdded(true); // template exists
//         setSelectedTemplate(template?.SelectedTemplate);
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to fetch template");
//       console.error(error);
//     }
//   }

//   useEffect(() => {
//     fetchCurrentTemplate();
//   }, [TemplateAdded]);

//   let handShow = () => {
//     // Set up the interval to increment the count every second
//     const interval = setInterval(() => {
//       setCount((prevCount) => prevCount + 1);
//     }, 1000);

//     // Clear the interval after 10 seconds
//     const timeout = setTimeout(() => {
//       clearInterval(interval);
//     }, 3000); // 5 seconds

//     // Cleanup function: clear interval and timeout on component unmount
//     return () => {
//       clearInterval(interval);
//       clearTimeout(timeout);
//     };
//   };
//   let [Count, setCount] = useState(0);
//   let [savedTemplate, setSavedTemplate] = useState(null);

//   function handle_Template_Selection(getCurrentId) {
//     setSelectedTemplate(
//       getCurrentId === SelectedTemplate ? null : getCurrentId,
//     );
//     setCount(0);
//     if (getCurrentId === SelectedTemplate) {
//       toast.error("Select Your VCard Template!");
//       setCount(3);
//     } else if (SelectedTemplate != savedTemplate && savedTemplate != null) {
//       setCount(3);
//       toast.error("Already VCard Selected!");
//     } else {
//       // toast.success("VCard Selected!");
//       handShow();
//     }
//   }
//   let formik = useFormik({
//     initialValues: {
//       shopUsername: shop[0]?.shopUsername,
//       SelectedTemplate: null,
//     },
//     validateOnChange: false,
//     validateOnBlur: false,
//     // validate:BasicDetailValidate,

//     onSubmit: async (values) => {
//       const toastId = toast.loading("Creating...");
//       // setFormSubmitLoader(true);
//       values.SelectedTemplate = SelectedTemplate;
//       values.shopUsername = shop[0]?.shopUsername;

//       await axios
//         .post(
//           `${backendUrl}/api/menu_template/${shop[0]?.shopUsername}`,
//           values,
//           {
//             withCredentials: true,
//           },
//         )
//         .then((res) => {
//           console.log(res);
//           toast.dismiss(toastId);
//           toast.success(res.data.message);
//           setCount(3);
//           navigate("/client/My-Orders");
//         })
//         .catch((error) => {
//           toast.dismiss(toastId);
//           toast.error(error.response.data.message);
//         });
//     },
//   });
//   async function handleTemplateUpdate() {
//     setCount(3);
//     let data = {
//       shopUsername: shop[0]?.shopUsername,
//       SelectedTemplate: SelectedTemplate,
//     };
//     const toastId = toast.loading("Updating...");
//     axios
//       .put(
//         `${backendUrl}/api/menu_template/update_with_URL/${shop[0].shopUsername}`,
//         data,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "application/json",
//           },
//           withCredentials: true,
//         },
//       )
//       .then((res) => {
//         toast.dismiss(toastId);
//         toast.success(res.data.message);
//         setCount(3);
//       })
//       .catch((error) => {
//         toast.dismiss(toastId);
//         toast.error(error.response.data.message);
//       });
//   }

//   return (
//     <>
//       <div className="w-full">
//         {/* ================= NO STORE ================= */}

//         {shop.length <= 0 ? (
//           <motion.div
//             initial={{
//               opacity: 0,
//               y: 30,
//             }}
//             animate={{
//               opacity: 1,
//               y: 0,
//             }}
//             className="
// bg-white
// rounded-3xl

// border
// border-gray-100

// shadow-[0_10px_40px_rgba(0,0,0,0.08)]

// py-14
// px-5

// flex
// flex-col
// items-center

// text-center
// "
//           >
//             <Lottie
//               animationData={nodataAnime}
//               loop
//               className="
// w-44
// sm:w-60
// "
//             />

//             <h2
//               className="
// mt-5

// text-2xl
// font-black

// text-gray-900
// "
//             >
//               No Store Created
//             </h2>

//             <p
//               className="
// mt-2

// text-sm
// text-gray-500

// max-w-md
// "
//             >
//               Create your store first before choosing your website design
//               template.
//             </p>

//             <Link
//               to="/client/My-Shop"
//               className="
// mt-6

// inline-flex
// items-center
// gap-2

// bg-gradient-to-r
// from-[#35A853]
// to-[#55C96C]

// text-white

// px-6
// py-3

// rounded-xl

// font-bold

// shadow-lg
// shadow-green-200

// hover:-translate-y-1

// transition
// "
//             >
//               Create Store
//               <FaArrowLeft className="rotate-180" />
//             </Link>
//           </motion.div>
//         ) : (
//           <>
//             {/* ================= HEADER ================= */}

//             <div
//               className="
// bg-white

// rounded-2xl

// border
// border-gray-100

// shadow-[0_8px_30px_rgba(0,0,0,.06)]

// p-5

// mb-6
// "
//             >
//               <div
//                 className="
// flex
// flex-col
// sm:flex-row

// justify-between

// gap-5

// sm:items-center
// "
//               >
//                 {/* title */}

//                 <div>
//                   <h2
//                     className="
// text-xl
// sm:text-2xl

// font-black

// text-gray-900

// flex
// items-center
// gap-2
// "
//                   >
//                     🎨 Store Design Template
//                   </h2>

//                   <p
//                     className="
// text-sm
// text-gray-500

// mt-1
// "
//                   >
//                     Choose your online store appearance and customer experience.
//                   </p>
//                 </div>

//                 {/* Action */}

//                 {!TemplateAdded ? (
//                   <button
//                     onClick={formik.handleSubmit}
//                     className="
// group

// flex
// items-center
// justify-center
// gap-2

// px-6
// py-3

// rounded-sm

// bg-gradient-to-r
// from-[#35A853]
// to-[#55C96C]

// text-white

// font-bold

// shadow-lg
// shadow-green-200

// hover:-translate-y-1

// active:scale-95

// transition-all
// "
//                   >
//                     Save Design
//                     <FaRegSave />
//                   </button>
//                 ) : (
//                   <button
//                     onClick={handleTemplateUpdate}
//                     className="
// group

// flex
// items-center
// justify-center
// gap-2

// px-6
// py-3

// rounded-sm

// bg-gradient-to-r
// from-[#35A853]
// to-[#55C96C]

// text-white

// font-bold

// shadow-lg
// shadow-green-200

// hover:-translate-y-1

// active:scale-95

// transition-all
// "
//                   >
//                     Update Design
//                     <RxUpdate />
//                   </button>
//                 )}
//               </div>

//               {/* Selected status */}

//               <div
//                 className="
// mt-4

// inline-flex

// items-center

// gap-2

// bg-green-50

// border
// border-green-200

// text-green-700

// px-4
// py-2

// rounded-full

// text-sm

// font-bold
// "
//               >
//                 {SelectedTemplate
//                   ? `✅ Template ${SelectedTemplate} Selected`
//                   : "👆 Select a Template"}
//               </div>
//             </div>

//             {/* ================= TEMPLATE GRID ================= */}

//             <div
//               className="
// grid

// grid-cols-1
// sm:grid-cols-2
// lg:grid-cols-3

// gap-6
// px-4
// place-content-center place-items-center
// mb-20
// "
//             >
//               {Templates.map((data) => (
//                 <motion.div
//                   key={data.id}
//                   whileHover={{
//                     y: -8,
//                   }}
//                   onClick={() => handle_Template_Selection(data.id)}
//                   className={`
// relative
// w-70
// sm:w-50
// cursor-pointer

// bg-white

// rounded-3xl

// overflow-hidden

// border-2

// shadow-[0_10px_30px_rgba(0,0,0,.07)]

// transition-all

// ${
//   data.id === SelectedTemplate
//     ? `
// border-[#35A853]

// shadow-green-200

// `
//     : `

// border-gray-100

// hover:border-green-200

// `
// }

// `}
//                 >
//                   {/* selected */}

//                   {data.id === SelectedTemplate && (
//                     <div
//                       className="
// absolute
// top-3
// right-3

// z-10

// bg-[#35A853]

// text-white

// px-3
// py-1

// rounded-full

// text-xs

// font-bold
// "
//                     >
//                       Selected
//                     </div>
//                   )}

//                   {/* image */}

//                   <div
//                     className="
// h-auto

// overflow-hidden

// bg-gray-100
// "
//                   >
//                     <img
//                       src={data.image}
//                       className="
// w-70
// sm:w-50
// h-full

// object-cover

// group-hover:scale-105

// transition
// "
//                     />
//                   </div>

//                   {/* footer */}

//                   <div
//                     className="
// p-2

// flex
// items-center
// justify-between
// "
//                   >
//                     <div>
//                       <h3
//                         className="
// font-black

// text-gray-900
// "
//                       >
//                         {data.name}
//                       </h3>

//                       <p
//                         className="
// text-xs
// text-gray-500
// mt-1
// "
//                       >
//                         Premium store layout
//                       </p>
//                     </div>

//                     <span>🎨</span>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>
//     </>
//   );
// };

// export default Template;

import React, { useContext, useEffect, useState, useCallback } from "react";
import "./styles/Template.scss";
import Template1 from "../../../assets/Template_Image/new4.png";
import { AppContext } from "../../../../Context/Global_Context";
import toast from "react-hot-toast";
import { useFormik } from "formik";
import axios from "axios";
import { RxUpdate } from "react-icons/rx";
import { FaRegSave } from "react-icons/fa";
import Lottie from "lottie-react";
import nodataAnime from "../../../assets/Lottie_Animation/no-data-found.json";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Eye,
  LayoutTemplate,
  Palette,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  ArrowRight,
  Monitor,
  Smartphone,
  Store,
} from "lucide-react";

const Templates = [
  {
    id: 1,
    name: "Template 1",
    category: "Hotel",
    image: Template1,
    note: "A clean ordering experience for restaurants and stores.",
    tag: "Classic",
    features: [
      "Product showcase",
      "Order-friendly layout",
      "Responsive design",
    ],
  },
];

const Template = () => {
  const navigate = useNavigate();

  const { SelectedTemplate, setSelectedTemplate, backendUrl, shop } =
    useContext(AppContext);

  const shopUsername = shop?.[0]?.shopUsername;

  const [templateAdded, setTemplateAdded] = useState(false);
  const [savedTemplate, setSavedTemplate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState(null);

  // Fetch existing store template
  const fetchCurrentTemplate = useCallback(async () => {
    if (!shopUsername || !backendUrl) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const res = await axios.get(
        `${backendUrl}/api/menu_template/${shopUsername}`,
        { withCredentials: true },
      );

      const template = res.data?.data;
      const current = template?.SelectedTemplate ?? null;

      setTemplateAdded(Boolean(current));
      setSavedTemplate(current);
      setSelectedTemplate(current);
    } catch (error) {
      console.error("Template fetch error:", error);
      toast.error(error.response?.data?.message || "Failed to fetch template");
    } finally {
      setLoading(false);
    }
  }, [backendUrl, shopUsername, setSelectedTemplate]);

  useEffect(() => {
    if (shopUsername) {
      fetchCurrentTemplate();
    }
  }, [shopUsername, fetchCurrentTemplate]);

  // Select template
  const handleTemplateSelection = (id) => {
    setSelectedTemplate((previous) => (previous === id ? null : id));
  };

  // Save template
  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      shopUsername: shopUsername || "",
      SelectedTemplate: savedTemplate || null,
    },
    onSubmit: async () => {
      if (!shopUsername) {
        toast.error("Please select a store first.");
        return;
      }

      if (!SelectedTemplate) {
        toast.error("Please select a template first.");
        return;
      }

      const toastId = toast.loading("Saving your store design...");
      setSubmitting(true);

      try {
        const values = {
          shopUsername,
          SelectedTemplate,
        };

        const res = await axios.post(
          `${backendUrl}/api/menu_template/${shopUsername}`,
          values,
          { withCredentials: true },
        );

        toast.dismiss(toastId);
        toast.success(res.data.message || "Template saved successfully");

        setTemplateAdded(true);
        setSavedTemplate(SelectedTemplate);

        navigate("/client/My-Orders");
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error.response?.data?.message || "Failed to save template");
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Update existing template
  const handleTemplateUpdate = async () => {
    if (!shopUsername || !SelectedTemplate) {
      toast.error("Please select a template first.");
      return;
    }

    if (SelectedTemplate === savedTemplate) {
      toast.error("This template is already active.");
      return;
    }

    const toastId = toast.loading("Updating your store design...");
    setSubmitting(true);

    try {
      const data = {
        shopUsername,
        SelectedTemplate,
      };

      const res = await axios.put(
        `${backendUrl}/api/menu_template/update_with_URL/${shopUsername}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        },
      );

      toast.dismiss(toastId);
      toast.success(res.data.message || "Template updated successfully");

      setSavedTemplate(SelectedTemplate);
      setTemplateAdded(true);
    } catch (error) {
      toast.dismiss(toastId);
      toast.error(error.response?.data?.message || "Failed to update template");
    } finally {
      setSubmitting(false);
    }
  };

  const activeTemplate = Templates.find((item) => item.id === SelectedTemplate);

  const hasChanges = SelectedTemplate !== savedTemplate;

  // No store
  if (!shop?.length) {
    return (
      <div className="min-h-[75vh] bg-[#FFFAF5] p-4 sm:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-[#F0DFE9] bg-white px-5 py-12 text-center shadow-sm"
        >
          <Lottie animationData={nodataAnime} loop className="w-44 sm:w-56" />

          <h2 className="mt-3 text-xl font-extrabold text-[#382B46]">
            No Store Created
          </h2>

          <p className="mt-2 max-w-sm text-sm leading-6 text-[#85758D]">
            Create your online store before choosing its design template.
          </p>

          <Link
            to="/client/My-Shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E7489B] to-[#913BA5] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
          >
            Create Your Store
            <ArrowRight size={17} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFAF5] px-1 py-1 pb-28 sm:px-1 sm:py-1 lg:px-1">
      <div className="mx-auto max-w-[1450px] space-y-3">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-md border border-[#d1c1ca] bg-white p-2 shadow-sm sm:p-2"
        >
          <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full bg-[#F8E5F3] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-[#EFE3FA] blur-3xl" />

          <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FCE7F3] to-[#EFE3FA] text-[#913BA5]">
                <LayoutTemplate size={24} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold tracking-tight text-[#382B46] sm:text-2xl">
                    Store Design Studio
                  </h1>

                  <span className="rounded-full border border-[#EAD7F2] bg-[#F9F0FC] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#813A9E]">
                    Customization
                  </span>
                </div>

                <p className="mt-1 max-w-xl text-xs leading-5 text-[#85758D] sm:text-sm">
                  Choose a professional storefront layout that represents your
                  business and improves the shopping experience.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F8F3FA] px-2.5 py-1.5 text-[10px] font-semibold text-[#74677D]">
                    <Store size={12} />
                    {shopUsername}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F0FAF4] px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700">
                    <CheckCircle2 size={12} />
                    Store Connected
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={fetchCurrentTemplate}
              disabled={loading || submitting}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-md border border-[#e7cef1] bg-white px-4 text-xs font-bold text-[#813A9E] transition hover:bg-[#F9F0FC] disabled:opacity-50 md:self-center"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </motion.div>

        {/* Selection Overview */}
        <div
          className="
    -mx-3 flex snap-x snap-mandatory gap-3
    overflow-x-auto px-3 pb-3
    scrollbar-hide
    sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0
    lg:grid-cols-3
  "
        >
          <div className="w-[calc(50%-6px)] min-w-[155px] shrink-0 snap-start rounded-xl border border-[#F0DFE9] bg-white p-3.5 shadow-sm sm:w-auto">
            <div className="flex items-center gap-2 text-[#913BA5]">
              <Palette size={17} />
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#85758D]">
                Available Designs
              </span>
            </div>
            <p className="mt-2 text-2xl font-extrabold text-[#382B46]">
              {Templates.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-0.5 text-[10px] text-[#A294AA]">
              Storefront templates
            </p>
          </div>

          <div className="w-[calc(50%-6px)] min-w-[155px] shrink-0 snap-start rounded-xl border border-[#F0DFE9] bg-white p-3.5 shadow-sm sm:w-auto">
            <div className="flex items-center gap-2 text-[#C83E86]">
              <CheckCircle2 size={17} />
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#85758D]">
                Current Design
              </span>
            </div>
            <p className="mt-2 truncate text-xl font-extrabold text-[#382B46]">
              {savedTemplate ? `Template ${savedTemplate}` : "Not selected"}
            </p>
            <p className="mt-0.5 text-[10px] text-[#A294AA]">
              Saved store design
            </p>
          </div>

          <div className="w-[calc(50%-6px)] min-w-[155px] shrink-0 snap-start rounded-xl border border-[#F0DFE9] bg-white p-3.5 shadow-sm sm:w-auto">
            <div className="flex items-center gap-2 text-[#913BA5]">
              <Sparkles size={17} />
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#85758D]">
                Your Selection
              </span>
            </div>
            <p className="mt-2 truncate text-xl font-extrabold text-[#382B46]">
              {activeTemplate?.name || "Choose a design"}
            </p>
            <p className="mt-0.5 text-[10px] text-[#A294AA]">
              {hasChanges ? "Changes not saved yet" : "Selection is up to date"}
            </p>
          </div>
        </div>

        {/* Template Section */}
        <div className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-base font-extrabold text-[#382B46] sm:text-lg">
                Explore Storefront Designs
              </h2>
              <p className="mt-1 text-xs text-[#85758D]">
                Select a template to see its highlighted preview.
              </p>
            </div>

            <span className="text-[10px] font-semibold text-[#A294AA]">
              {Templates.length} design available
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-2xl border border-[#F0DFE9] bg-white"
                >
                  <div className="aspect-[4/3] animate-pulse bg-[#F6EDF6]" />
                  <div className="space-y-3 p-4">
                    <div className="h-4 w-1/2 animate-pulse rounded bg-[#F6EDF6]" />
                    <div className="h-3 w-full animate-pulse rounded bg-[#F6EDF6]" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 lg:grid-cols-4 sm:p-0 p-10">
              {Templates.map((template, index) => {
                const isSelected = SelectedTemplate === template.id;
                const isSaved = savedTemplate === template.id;

                return (
                  <motion.div
                    key={template.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className={`
                      group relative overflow-hidden rounded-3xl border-2
                      bg-white transition-all duration-300
                      ${
                        isSelected
                          ? "border-[#913BA5] shadow-[0_10px_30px_rgba(145,59,165,0.14)]"
                          : "border-[#F0DFE9] shadow-sm hover:-translate-y-1 hover:border-[#D9B5E6] hover:shadow-lg"
                      }
                    `}
                  >
                    {/* Image Preview */}
                    <div className="relative aspect-[4/4] overflow-hidden bg-[#F7F0F7]">
                      <img
                        src={template.image}
                        alt={`${template.name} storefront preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#24152F]/45 via-transparent to-transparent" />

                      <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[10px] font-bold text-[#813A9E] shadow-sm backdrop-blur">
                        {template.tag}
                      </span>

                      {isSaved && (
                        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                          <Check size={12} />
                          Active
                        </span>
                      )}

                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0.7, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#913BA5] text-white shadow-lg"
                        >
                          <Check size={19} strokeWidth={3} />
                        </motion.div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-extrabold text-[#382B46]">
                            {template.name}
                          </h3>

                          <p className="mt-1 text-[11px] leading-5 text-[#85758D]">
                            {template.note}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-lg bg-[#F8EFFB] px-2 py-1 text-[9px] font-bold text-[#813A9E]">
                          {template.category}
                        </span>
                      </div>

                      <div className="my-1 space-y-2 border-t border-[#F5ECF2] pt-1">
                        {template.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-[10px] font-medium text-[#74677D]"
                          >
                            <CheckCircle2
                              size={13}
                              className="shrink-0 text-emerald-500"
                            />
                            {feature}
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewTemplate(template)}
                          className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-sm border border-[#e6ccf1] bg-white text-[11px] font-bold text-[#813A9E] transition hover:bg-[#F9F0FC]"
                        >
                          <Eye size={14} />
                          Preview
                        </button>

                        <button
                          type="button"
                          onClick={() => handleTemplateSelection(template.id)}
                          className={`
                            inline-flex h-9 flex-1 items-center justify-center gap-1  rounded-sm text-[11px] font-bold transition
                            ${
                              isSelected
                                ? "bg-[#F8EFFB] text-[#813A9E]"
                                : "bg-gradient-to-r from-[#E7489B] to-[#913BA5] text-white shadow-sm hover:opacity-90"
                            }
                          `}
                        >
                          {isSelected ? (
                            <>
                              <Check size={14} />
                              Selected
                            </>
                          ) : (
                            <>
                              <Palette size={14} />
                              Select Design
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Selection Notice */}
        {activeTemplate && hasChanges && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 rounded-md border border-[#EAD7F2] bg-[#F9F0FC] p-3"
          >
            <Sparkles size={17} className="mt-0.5 shrink-0 text-[#913BA5]" />
            <div>
              <p className="text-xs font-bold text-[#813A9E]">
                {activeTemplate.name} selected
              </p>
              <p className="mt-1 text-[11px] text-[#85758D]">
                Your selection has not been saved yet. Use the button below to
                apply this design to your store.
              </p>
            </div>
          </motion.div>
        )}

        {/* Mobile / Desktop Save Bar */}
        <div className="relative inset-x-0 bottom-0 z-40 border-t border-[#d8d8d8] bg-white/95 p-3 shadow-[0_-8px_30px_rgba(56,43,70,0.08)] backdrop-blur-lg sm:sticky sm:bottom-0 sm:rounded-md sm:border sm:p-2">
          <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-semibold text-[#96869D]">
                {templateAdded ? "Current saved design" : "Selected design"}
              </p>
              <p className="truncate text-xs font-extrabold text-[#382B46] sm:text-sm">
                {activeTemplate?.name ||
                  (savedTemplate
                    ? `Template ${savedTemplate}`
                    : "No template selected")}
              </p>
            </div>

            {templateAdded ? (
              <button
                type="button"
                onClick={handleTemplateUpdate}
                disabled={
                  submitting || loading || !SelectedTemplate || !hasChanges
                }
                className="
                  inline-flex h-11 shrink-0 items-center justify-center gap-2
                  rounded-sm bg-gradient-to-r from-[#E7489B] to-[#913BA5]
                  px-4 text-xs font-bold text-white shadow-md
                  transition hover:-translate-y-0.5
                  disabled:cursor-not-allowed disabled:opacity-45
                  sm:px-6
                "
              >
                {submitting ? (
                  <RefreshCw size={15} className="animate-spin" />
                ) : (
                  <RxUpdate size={16} />
                )}
                {submitting ? "Updating..." : "Update Design"}
              </button>
            ) : (
              <button
                type="button"
                onClick={formik.handleSubmit}
                disabled={submitting || loading || !SelectedTemplate}
                className="
                  inline-flex h-11 shrink-0 items-center justify-center gap-2
                  rounded-xl bg-gradient-to-r from-[#E7489B] to-[#913BA5]
                  px-4 text-xs font-bold text-white shadow-md
                  transition hover:-translate-y-0.5
                  disabled:cursor-not-allowed disabled:opacity-45
                  sm:px-6
                "
              >
                {submitting ? (
                  <RefreshCw size={15} className="animate-spin" />
                ) : (
                  <FaRegSave size={15} />
                )}
                {submitting ? "Saving..." : "Save Design"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewTemplate && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#24152F]/70 p-3 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewTemplate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-extrabold text-[#382B46]">
                    {previewTemplate.name} Preview
                  </h3>
                  <p className="text-[10px] text-[#96869D]">
                    Storefront design preview
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewTemplate(null)}
                  className="rounded-lg bg-[#F8EFFB] px-3 py-2 text-xs font-bold text-[#813A9E]"
                >
                  Close
                </button>
              </div>

              <img
                src={previewTemplate.image}
                alt={`${previewTemplate.name} full preview`}
                className="max-h-[72vh] w-full rounded-xl border border-[#F0DFE9] object-contain"
              />

              <button
                type="button"
                onClick={() => {
                  handleTemplateSelection(previewTemplate.id);
                  setPreviewTemplate(null);
                }}
                className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E7489B] to-[#913BA5] text-xs font-bold text-white"
              >
                <Check size={15} />
                Select This Design
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Template;

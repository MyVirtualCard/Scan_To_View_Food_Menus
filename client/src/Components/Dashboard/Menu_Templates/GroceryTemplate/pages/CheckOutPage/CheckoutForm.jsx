// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";
// import { Home, Mail, Phone, User, X } from "lucide-react";
// import { motion, useScroll } from "framer-motion";

// import { useContext, useEffect, useState } from "react";
// import { AppContext } from "../../../../../../../Context/Global_Context.jsx";
// import PayNowButton from "./PayNowButton.jsx";
// import AddAddressForm from "./AddAddressForm.jsx";
// import AddressSelection from "./AddressSelection.jsx";
// import toast from "react-hot-toast";

// const CheckOutForm = ({
//   handleRazorpay,
//   cartTotals,
//   deliveryCharge,
//   finalGrandTotal,
//   isPlacingOrder,
// }) => {
//   let { client } = useContext(AppContext);
//   const initialValues = {
//     fullName: client?.fullName || "",
//     phone: client?.phone || "",
//     email: client?.email || "",
//     label: "Home",
//     line1: "",
//     line2: "",
//     city: "",
//     state: "",
//     pincode: "",
//   };

//   const validationSchema = Yup.object({
//     fullName: Yup.string().required("Full name is required!"),
//     phone: Yup.string().required("Phone is required!"),
//     email: Yup.string().email("Invalid email").required("Email required!"),
//   });
//   const [selectedAddressId, setSelectedAddressId] = useState(
//     client?.addresses?.find((a) => a.isDefault && !a.isDeleted)?._id || null,
//   );
//   const [addressModalOpen, setAddressModalOpen] = useState(false);
//   const [editingAddress, setEditingAddress] = useState(null);

//   const AddressModal = ({ open, onClose, title, children }) => {
//     useEffect(() => {
//       document.body.style.overflow = open ? "hidden" : "auto";
//       return () => (document.body.style.overflow = "auto");
//     }, [open]);

//     if (!open) return null;

//     return (
//       <div className="fixed inset-0 z-[999] flex items-center justify-center">
//         {/* Overlay */}
//         <div
//           onClick={onClose}
//           className="absolute inset-0 bg-black/40 backdrop-blur-sm"
//         />

//         {/* Modal */}
//         <div className="relative w-full max-w-4xl bg-white rounded-sm shadow-2xl h-screen md:h-auto md:max-h-[90vh] overflow-y-auto animate-fadeIn">
//           {/* Header */}
//           <div className="sticky top-0 bg-white border-b border-gray-300 px-3 sm:px-6 py-2 sm:py-4 z-999 flex justify-between items-center">
//             <h2 className="text-lg font-semibold">{title}</h2>
//             <button
//               onClick={onClose}
//               className="p-2 rounded-full text-red-700 hover:bg-gray-100"
//             >
//               <X size={20} />
//             </button>
//           </div>

//           {/* Body */}
//           <div className="p-3 sm:p-6">{children}</div>
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="bg-white sm:p-2  shadow-sm border border-gray-200">
//       {/* Address Modal */}
//       <AddressModal
//         open={addressModalOpen}
//         title={editingAddress ? "Edit Address" : "Add New Address"}
//         onClose={() => {
//           setAddressModalOpen(false);
//           setEditingAddress(null);
//         }}
//       >
//         <AddAddressForm
//           editingAddress={editingAddress}
//           onSuccess={() => {
//             setAddressModalOpen(false);
//             setEditingAddress(null);
//           }}
//         />
//       </AddressModal>
//       <Formik
//         initialValues={initialValues}
//         validationSchema={validationSchema}
//         onSubmit={(values) => {
//           if (client && !selectedAddressId) {
//             toast.error("Please select a delivery address");
//             return;
//           }

//           handleRazorpay({
//             ...values,
//             addressId: selectedAddressId || null,
//           });
//         }}
//       >
//         {({ isSubmitting }) => (
//           <Form className="space-y-6 py-3">
//             {/* ---------------- Contact Section ---------------- */}

//             <div className="bg-white rounded-xl p-2 sm:p-5 shadow-sm border border-gray-200">
//               <div className="flex items-center gap-2 mb-5">
//                 <h3 className="text-lg font-semibold text-gray-800">
//                   Contact Information
//                 </h3>
//               </div>

//               <div className="space-y-5">
//                 {/* Full Name */}
//                 <div className="space-y-1">
//                   <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
//                     <User className="w-4 h-4 text-gray-500" />
//                     Full Name
//                   </label>

//                   <Field
//                     name="fullName"
//                     type="text"
//                     placeholder="Enter your full name"
//                     className="w-full border border-gray-300 rounded-lg px-4 py-3
//                    text-sm bg-gray-50
//                    focus:bg-white focus:border-indigo-500
//                    focus:ring-1 focus:ring-indigo-500
//                    transition duration-200 outline-none"
//                   />

//                   <ErrorMessage
//                     name="fullName"
//                     component="div"
//                     className="text-xs text-red-500"
//                   />
//                 </div>

//                 {/* Phone */}
//                 <div className="space-y-1">
//                   <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
//                     <Phone className="w-4 h-4 text-gray-500" />
//                     Phone Number
//                   </label>

//                   <Field
//                     name="phone"
//                     type="text"
//                     placeholder="Enter your phone number"
//                     className="w-full border border-gray-300 rounded-lg px-4 py-3
//                    text-sm bg-gray-50
//                    focus:bg-white focus:border-indigo-500
//                    focus:ring-1 focus:ring-indigo-500
//                    transition duration-200 outline-none"
//                   />

//                   <ErrorMessage
//                     name="phone"
//                     component="div"
//                     className="text-xs text-red-500"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div className="space-y-1">
//                   <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
//                     <Mail className="w-4 h-4 text-gray-500" />
//                     Email Address
//                   </label>

//                   <Field
//                     name="email"
//                     type="email"
//                     placeholder="Enter your email address"
//                     className="w-full border border-gray-300 rounded-lg px-4 py-3
//                    text-sm bg-gray-50
//                    focus:bg-white focus:border-indigo-500
//                    focus:ring-1 focus:ring-indigo-500
//                    transition duration-200 outline-none"
//                   />

//                   <ErrorMessage
//                     name="email"
//                     component="div"
//                     className="text-xs text-red-500"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* ---------------- Address Section ---------------- */}

//             <div className="bg-white rounded-xl p-2 sm:p-5 shadow-sm border border-gray-200 space-y-5">
//               <AddressSelection
//                 selectedId={selectedAddressId}
//                 setSelectedId={setSelectedAddressId}
//                 setAddressModalOpen={setAddressModalOpen}
//               />
//             </div>
//             {/* Bill Summary */}
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="bg-white block sm:hidden rounded-md p-0 mt-0 text-sm shadow-sm border border-gray-100 space-y-3"
//             >
//               <h4 className="font-semibold text-gray-800 text-base">
//                 Price Details
//               </h4>

//               {/* MRP */}
//               <div className="flex justify-between text-gray-600">
//                 <span>MRP Total</span>
//                 <span>₹{cartTotals.totalMRP.toFixed(2)}</span>
//               </div>

//               {/* Discount */}
//               {cartTotals.totalSavings > 0 && (
//                 <div className="flex justify-between text-green-600">
//                   <span>Discount Applied</span>
//                   <span>- ₹{cartTotals.totalSavings.toFixed(2)}</span>
//                 </div>
//               )}

//               {/* Subtotal */}
//               <div className="flex justify-between text-gray-700">
//                 <span>Subtotal</span>
//                 <span>₹{cartTotals.subTotal.toFixed(2)}</span>
//               </div>

//               {/* GST */}
//               {cartTotals.totalGST > 0 && (
//                 <div className="flex justify-between text-gray-600">
//                   <span>GST</span>
//                   <span>₹{cartTotals.totalGST.toFixed(2)}</span>
//                 </div>
//               )}

//               {/* Delivery */}
//               <div className="flex justify-between text-gray-700">
//                 <span>Delivery Charges</span>
//                 <span>
//                   {deliveryCharge === 0 ? (
//                     <span className="text-green-600 font-medium">Free</span>
//                   ) : (
//                     `₹${deliveryCharge}`
//                   )}
//                 </span>
//               </div>

//               <div className="border-t border-gray-400 pt-3 flex justify-between font-bold text-gray-900 text-lg">
//                 <span>Total Payable</span>
//                 <span className="text-green-700">
//                   ₹{finalGrandTotal.toFixed(2)}
//                 </span>
//               </div>

//               {cartTotals.totalSavings > 0 && (
//                 <div className="bg-green-50 text-green-700 text-xs p-2 rounded text-center">
//                   🎉 You saved ₹{cartTotals.totalSavings.toFixed(2)} on this
//                   order
//                 </div>
//               )}
//             </motion.div>

//             {/* ---------------- Payment Button ---------------- */}

//             <div className="pt-6">
//               <div className="sticky sm:relative bottom-0 bg-white py-1">
//                 <PayNowButton
//                   isSubmitting={isSubmitting}
//                   isPlacingOrder={isPlacingOrder}
//                   finalGrandTotal={finalGrandTotal}
//                 />
//               </div>
//             </div>
//           </Form>
//         )}
//       </Formik>
//     </div>
//   );
// };

// export default CheckOutForm;

import { useContext, useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  CreditCard,
  X,
  CheckCircle2,
  LockKeyhole,
  PackageCheck,
  Tag,
  Truck,
  ReceiptText,
  Sparkles,
} from "lucide-react";

import { AppContext } from "../../../../../../../Context/Global_Context.jsx";
import PayNowButton from "./PayNowButton.jsx";
import AddAddressForm from "./AddAddressForm.jsx";
import AddressSelection from "./AddressSelection.jsx";
import toast from "react-hot-toast";

/* --------------------------------------------------
   CONSTANTS
-------------------------------------------------- */

const PRIMARY = "#63854a";
const DARK = "#263b29";

const formatPrice = (value) => `₹${Number(value || 0).toFixed(2)}`;

const validationSchema = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(3, "Name must contain at least 3 characters")
    .required("Please enter your full name"),

  phone: Yup.string()
    .trim()
    .required("Please enter your phone number")
    .test("valid-phone", "Please enter a valid phone number", (value) => {
      const digits = String(value || "").replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }),

  email: Yup.string()
    .trim()
    .email("Please enter a valid email")
    .required("Please enter your email address"),
});

/* --------------------------------------------------
   REUSABLE FORM FIELD
-------------------------------------------------- */

const FormField = ({ name, label, placeholder, icon: Icon, type = "text" }) => (
  <div className="min-w-0 space-y-1.5">
    <label htmlFor={name} className="text-sm font-semibold text-slate-700">
      {label}
      <span className="ml-1 text-red-500">*</span>
    </label>

    <div className="relative">
      {Icon && (
        <Icon
          size={17}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
        />
      )}

      <Field
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={
          name === "fullName" ? "name" : name === "email" ? "email" : "tel"
        }
        className="w-full rounded-md border border-slate-400 bg-slate-50/70 py-3 pl-10 pr-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#63854a] focus:bg-white focus:ring-4 focus:ring-[#63854a]/10"
      />
    </div>

    <ErrorMessage
      name={name}
      component="p"
      className="text-xs font-medium text-red-500"
    />
  </div>
);

/* --------------------------------------------------
   SECTION HEADER
-------------------------------------------------- */

const SectionHeader = ({ number, icon: Icon, title, description }) => (
  <div className="mb-5 flex items-start gap-3">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#63854a]/10 text-[#63854a]">
      <Icon size={19} />
    </div>

    <div className="min-w-0 flex-1">
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-bold text-[#63854a]">
          STEP {number}
        </span>
      </div>

      <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
        {title}
      </h3>

      <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{description}</p>
    </div>
  </div>
);

/* --------------------------------------------------
   ADDRESS MODAL
-------------------------------------------------- */

const AddressModal = ({ open, onClose, title, children }) => {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{title}</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Enter your delivery address details
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close address modal"
                className="rounded-full bg-slate-100 p-2 text-slate-600 transition hover:bg-red-50 hover:text-red-500"
              >
                <X size={19} />
              </button>
            </div>

            <div className="overflow-y-auto p-4 sm:p-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* --------------------------------------------------
   MOBILE PRICE SUMMARY
-------------------------------------------------- */

const MobilePriceSummary = ({
  cartTotals,
  deliveryCharge,
  finalGrandTotal,
}) => {
  const totalMRP = Number(cartTotals?.totalMRP || 0);
  const savings = Number(cartTotals?.totalSavings || 0);
  const subtotal = Number(cartTotals?.subTotal || 0);
  const gst = Number(cartTotals?.totalGST || 0);
  const delivery = Number(deliveryCharge || 0);
  const total = Number(finalGrandTotal || 0);

  const formatPrice = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.045)] lg:hidden"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-12 -top-16 h-36 w-36 rounded-full bg-[#63854a]/[0.06] blur-2xl" />

      {/* Header */}
      <div className="relative flex items-center justify-between border-b border-slate-100 px-4 py-4 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#63854a]/10 text-[#63854a]">
            <ReceiptText size={19} />
          </div>

          <div>
            <h3 className="text-[15px] font-extrabold tracking-tight text-slate-900">
              Order summary
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Complete payment breakdown
            </p>
          </div>
        </div>

        <span className="rounded-full border border-[#63854a]/15 bg-[#63854a]/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#63854a]">
          Summary
        </span>
      </div>

      {/* Price breakdown */}
      <div className="relative space-y-4 px-4 py-5 sm:px-5">
        {/* MRP */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-slate-500">
            MRP total
          </span>

          <span className="text-[13px] font-semibold tabular-nums text-slate-700">
            {formatPrice(totalMRP)}
          </span>
        </div>

        {/* Discount */}
        {savings > 0 && (
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 text-[13px] font-medium text-emerald-700">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-50">
                <Tag size={13} />
              </span>
              Discount applied
            </span>

            <motion.span
              key={savings}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[13px] font-bold tabular-nums text-emerald-600"
            >
              − {formatPrice(savings)}
            </motion.span>
          </div>
        )}

        {/* Subtotal */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-slate-500">
            Subtotal
          </span>

          <span className="text-[13px] font-semibold tabular-nums text-slate-700">
            {formatPrice(subtotal)}
          </span>
        </div>

        {/* GST */}
        {gst > 0 && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-medium text-slate-500">GST</span>

            <span className="text-[13px] font-semibold tabular-nums text-slate-700">
              {formatPrice(gst)}
            </span>
          </div>
        )}

        {/* Delivery */}
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[13px] font-medium text-slate-500">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-slate-50 text-slate-400">
              <Truck size={14} />
            </span>
            Delivery charges
          </span>

          {delivery === 0 ? (
            <span className="flex items-center gap-1.5 text-[12px] font-extrabold text-emerald-600">
              <CheckCircle2 size={14} />
              FREE
            </span>
          ) : (
            <span className="text-[13px] font-semibold tabular-nums text-slate-700">
              {formatPrice(delivery)}
            </span>
          )}
        </div>
      </div>

      {/* Total section */}
      <div className="mx-4 border-t border-dashed border-slate-200 sm:mx-5" />

      <div className="relative px-4 py-5 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-slate-900">
              Total payable
            </p>

            <p className="mt-1 text-[10px] text-slate-400">
              Inclusive of applicable charges
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.p
              key={total.toFixed(2)}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
              className="text-xl font-black tracking-tight tabular-nums text-[#63854a] sm:text-2xl"
            >
              {formatPrice(total)}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Savings highlight */}
        {savings > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 flex items-center gap-3 rounded-xl border border-emerald-100 bg-gradient-to-r from-emerald-50 to-[#f5f9f1] px-3 py-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
              <Sparkles size={17} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-extrabold text-emerald-800">
                You're saving {formatPrice(savings)}!
              </p>
              <p className="mt-0.5 text-[10px] text-emerald-700/70">
                Discount applied to your order
              </p>
            </div>

            <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
          </motion.div>
        )}
      </div>

      {/* Secure footer */}
      <div className="flex items-center justify-center gap-2 border-t border-slate-100 bg-slate-50/70 px-3 py-3">
        <ShieldCheck size={14} className="text-[#63854a]" />

        <p className="text-[10px] font-medium text-slate-500">
          Secure checkout · Transparent pricing
        </p>
      </div>
    </motion.section>
  );
};

/* --------------------------------------------------
   MAIN CHECKOUT FORM
-------------------------------------------------- */

const CheckOutForm = ({
  handleRazorpay,
  cartTotals,
  deliveryCharge,
  finalGrandTotal,
  isPlacingOrder,
}) => {
  const { client } = useContext(AppContext);

  const [selectedAddressId, setSelectedAddressId] = useState(
    client?.addresses?.find(
      (address) => address.isDefault && !address.isDeleted,
    )?._id || null,
  );

  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Update selected address when client data loads or changes.
  useEffect(() => {
    const addresses = client?.addresses || [];

    const selectedStillExists = addresses.some(
      (address) => address._id === selectedAddressId && !address.isDeleted,
    );

    if (!selectedStillExists) {
      const defaultAddress = addresses.find(
        (address) => address.isDefault && !address.isDeleted,
      );

      const firstAddress = addresses.find((address) => !address.isDeleted);

      setSelectedAddressId(defaultAddress?._id || firstAddress?._id || null);
    }
  }, [client?._id, client?.addresses, selectedAddressId]);

  const closeAddressModal = () => {
    setAddressModalOpen(false);
    setEditingAddress(null);
  };

  const initialValues = {
    fullName: client?.fullName || "",
    phone: client?.phone || "",
    email: client?.email || "",
    label: "Home",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  };

  const handleSubmit = (values) => {
    if (client && !selectedAddressId) {
      toast.error("Please select a delivery address");
      return;
    }

    handleRazorpay({
      ...values,
      addressId: selectedAddressId || null,
    });
  };

  return (
    <div className="w-full space-y-4 ">
      {/* ADDRESS MODAL */}

      <AddressModal
        open={addressModalOpen}
        title={editingAddress ? "Edit address" : "Add new address"}
        onClose={closeAddressModal}
      >
        <AddAddressForm
          editingAddress={editingAddress}
          onSuccess={closeAddressModal}
        />
      </AddressModal>

      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-4">
            {/* CONTACT INFORMATION */}

            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"
            >
              <div className="border-b border-slate-100 p-4 sm:p-5">
                <SectionHeader
                  number="01"
                  icon={UserRound}
                  title="Contact information"
                  description="Enter the details for your order updates."
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <FormField
                    name="fullName"
                    label="Full name"
                    placeholder="Enter your full name"
                    icon={UserRound}
                  />

                  <FormField
                    name="phone"
                    label="Phone number"
                    placeholder="Enter your phone number"
                    icon={Phone}
                  />

                  <div className="sm:col-span-2">
                    <FormField
                      name="email"
                      label="Email address"
                      placeholder="Enter your email address"
                      icon={Mail}
                      type="email"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 bg-slate-50/80 px-4 py-3 sm:px-5">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-[#63854a]"
                />

                <p className="text-xs leading-relaxed text-slate-500">
                  Your contact information is used for order confirmation,
                  delivery updates and customer support.
                </p>
              </div>
            </motion.section>

            {/* DELIVERY ADDRESS */}

            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm"
            >
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <SectionHeader
                      number="02"
                      icon={MapPin}
                      title="Delivery address"
                      description="Choose where you want your order delivered."
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setEditingAddress(null);
                      setAddressModalOpen(true);
                    }}
                    className="shrink-0 rounded-xl border border-[#63854a]/30 bg-[#63854a]/5 px-3 py-2 text-xs font-bold text-[#63854a] transition hover:bg-[#63854a] hover:text-white sm:px-4 sm:text-sm"
                  >
                    + Add new
                  </button>
                </div>

                {client ? (
                  <AddressSelection
                    selectedId={selectedAddressId}
                    setSelectedId={setSelectedAddressId}
                    setAddressModalOpen={(open) => {
                      if (open) {
                        setEditingAddress(null);
                      }
                      setAddressModalOpen(open);
                    }}
                  />
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
                    <div className="flex items-start gap-3">
                      <MapPin
                        size={20}
                        className="mt-0.5 shrink-0 text-[#63854a]"
                      />

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          Guest checkout
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          Continue as a guest. Your delivery details can be
                          provided during the checkout process.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.section>

            {/* MOBILE ORDER SUMMARY */}

            <MobilePriceSummary
              cartTotals={cartTotals}
              deliveryCharge={deliveryCharge}
              finalGrandTotal={finalGrandTotal}
            />

            {/* PAYMENT */}

            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-2"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#63854a]/10 text-[#63854a]">
                  <LockKeyhole size={19} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Secure payment
                  </h3>
                  <p className="text-xs text-slate-500">
                    Complete your order with a secure payment.
                  </p>
                </div>
              </div>

              <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#63854a] shadow-sm">
                  <PackageCheck size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-800">
                    Order protection
                  </p>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    Your order will be processed after successful payment.
                  </p>
                </div>

                <ShieldCheck size={18} className="shrink-0 text-emerald-600" />
              </div>

              <div className="sticky bottom-0 z-20 -mx-4 border-t border-slate-100 bg-white/95 px-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
                <PayNowButton
                  isSubmitting={isSubmitting}
                  isPlacingOrder={isPlacingOrder}
                  finalGrandTotal={finalGrandTotal}
                />
              </div>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] text-slate-400">
                <LockKeyhole size={11} />
                Secure checkout powered by Razorpay
              </p>
            </motion.section>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CheckOutForm;

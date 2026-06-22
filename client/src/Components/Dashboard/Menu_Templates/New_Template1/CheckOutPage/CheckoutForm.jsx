import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Home, Mail, Phone, User, X } from "lucide-react";
import { motion, useScroll } from "framer-motion";

import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../../../../../Context/Global_Context.jsx";
import PayNowButton from "./PayNowButton.jsx";
import AddAddressForm from "./AddAddressForm.jsx";
import AddressSelection from "./AddressSelection.jsx";
import toast from "react-hot-toast";

const CheckOutForm = ({
  handleRazorpay,
  cartTotals,
  deliveryCharge,
  finalGrandTotal,
  isPlacingOrder,
}) => {
  let { client } = useContext(AppContext);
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

  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full name is required!"),
    phone: Yup.string().required("Phone is required!"),
    email: Yup.string().email("Invalid email").required("Email required!"),
  });
  const [selectedAddressId, setSelectedAddressId] = useState(
    client?.addresses?.find((a) => a.isDefault && !a.isDeleted)?._id || null,
  );
      const [addressModalOpen, setAddressModalOpen] = useState(false);
    const [editingAddress, setEditingAddress] = useState(null);
    
const AddressModal = ({ open, onClose, title, children }) => {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center">
      {/* Overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      {/* Modal */}
      <div className="relative w-full max-w-4xl bg-white rounded-sm shadow-2xl h-screen md:h-auto md:max-h-[90vh] overflow-y-auto animate-fadeIn">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-300 px-3 sm:px-6 py-2 sm:py-4 z-999 flex justify-between items-center">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-red-700 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-3 sm:p-6">{children}</div>
      </div>
    </div>
  );
};

  return (
    <div className="bg-white sm:p-2  shadow-sm border border-gray-200">
            {/* Address Modal */}
      <AddressModal
        open={addressModalOpen}
        title={editingAddress ? "Edit Address" : "Add New Address"}
        onClose={() => {
          setAddressModalOpen(false);
          setEditingAddress(null);
        }}
      >
        <AddAddressForm
          editingAddress={editingAddress}
          onSuccess={() => {
            setAddressModalOpen(false);
            setEditingAddress(null);
          }}
        />
      </AddressModal>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          if (client && !selectedAddressId) {
            toast.error("Please select a delivery address");
            return;
          }

          handleRazorpay({
            ...values,
            addressId: selectedAddressId || null,
          });
        }}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-6 py-3">
            {/* ---------------- Contact Section ---------------- */}

            <div className="bg-white rounded-xl p-2 sm:p-5 shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 mb-5">
                <h3 className="text-lg font-semibold text-gray-800">
                  Contact Information
                </h3>
              </div>

              <div className="space-y-5">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-500" />
                    Full Name
                  </label>

                  <Field
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 
                   text-sm bg-gray-50 
                   focus:bg-white focus:border-indigo-500 
                   focus:ring-1 focus:ring-indigo-500 
                   transition duration-200 outline-none"
                  />

                  <ErrorMessage
                    name="fullName"
                    component="div"
                    className="text-xs text-red-500"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    Phone Number
                  </label>

                  <Field
                    name="phone"
                    type="text"
                    placeholder="Enter your phone number"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 
                   text-sm bg-gray-50 
                   focus:bg-white focus:border-indigo-500 
                   focus:ring-1 focus:ring-indigo-500 
                   transition duration-200 outline-none"
                  />

                  <ErrorMessage
                    name="phone"
                    component="div"
                    className="text-xs text-red-500"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    Email Address
                  </label>

                  <Field
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 
                   text-sm bg-gray-50 
                   focus:bg-white focus:border-indigo-500 
                   focus:ring-1 focus:ring-indigo-500 
                   transition duration-200 outline-none"
                  />

                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-xs text-red-500"
                  />
                </div>
              </div>
            </div>

            {/* ---------------- Address Section ---------------- */}

            <div className="bg-white rounded-xl p-2 sm:p-5 shadow-sm border border-gray-200 space-y-5">
              <AddressSelection
                selectedId={selectedAddressId}
                setSelectedId={setSelectedAddressId}
                setAddressModalOpen={setAddressModalOpen}
              />
            </div>
            {/* Bill Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white block sm:hidden rounded-md p-0 mt-0 text-sm shadow-sm border border-gray-100 space-y-3"
            >
              <h4 className="font-semibold text-gray-800 text-base">
                Price Details
              </h4>

              {/* MRP */}
              <div className="flex justify-between text-gray-600">
                <span>MRP Total</span>
                <span>₹{cartTotals.totalMRP.toFixed(2)}</span>
              </div>

              {/* Discount */}
              {cartTotals.totalSavings > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount Applied</span>
                  <span>- ₹{cartTotals.totalSavings.toFixed(2)}</span>
                </div>
              )}

              {/* Subtotal */}
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span>₹{cartTotals.subTotal.toFixed(2)}</span>
              </div>

              {/* GST */}
              {cartTotals.totalGST > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>GST</span>
                  <span>₹{cartTotals.totalGST.toFixed(2)}</span>
                </div>
              )}

              {/* Delivery */}
              <div className="flex justify-between text-gray-700">
                <span>Delivery Charges</span>
                <span>
                  {deliveryCharge === 0 ? (
                    <span className="text-green-600 font-medium">Free</span>
                  ) : (
                    `₹${deliveryCharge}`
                  )}
                </span>
              </div>

              <div className="border-t border-gray-400 pt-3 flex justify-between font-bold text-gray-900 text-lg">
                <span>Total Payable</span>
                <span className="text-green-700">
                  ₹{finalGrandTotal.toFixed(2)}
                </span>
              </div>

              {cartTotals.totalSavings > 0 && (
                <div className="bg-green-50 text-green-700 text-xs p-2 rounded text-center">
                  🎉 You saved ₹{cartTotals.totalSavings.toFixed(2)} on this
                  order
                </div>
              )}
            </motion.div>

            {/* ---------------- Payment Button ---------------- */}

            <div className="pt-6">
              <div className="sticky sm:relative bottom-0 bg-white py-1">
                <PayNowButton
                  isSubmitting={isSubmitting}
                  isPlacingOrder={isPlacingOrder}
                  finalGrandTotal={finalGrandTotal}
                />
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CheckOutForm;

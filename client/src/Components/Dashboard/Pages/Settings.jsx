import React, { useState, useContext, useEffect } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { CreditCard, Key, Lock } from "lucide-react";
import { AppContext } from "../../../../Context/Global_Context";
import axios from "axios";
import toast from "react-hot-toast";

const PaymentSchema = Yup.object().shape({
  mode: Yup.string().required("Select mode"),
  paymentType: Yup.string().required("Select a payment gateway"),
  apiKey: Yup.string().required("API Key is required"),
  secretKey: Yup.string().required("Secret Key is required"),
});

const Settings = () => {
  let { backendUrl } = useContext(AppContext);
  const [shop, setShop] = useState(null);
  const [initialValues, setInitialValues] = useState({
    mode: "test",
    paymentType: "razorpay",
    apiKey: "",
    secretKey: "",
  });
  const [active, setActive] = useState(false);
    const fetchShop = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
        });
        const shopData = data.data[0];
        setShop(shopData);

        // Fetch existing payment settings
        const res = await axios.get(
          `${backendUrl}/api/payment-settings/${shopData._id}`,
        );

        if (res.data.success && res.data.settings) {
          setInitialValues({
            mode: res.data.settings.mode,
            paymentType: res.data.settings.gateway,
            apiKey: res.data.settings.apiKey || "",
            secretKey: res.data.settings.secretKey || "",
          });
          setActive(true);
        }
      } catch (error) {
        console.error("Error fetching shop/settings:", error);
        setActive(false);
      }
    };
  // Fetch shop details + existing payment settings
  useEffect(() => {

    fetchShop();
  }, []);
  const [showSecret, setShowSecret] = useState(false);

  if (!shop) return <div>Loading...</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto mt-10 px-4 grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
      <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl h-fit">
        <h3 className="font-semibold text-blue-800 mb-3">
          🚀 Setup Razorpay in 2 Minutes
        </h3>

        <ul className="text-sm text-blue-700 space-y-2">
          <li>1. Create Razorpay account</li>
          <li>2. Go to Dashboard → API Keys</li>
          <li>3. Generate Key ID & Secret</li>
          <li>4. Paste below & Save</li>
        </ul>

        <div className="mt-4 text-xs text-blue-600">
          💡 Use <b>Test mode</b> first before going live
        </div>
      </div>
      <div className="bg-white rounded-xl border border-gray-300 shadow-sm hover:shadow-md transition overflow-hidden w-full">
        <div className="from-[#469e5e] to-[#64ce80]  bg-gradient-to-r px-6 py-4 flex items-center gap-3">
          <CreditCard className="text-white w-6 h-6" />
          <h2 className="text-xl font-bold text-white">Payment Settings</h2>
        </div>

        <div className="p-6">
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={PaymentSchema}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                await axios.post(`${backendUrl}/api/payment-settings`, {
                  shopId: shop._id,
                  mode: values.mode,
                  gateway: values.paymentType,
                  apiKey: values.apiKey,
                  secretKey: values.secretKey,
                });
                toast.success("Payment settings saved successfully");
                fetchShop();
                
              } catch (err) {
                console.error("Error saving settings:", err);
                alert("Failed to save settings.");
              }
              setSubmitting(false);
            }}
          >
            {({
              errors,
              touched,
              isSubmitting,
              values,
              handleChange,
              setFieldValue,
            }) => (
              <Form className="space-y-6">
                {/* Mode */}
                <motion.div>
                  <label className="block font-medium mb-1">
                    Mode (Test / Live)
                  </label>
                  <div className="bg-gray-100 p-1 rounded-lg flex">
                    {["test", "live"].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setFieldValue("mode", m)}
                        className={`flex-1 py-2 rounded-sm text-sm font-semibold transition ${
                          values.mode === m
                            ? "bg-green-700 shadow text-white"
                            : "text-gray-600"
                        }`}
                      >
                        {m === "test" ? "🧪 Test" : "🚀 Live"}
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* Gateway */}
                <motion.div>
                  <label className="block font-medium mb-1">
                    Payment Gateway
                  </label>
                  <Field
                    as="select"
                    name="paymentType"
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-300 transition"
                  >
                    <option value="razorpay">Razorpay</option>
                    <option value="stripe">Stripe</option>
                  </Field>
                </motion.div>

                {/* API Key */}
                <motion.div className="relative">
                  <label className="block font-medium mb-1">
                    {values.paymentType === "razorpay"
                      ? "Razorpay Key ID"
                      : "Stripe Publishable Key"}
                  </label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Field
                      name="apiKey"
                      className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-300 transition outline-0"
                      placeholder="Enter API Key"
                    />
                  </div>
                </motion.div>

                {/* Secret Key */}
                <motion.div className="relative">
                  <label className="block font-medium mb-1">
                    {values.paymentType === "razorpay"
                      ? "Razorpay Secret Key"
                      : "Stripe Secret Key"}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Field
                      name="secretKey"
                      type={showSecret ? "text" : "password"}
                      className="w-full border border-gray-300 rounded-lg pl-10 pr-3 py-2 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-300 transition outline-0"
                      placeholder="Enter Secret Key"
                    />

                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <button
                        type="button"
                        onClick={() => setShowSecret(!showSecret)}
                        className="text-xs text-[#46915a] font-medium"
                      >
                        {showSecret ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>
                </motion.div>
                {values.mode === "live" && (
                  <div className="flex items-start gap-2 bg-red-50 border border-red-200 p-3 rounded-lg text-xs text-red-600">
                    <span>⚠️</span>
                    <p>
                      Live mode will process real payments. Make sure your keys
                      are valid.
                    </p>
                  </div>
                )}
                {/* Save Button */}
                {active ? (
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full from-[#469e5e] to-[#64ce80]  bg-gradient-to-r text-white py-3 rounded-lg font-semibold shadow-sm hover:shadow-md transition"
                  >
                    {isSubmitting ? "Updating..." : "Update Settings"}
                  </motion.button>
                ) : (
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full from-[#469e5e] to-[#46915a]  bg-gradient-to-r text-white py-3 rounded-sm font-semibold shadow-sm hover:shadow-md transition"
                  >
                    {isSubmitting ? "Saving..." : "Save Settings"}
                  </motion.button>
                )}
              </Form>
            )}
          </Formik>
        </div>
      </div>
      <div className="bg-white border border-gray-400 rounded-xl p-4 shadow-sm h-fit mb-30">
        <h4 className="font-semibold text-gray-800 mb-3">
          🔐 Connection Status
        </h4>

        <div className="flex items-center gap-2 text-sm">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          Connected
        </div>

        <p className="text-xs text-gray-500 mt-2">
          Your payment gateway is ready to accept payments.
        </p>

        <div className="mt-4 text-xs text-gray-400">Last updated: Just now</div>
      </div>
    </motion.div>
  );
};

export default Settings;

import React, { useState, useContext, useEffect } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";
import { CreditCard, Key, Lock } from "lucide-react";
import { AppContext } from "../../../../Context/Global_Context";
import axios from "axios";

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

  // Fetch shop details + existing payment settings
  useEffect(() => {
    const fetchShop = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
        });
        const shopData = data.data[0];
        setShop(shopData);

        // Fetch existing payment settings
        const res = await axios.get(
          `${backendUrl}/api/payment-settings/${shopData._id}`
        );

        if (res.data.success && res.data.settings) {
          setInitialValues({
            mode: res.data.settings.mode,
            paymentType: res.data.settings.gateway,
            apiKey: res.data.settings.apiKey || "",
            secretKey: res.data.settings.secretKey || "",
          });
        }
      } catch (error) {
        console.error("Error fetching shop/settings:", error);
      }
    };
    fetchShop();
  }, []);

  if (!shop) return <div>Loading...</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto mt-10 px-4 w-full"
    >
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 w-full">
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-4 flex items-center gap-3">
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
                alert("Payment settings saved successfully!");
              } catch (err) {
                console.error("Error saving settings:", err);
                alert("Failed to save settings.");
              }
              setSubmitting(false);
            }}
          >
            {({ errors, touched, isSubmitting, values, handleChange }) => (
              <Form className="space-y-6">
                {/* Mode */}
                <motion.div>
                  <label className="block font-medium mb-1">
                    Mode (Test / Live)
                  </label>
                  <Field
                    as="select"
                    name="mode"
                    className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-300 transition"
                  >
                    <option value="test">Test</option>
                    <option value="live">Live</option>
                  </Field>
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
                    className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-300 transition"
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
                      className="w-full border rounded-lg pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-300 transition"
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
                      type="password"
                      className="w-full border rounded-lg pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-300 transition"
                      placeholder="Enter Secret Key"
                    />
                  </div>
                </motion.div>

                {/* Save Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition"
                >
                  {isSubmitting ? "Saving..." : "Save Settings"}
                </motion.button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;

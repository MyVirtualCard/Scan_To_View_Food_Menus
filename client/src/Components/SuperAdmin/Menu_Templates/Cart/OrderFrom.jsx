import { useFormik } from "formik";
import { useContext } from "react";
import * as Yup from "yup";
import { AppContext } from "../../../../../Context/Global_Context";

const OrderFrom = ({
  setshowModal,
  gstAmount,
  grandTotal,
  totalAmount,
  offerAmount,
  Shop,
}) => {
  let { cart, totalItems, setCart } = useContext(AppContext);

  const ownerNumber = `${Shop?.phone.split('-')[0]+Shop?.phone.split('-')[1]}`; // shop owner's WhatsApp number

  const formik = useFormik({
    initialValues: {
      name: "",
      whatsapp: "",
      address: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required!"),
      whatsapp: Yup.string()
        .matches(/^\d{10}$/, "Enter a valid 10-digit number!")
        .required("WhatsApp number is required!"),
      address: Yup.string().required("Address is required!"),
    }),
    onSubmit: (values) => {
      const orderDetails = cart
        .map(
          (item) =>
            `🧆 ${item.itemName}\nQty: ${item.quantity}\nPrice: ₹${
              item.offerPrice != null
                ? item.offerPrice * item.quantity
                : item.price * item.quantity
            }\n`
        )
        .join("\n");
      const message = `*🛒 New Order*

👤 *Name:* ${values.name}
📞 *WhatsApp:* ${values.whatsapp}
🏠 *Address:* ${values.address}

🧾 *Order Details:*
${cart
  .map(
    (item) =>
      `🍽️ ${item.itemName}\n Qty: ${item.quantity}    Price: ₹${
        item.price * item.quantity
      } | ${item.offerPrice != null ? `Offer Price: ₹ ${item.offerPrice * item.quantity}`: ""
    }`
  )
  .join("\n\n")}

----------------------------
🧮 *Price (${totalItems}-Item):* ₹${totalAmount + offerAmount}
💸 *Discount:* -₹${offerAmount}
🧮 *Subtotal:* ₹${totalAmount}
📊 *GST (${Shop?.gst}%):* ₹${Math.floor(gstAmount).toFixed(2)}

🟩 *Grand Total: ₹${grandTotal.toFixed(0)}*`;

      const encodedMessage = encodeURIComponent(message);
      window.open(
        `https://wa.me/${ownerNumber}?text=${encodedMessage}`,
        "_blank"
      );
      // ✅ Clear cart
      setCart([]);

      // ✅ Close modal
      setshowModal(false);

      // ✅ Reset form
      formik.resetForm();
    },
  });
  return (
    <>
      <div className="fixed inset-0 bg-gray-200 bg-opacity-40 flex flex-col justify-center items-center w-full align-middle content-center h-full z-50 min-sm:h-full gap-1.5 max-sm:justify-start p-3" style={{backgroundColor:'#3a486e'}}>
        <div className="title text-2xl text-yellow-200">
          <h4>Place Your Order</h4>
        </div>
        <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
          <h3 className="text-lg font-bold mb-4">Enter Delivery Details</h3>

          <form onSubmit={formik.handleSubmit} className="space-y-4">
            <div>
              <input
                name="name"
                placeholder="Your Name"
                className="w-full border px-3 py-2 rounded outline-none"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-sm">{formik.errors.name}</p>
              )}
            </div>

            <div>
              <input
                name="whatsapp"
                placeholder="WhatsApp Number"
                className="w-full border px-3 py-2 rounded outline-none"
                value={formik.values.whatsapp}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.whatsapp && formik.errors.whatsapp && (
                <p className="text-red-500 text-sm">{formik.errors.whatsapp}</p>
              )}
            </div>

            <div>
              <textarea
                name="address"
                 id="address"
                placeholder="Delivery Address"
                className="w-full border px-3 py-2 rounded outline-none"
                rows={3}
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.address && formik.errors.address && (
                <p className="text-red-500 text-sm">{formik.errors.address}</p>
              )}
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setshowModal(false)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Send Order
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default OrderFrom;

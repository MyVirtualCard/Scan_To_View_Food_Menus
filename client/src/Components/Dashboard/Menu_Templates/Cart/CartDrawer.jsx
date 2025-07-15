// CartDrawer.jsx
import { useContext, useState } from "react";
import { AppContext } from "../../../../../Context/Global_Context";
import { LuBadgeMinus, LuBadgePlus } from "react-icons/lu";
import "./CartDrawer.scss";
import { useFormik } from "formik";
import * as Yup from "yup";
import OrderFrom from "./OrderFrom";
const CartDrawer = ({ Shop }) => {
  const {
    cart,
    setCart,
    totalItems,
    totalAmount,
    removeFromCart,
    totalPrice,
    offerAmount,
  } = useContext(AppContext);

  let [showModal, setshowModal] = useState(false);
  const GST_RATE = Number(Shop?.gst || 0); // 5% GST
  const handleQuantityChange = (itemName, action) => {
    const updatedItems = cart.map((item) => {
      if (item.itemName === itemName) {
        const newQty = action === "inc" ? item.quantity + 1 : item.quantity - 1;
        return { ...item, quantity: Math.max(newQty, 1) }; // Prevent going below 1
      }
      return item;
    });
    setCart(updatedItems);
  };

  const gstAmount = (GST_RATE / 100) * totalAmount;
  const grandTotal = Math.floor(totalAmount + gstAmount);

  const sendWhatsApp = () => {
    const { name, whatsapp, address } = formData;

    if (!name || !whatsapp || !address) {
      alert("Please fill all fields");
      return;
    }

    const orderDetails = cartItems
      .map(
        (item) =>
          `🧆 ${item.name}\nQty: ${item.quantity}\nPrice: ₹${
            item.offerPrice * item.quantity
          }\n`
      )
      .join("\n");

    const message = `🛒 *New Order*\n\n👤 Name: ${name}\n📞 WhatsApp: ${whatsapp}\n🏠 Address: ${address}\n\n🧾 Order Details:\n${orderDetails}\n--------------------\nSubtotal: ₹${subTotal}\nDiscount: -₹${DISCOUNT}\nGST (${GST_RATE}%): ₹${gst.toFixed(
      2
    )}\n\n*Total: ₹${totalWithTax.toFixed(0)}*`;

    const encodedMessage = encodeURIComponent(message);
    const ownerNumber = "91XXXXXXXXXX"; // Replace with owner WhatsApp number
    window.open(
      `https://wa.me/${ownerNumber}?text=${encodedMessage}`,
      "_blank"
    );
  };
  return (
    <div className="w-full mx-auto cart_session">
      <div className="title">
        <h2 className="text-lg font-semibold">
          🛒 {totalItems} Item{totalItems !== 1 ? "s" : ""} in your cart
        </h2>
      </div>

      {cart.length === 0 ? (
        <p className="text-gray-500 w-full flex align-middle items-center justify-center mt-5 text-red-400">
          Your cart is empty!.
        </p>
      ) : (
        <>
          <div className="cart_items">
            {cart.map((data, index) => {
              return (
                <div className="item" key={index}>
                  <div className="image">
                    {data.image?.url ? (
                      <img src={data?.image?.url} alt="image" />
                    ) : (
                      <img
                        src="https://img.freepik.com/premium-vector/grab-this-carefully-crafted-vector-pictures-trendy-style-easy-use-icon_142112-7315.jpg"
                        alt="image"
                      />
                    )}
                  </div>
                  <div className="content">
                    <div className="title">
                      <h4>{data?.itemName || ""}</h4>
                      <p>
                        <small>Seller : </small>
                        {data?.shopUsername || ""}
                      </p>
                    </div>
                    <div className="price_list">
                      <div className="price">
                        {data?.offerPrice == null ? (
                          <p>₹ {data.price * data.quantity}</p>
                        ) : (
                          <p className="line">₹ {data.price * data.quantity}</p>
                        )}
                      </div>
                      {data?.offerPrice != null && (
                        <>
                          <div className="offer">
                            <p>₹ {data.offerPrice * data.quantity}</p>
                          </div>
                          <div className="discount">
                            <p>
                              {Math.round(
                                ((data?.price - data?.offerPrice) /
                                  data?.price) *
                                  100
                              )}
                              % Off
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="quantity">
                    <div className="title">Qty</div>
                    <div className="increase_qty">
                      <div className="minus">
                        <LuBadgeMinus
                          onClick={() =>
                            handleQuantityChange(data.itemName, "dec")
                          }
                        />
                      </div>
                      <div className="value">{data.quantity}</div>
                      <div className="plus">
                        <LuBadgePlus
                          onClick={() =>
                            handleQuantityChange(data.itemName, "inc")
                          }
                        />
                      </div>
                    </div>
                  </div>
                  {/* <div className="added_date">
                  <div className="title">Added</div>

                  <small>Tue Jul 22</small>
                </div> */}
                  <div className="action">
                    <button
                      className=" text-sm hover:underline"
                      onClick={() => removeFromCart(data._id)}
                    >
                      {window.innerWidth <= 776 ? "X" : "Remove"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {/* Total Section */}
          <div className="price_details">
            <span className="font-semibold text-lg">
              Price ({totalItems}-Item) <p>₹ {totalAmount + offerAmount}</p>
            </span>
            <span>
              Discount <p>- ₹{offerAmount} </p>
            </span>
            <span className="font-semibold text-lg">
              Sub-Total <p>₹ {totalAmount}</p>
            </span>
            <span></span>
            <span>
              GST {Shop.gst}%<p>₹{Math.floor(gstAmount)} </p>
            </span>
            <span>
              Grand Total<p>₹{grandTotal} </p>
            </span>
            <button
              className="bg-green-600 text-white px-5 py-2 rounded my-4 hover:bg-green-500"
              onClick={() => setshowModal(true)}
            >
              Place Order
            </button>
          </div>
        </>
      )}

      {showModal && (
        <div className="form_container">
          <OrderFrom
            showModal={showModal}
            setshowModal={setshowModal}
            gstAmount={gstAmount}
            grandTotal={grandTotal}
            totalAmount={totalAmount}
            offerAmount={offerAmount}
            Shop={Shop}
            totalItems={totalItems}
          />
        </div>
      )}
    </div>
  );
};

export default CartDrawer;

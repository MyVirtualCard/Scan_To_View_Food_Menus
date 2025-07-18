// CartDrawer.jsx
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../../../../Context/Global_Context";
import { LuBadgeMinus, LuBadgePlus } from "react-icons/lu";
import "./CartDrawer.scss";
import OrderFrom from "./OrderFrom";
import axios from "axios";
const CartDrawer = ({
  Shop,
  showModal,
  setshowModal,
  RecentOrder,
  OrderHistory,
  setRecentOrder
}) => {
  const {
    cart,
    setCart,
    totalItems,
    totalAmount,
    removeFromCart,
    totalPrice,
    offerAmount,
    backendUrl,
  } = useContext(AppContext);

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
  let FetchRecentOrder = async () => {
    let res = await axios.get(
      `${backendUrl}/api/orders/${RecentOrder?.orderId}`
    );

    console.log(res.data.data)
    setRecentOrder(res.data.data);
  };

  useEffect(() => {
    FetchRecentOrder();
  }, [RecentOrder]);

  console.log(RecentOrder)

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

{/* //Orders */}
      <div className="orders_container">
        <div className="order_title">
          <h4>Recent Order</h4>
        </div>
        {RecentOrder !=null ?   <div
                  className="bill_box relative"
                  style={{
                    fontFamily: '"Courier New", Courier, monospace',
                    fontSize: "12px",
                    width: "300px",
                    padding: "10px",
                    lineHeight: "1.5",
                  }}
                >
                  <div id="print-section">
                    <div className="w-[280px] p-0 font-mono text-[12px]  mx-auto">
                      {/* Header */}
                      <div className="text-center mb-2">
                        <p className="font-bold text-sm text-center">
                          {Shop?.shopName || ""}
                        </p>
                        <p>{Shop?.addressLine1 || ""}</p>
                        <p className="font-bold mt-2">CASH/BILL</p>
                      </div>
        
                      {/* Bill Meta Info */}
                      <div className="flex justify-between text-xs mb-1">
                        <span className="flex  gap-0.2">ORD ID-<p>{RecentOrder?.orderId}</p></span>
                        
                      </div>
                      <div className="text-right text-xs mb-2 flex justify-between text-gray-600">
                        <span>{RecentOrder?.date}</span>
                       <span> {RecentOrder?.time}</span>
                      </div>
        
                      {/* Items Table */}
                      <table className="w-full border-spacing-y-0">
                        <thead className="border-b border-black">
                          <tr className="border-b border-black">
                            <th className="text-left">Sn</th>
                            <th className="text-left">Item</th>
                            <th className="text-center">Qty</th>
                            <th className="text-right">Rate</th>
                            <th className="text-right">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {RecentOrder?.items[0]?.length > 0 &&
                            RecentOrder?.items[0]?.map((data, index) => (
                              <tr
                                key={index}
                                className={index === cart.length - 1 ? "" : ""}
                              >
                                <td>{index + 1}</td>
                                <td className="text-left">{data.itemName}</td>
                                <td className="text-center">{data.quantity}</td>
                                <td className="text-right">{data.price}</td>
                                <td className="text-right">
                                  {data.price * data.quantity}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
        
                      {/* Summary */}
                      <div className="mt-2 border-t border-dotted border-black pt-1 space-y-[2px]">
                        <div className="flex justify-between">
                          <span>Payment via</span>
                          <span className="font-bold">CASH</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Price ({totalItems}-Item)</span>
                          <span>₹{RecentOrder?.price}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Discount:</span>
                          <span>- ₹{RecentOrder?.discount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sub Total:</span>
                          <span>₹{RecentOrder?.subTotal}</span>
                        </div>
        
                        <div className="flex justify-between  border-b border-dotted border-gray-400">
                          <span>GST:</span>
                          <span>₹{RecentOrder?.tax?.gst}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>CGST:</span>
                          <span>₹{RecentOrder?.tax?.cgst}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>SGST:</span>
                          <span>₹{RecentOrder?.tax?.sgst}</span>
                        </div>
        
                        <div className="flex justify-between font-bold border-t border-dotted border-black pt-1 mt-1">
                          <span>Total Due:</span>
                          <span>₹{RecentOrder?.totalAmount}</span>
                        </div>
        
                        <div className="mt-2">
                          <p className="text-center">
                            Rupees {RecentOrder?.amountInWords} Only
                          </p>
                        </div>
                      </div>
        
                      {/* Footer */}
                      <div className="text-center mt-2 text-[11px]">
                        <p>Thank you for your visit!</p>
                        <p>This software is designed by zapdine.com</p>
                      </div>
                    </div>
                  </div>
                </div>: <p className="w-full flex items-center justify-start text-green-500 text-sm">Order Not Yet Placed!</p>}
           
      </div>
    </div>
  );
};

export default CartDrawer;

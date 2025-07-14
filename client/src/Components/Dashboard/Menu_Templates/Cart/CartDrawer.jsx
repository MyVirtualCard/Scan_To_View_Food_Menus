// CartDrawer.jsx
import { useContext } from "react";
import { AppContext } from "../../../../../Context/Global_Context";
import './CartDrawer.scss'
const CartDrawer = () => {
  const { cart, totalItems, totalAmount, removeFromCart,totalPrice  } = useContext(AppContext);

  console.log(cart)
 return (
    <div className="w-full mx-auto cart_session">
      {/* <div className="flex justify-between items-center  pb-2 mb-4">
        <h2 className="text-lg font-semibold">
          🛒 {totalItems} item{totalItems !== 1 ? "s" : ""} in your cart
        </h2>
        <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-1 rounded">
          Checkout ₹{totalPrice}
        </button>
      </div> */}

      <div className="title">
          <h2 className="text-lg font-semibold">
          🛒 {totalItems} item{totalItems !== 1 ? "s" : ""} in your cart
        </h2>
      </div>

      <div className="cart_items">
        <div className="item">

      <div className="image">
        <img src="https://img.freepik.com/free-photo/high-angle-pakistan-food-arrangement_23-2148821546.jpg?uid=R128523969&ga=GA1.1.797873182.1752061799&semt=ais_hybrid&w=740" alt="image" />
      </div>
      <div className="content">
        <div className="title">
          
        </div>
      </div>

        </div>
      </div>

      {/* {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="space-y-4  overflow-y-auto cart_list">
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 border-b-gray-700 pb-5 bg-white"
            >
              <img
                src={item.image?.url}
                alt={'image'}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{item.itemName}</h3>
                <p className="text-sm text-gray-500">
                  Qty:1 | Base: ₹{item.price}
                </p>
              </div>
              <div className="text-right">
                {item.offerPrice > 0 ? (
                  <>
                    <p className="text-green-600 font-bold text-sm">
                      ₹{item.offerPrice}
                    </p>
                    <p className="text-xs line-through text-gray-400">
                      ₹{item.price}
                    </p>
                  </>
                ) : (
                  <p className="font-bold">₹{item.price}</p>
                )}
              </div>
              <button
                className="text-red-600 text-sm hover:underline"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart">

          </div>
        </div>
      )} */}
    </div>
  );
};

export default CartDrawer;

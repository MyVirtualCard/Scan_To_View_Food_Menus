import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";
import Navbar from "../Navbar/Navbar";


const ProductPage = () => {
  let { backendUrl } = useContext(AppContext);
  const { shopUsername, productSlug } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  let[Shop,setShop]=useState();

    // ✅ Fetch shop data
  useEffect(() => {
    const fetchShopData = async () => {
      setLoading(true);
 
      try {
        const hostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
        let apiUrl = "";

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const pathSegment = window.location.pathname.split("/").filter(Boolean)[0];
          if (!pathSegment) throw new Error("Shop path not provided");
          apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        }

        const res = await axios.get(apiUrl);
        setShop(res.data.shop || null);
    
      } catch (err) {
        console.error("❌ Fetch error:", err);
       
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, []);
  // 🔹 Fetch product & related products
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          `${backendUrl}/api/alldata/${shopUsername}/product/${productSlug}`
        );
        if (data.success) {
          setProduct(data.product);

          // 🔹 Fetch related products (e.g. same category)
          const relatedRes = await axios.get(
            `${backendUrl}/api/alldata/${shopUsername}/related/${data.product.category}`
          );
          if (relatedRes.data.success) {
            setRelatedProducts(relatedRes.data.products);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [shopUsername, productSlug]);

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!product) return <div className="text-center py-10">Product not found</div>;

  return (
    <div className="max-w-1300px max-auto">
      {/* 🔹 Navbar */}
      <Navbar Shop={Shop}/>

   {/* 🔹 Product Section */}
<div className="p-6 max-w-[1300px] mx-auto mt-6">
  <div className="flex flex-col md:flex-row gap-10">
    
    {/* Left: Product Image */}
    <div className="w-full md:w-1/2 flex justify-center">
      <img
        src={
          product.ImageType === "Upload_Image"
            ? product.image?.url
            : product.ImageType === "Paste_Image_Address"
            ? product.ImageAddress
            : product.IconLink
        }
        alt={product.itemName}
        className="max-h-full max-w-full object-contain hover:opacity-85"
      />
    </div>

    {/* Right: Product Details */}
    <div className="flex-1">
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-800">{product.itemName}</h1>

      {/* Price + Offer */}
      <div className="mt-2 flex items-center gap-3">
        {product.offerPrice ? (
          <>
            <span className="text-gray-500 line-through text-xl">
              ₹{product.price}
            </span>
            <span className="text-green-600 font-bold text-2xl">
              ₹{product.offerPrice}
            </span>
          </>
        ) : (
          <span className="text-green-600 font-bold text-2xl">
            ₹{product.price}
          </span>
        )}
        {product.unit && (
          <span className="text-gray-600 text-lg"> / {product.unit}</span>
        )}
      </div>

  
     {/* Quantity + Add to Cart */}
<div className="mt-6">
  <div className="flex gap-3">
    {/* Quantity Selector */}
    <div className="flex border border-gray-200 rounded overflow-hidden">
      <button className="px-3 py-2  text-gray-800 hover:bg-green-600 hover:opacity-85 hover:text-white">
        -
      </button>
      <input
        type="number"
        value={1}
        readOnly
        className=" text-gray-800 text-center border-l border-gray-200 border-r font-semibold"
      />
      <button  className="px-3 py-2  text-gray-800 hover:bg-green-600 hover:opacity-85 hover:text-white">
        +
      </button>
    </div>

    {/* Add to Cart Button */}
    <button className="flex-1 px-6 py-2 bg-green-600 opacity-80 text-white font-medium rounded hover:bg-green-700 transition">
      Add To Cart
    </button>
  </div>

  {/* Add to Wishlist */}
  <div className="mt-3 flex items-center gap-2 cursor-pointer text-gray-600 hover:text-green-600">
    <span className="text-lg">♡</span>
    <span className="text-sm">Add to wishlist</span>
  </div>
</div>


      {/* Extra Info: depends on product type */}
      <div className="mt-6">
        {product.type === "Clothing" ? (
          <>
            <h2 className="text-lg font-semibold mb-2">Available Sizes</h2>
            <div className="flex gap-2 flex-wrap">
              {product.sizes?.map((s, i) => (
                <button
                  key={i}
                  className="px-4 py-2 border rounded hover:bg-gray-100"
                >
                  {s}
                </button>
              ))}
            </div>
            {product.colors?.length > 0 && (
              <>
                <h2 className="text-lg font-semibold mt-4 mb-2">Colors</h2>
                <div className="flex gap-2">
                  {product.colors.map((c, i) => (
                    <span
                      key={i}
                      className="w-8 h-8 rounded-full border"
                      style={{ backgroundColor: c }}
                    ></span>
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <>
            <h2 className="text-lg font-semibold mb-2">Description</h2>

            <p className="text-gray-700"   dangerouslySetInnerHTML={{ __html: product.description }}></p>
          </>
        )}
      </div>
    </div>
  </div>
</div>


      {/* 🔹 Related Products */}
      <div className="max-w-6xl mx-auto mt-12 px-6">
        <h2 className="text-xl font-semibold mb-4">Related Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.length > 0 ? (
            relatedProducts.map((item) => (
              <div
                key={item._id}
                className="bg-white p-4 rounded-lg shadow hover:shadow-md transition cursor-pointer"
              >
                <img
                  src={item.image?.url}
                  alt={item.name}
                  className="h-40 w-full object-contain"
                />
                <h3 className="text-gray-800 font-medium mt-2 line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-green-600 font-bold">₹{item.price}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No related products found</p>
          )}
        </div>
      </div>

    </div>
  );
};

export default ProductPage;

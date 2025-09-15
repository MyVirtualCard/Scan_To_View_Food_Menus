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
  }, [backendUrl]);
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
      <div className="p-6 max-w-6xl mx-auto mt-6">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <img
              src={product.image?.url}
              alt={product.name}
              className="w-full h-[400px] object-contain rounded-lg shadow-md"
            />
          </div>

          {/* Product Details */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
            <p className="text-green-600 font-bold mt-2 text-2xl">
              ₹{product.price}
            </p>
            <p className="mt-4 text-gray-700">{product.description}</p>

            {/* Add to Cart Button */}
            <button className="mt-6 px-6 py-3 bg-green-600 text-white rounded-md shadow hover:bg-green-700 transition">
              Add to Cart
            </button>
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

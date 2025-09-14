import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AppContext } from "../../../../../../Context/Global_Context";

const ProductPage = () => {
    let{backendUrl}=useContext(AppContext)
  const { shopUsername, productSlug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(
          `${backendUrl}/api/alldata/${shopUsername}/product/${productSlug}`
        );
        if (data.success) setProduct(data.product);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [shopUsername, productSlug]);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={product.image?.url}
          alt={product.name}
          className="w-full md:w-1/2 h-96 object-cover rounded"
        />
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-orange-600 font-bold mt-2 text-xl">₹{product.price}</p>
          <p className="mt-4 text-gray-700">{product.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;

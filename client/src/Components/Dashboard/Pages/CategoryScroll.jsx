

import { useEffect, useState, useContext } from "react";
import axios from "axios";
import Select from "react-select";
import { AppContext } from "../../../../Context/Global_Context";

const CategoryScroll = ({ products, setProducts }) => {
  const { backendUrl, shop } = useContext(AppContext);

  const [parents, setParents] = useState([]);
  const [children, setChildren] = useState([]);
  const [selectedParent, setSelectedParent] = useState(null);
  const [selectedChild, setSelectedChild] = useState(null);

  const [loadingProducts, setLoadingProducts] = useState(false);

  // 🔹 Fetch categories
  const fetchAllCategory = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/category/allcategories/${shop[0]?.shopUsername}`,
        { withCredentials: true }
      );

      if (res.data.success) {
        setParents(res.data?.data?.parentCategories || []);
        setChildren(res.data?.data?.childCategories || []);
      } else {
        setParents([]);
        setChildren([]);
      }
    } catch (err) {
      console.error("❌ Fetch Categories Error:", err.message);
    }
  };

  useEffect(() => {
    fetchAllCategory();
  }, []);

  // 🔹 Filter child categories of selected parent
  const getChildCategories = (parentId) =>
    children.filter((c) => c.parentCategory === parentId);

  // 🔹 Format options for react-select
  const formatOptions = (list) =>
    list.map((cat) => ({
      value: cat._id,
      label: cat.categoryName,
      image:
        cat.ImageType === "Upload_Image"
          ? cat.image?.url
          : cat.ImageType === "Paste_Image_Address"
          ? cat.ImageAddress
          : cat.ImageType === "Icon_Link"
          ? cat.IconLink
          : null,
    }));

  // 🔹 Custom option rendering with image
  const customOption = (props) => {
    const { innerRef, innerProps, data } = props;
    return (
      <div
        ref={innerRef}
        {...innerProps}
        className="flex items-center gap-2 p-2 hover:bg-violet-200 cursor-pointer"
      >
        {data.image ? (
          <img
            src={data.image}
            alt={data.label}
            className="w-10  rounded-sm object-cover hover:w-20"
          />
        ) : (
          <span className="w-6 h-6 flex items-center justify-center text-gray-400 text-xs border rounded-full">
            ?
          </span>
        )}
        <span className="text-sm">{data.label}</span>
      </div>
    );
  };

  // 🔹 Fetch products by category
  const fetchProductsByCategory = async (id, type = "parent") => {
    try {
      setLoadingProducts(true);
      const url =
        type === "parent"
          ? `${backendUrl}/api/item/parent/${id}`
          : `${backendUrl}/api/item/sub/${id}`;
      const res = await axios.get(url, { withCredentials: true });
      if (res.data.success) {
        setProducts(res.data.data || []);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error("❌ Fetch Products Error:", err.message);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  // 🔹 Initial load: all products
  useEffect(() => {
    if (shop[0]?._id) {
      axios
        .get(`${backendUrl}/api/item/All/${shop[0]?._id}`, { withCredentials: true })
        .then((res) => {
          if (res.data.success) setProducts(res.data.data || []);
        })
        .catch((err) => console.error("❌ Fetch All Products Error:", err.message));
    }
  }, [shop]);

  // 🔹 Handle parent change
  const handleParentChange = (option) => {
    setSelectedParent(option);
    setSelectedChild(null);
    if (option) fetchProductsByCategory(option.value, "parent");
    else {
      // reset to all products if cleared
      axios
        .get(`${backendUrl}/api/item/All/${shop[0]?._id}`, { withCredentials: true })
        .then((res) => setProducts(res.data.data || []))
        .catch(() => setProducts([]));
    }
  };

  // 🔹 Handle child change
  const handleChildChange = (option) => {
    setSelectedChild(option);
    if (option) fetchProductsByCategory(option.value, "sub");
    else if (selectedParent) fetchProductsByCategory(selectedParent.value, "parent");
  };

  return (
    <div className="flex gap-4 w-full mb-1">
      {/* Parent Dropdown */}
      <div className="w-1/2">
        <label className="block text-sm font-medium mb-1">Parent Category</label>
        <Select
          options={formatOptions(parents)}
          value={selectedParent}
          onChange={handleParentChange}
          components={{ Option: customOption }}
          placeholder="Select Parent Category"
          isClearable
        />
      </div>

      {/* Child Dropdown */}
      <div className="w-1/2">
        <label className="block text-sm font-medium mb-1">Sub Category</label>
        <Select
          options={formatOptions(getChildCategories(selectedParent?.value))}
          value={selectedChild}
          onChange={handleChildChange}
          components={{ Option: customOption }}
          placeholder="Select Sub Category"
          isClearable
          isDisabled={!selectedParent}
        />
      </div>
    </div>
  );
};

export default CategoryScroll;

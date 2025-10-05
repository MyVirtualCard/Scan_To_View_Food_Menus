// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import Select, { components } from "react-select";

// const NoDropdownIndicator = () => null; // Removes the dropdown arrow
// const NoIndicatorSeparator = () => null; // Removes the separator line

// import { AppContext } from "../../../../Context/Global_Context";

// const CategoryScroll = ({ products, setProducts }) => {
//   const { backendUrl, shop } = useContext(AppContext);

//   const [parents, setParents] = useState([]);
//   const [children, setChildren] = useState([]);
//   const [selectedParent, setSelectedParent] = useState(null);
//   const [selectedChild, setSelectedChild] = useState(null);

//   const [loadingProducts, setLoadingProducts] = useState(false);

//   // 🔹 Fetch categories
//   const fetchAllCategory = async () => {
//     try {
//       const res = await axios.get(
//         `${backendUrl}/api/category/allcategories/${shop[0]?.shopUsername}`,
//         { withCredentials: true }
//       );

//       if (res.data.success) {
//         setParents(res.data?.data?.parentCategories || []);
//         setChildren(res.data?.data?.childCategories || []);
//       } else {
//         setParents([]);
//         setChildren([]);
//       }
//     } catch (err) {
//       console.error("❌ Fetch Categories Error:", err.message);
//     }
//   };

//   useEffect(() => {
//     fetchAllCategory();
//   }, []);

//   // 🔹 Filter child categories of selected parent
//   const getChildCategories = (parentId) =>
//     children.filter((c) => c.parentCategory === parentId);

//   // 🔹 Format options for react-select
//   const formatOptions = (list) =>
//     list.map((cat) => ({
//       value: cat._id,
//       label: cat.categoryName,
//       image:
//         cat.ImageType === "Upload_Image"
//           ? cat.image?.url
//           : cat.ImageType === "Paste_Image_Address"
//           ? cat.ImageAddress
//           : cat.ImageType === "Icon_Link"
//           ? cat.IconLink
//           : null,
//     }));

//   // 🔹 Custom option rendering with image
//   const customOption = (props) => {
//     const { innerRef, innerProps, data } = props;
//     return (
//       <div
//         ref={innerRef}
//         {...innerProps}
//         className="flex items-center gap-2 p-2 hover:bg-violet-200 cursor-pointer"
//       >
//         {data.image ? (
//           <img
//             src={data.image}
//             alt={data.label}
//             className="w-10  rounded-sm object-cover hover:w-20"
//           />
//         ) : (
//           <span className="w-6 h-6 flex items-center justify-center text-gray-400 text-xs border rounded-full">
//             ?
//           </span>
//         )}
//         <span className="text-sm">{data.label}</span>
//       </div>
//     );
//   };

//   // 🔹 Fetch products by category
//   const fetchProductsByCategory = async (id, type = "parent") => {
//     try {
//       setLoadingProducts(true);
//       const url =
//         type === "parent"
//           ? `${backendUrl}/api/item/parent/${id}`
//           : `${backendUrl}/api/item/sub/${id}`;
//       const res = await axios.get(url, { withCredentials: true });
//       if (res.data.success) {
//         setProducts(res.data.data || []);
//       } else {
//         setProducts([]);
//       }
//     } catch (err) {
//       console.error("❌ Fetch Products Error:", err.message);
//       setProducts([]);
//     } finally {
//       setLoadingProducts(false);
//     }
//   };

//   // 🔹 Initial load: all products
//   useEffect(() => {
//     if (shop[0]?._id) {
//       axios
//         .get(`${backendUrl}/api/item/All/${shop[0]?._id}`, {
//           withCredentials: true,
//         })
//         .then((res) => {
//           if (res.data.success) setProducts(res.data.data || []);
//         })
//         .catch((err) =>
//           console.error("❌ Fetch All Products Error:", err.message)
//         );
//     }
//   }, [shop]);

//   // 🔹 Handle parent change
//   const handleParentChange = (option) => {
//     setSelectedParent(option);
//     setSelectedChild(null);
//     if (option) fetchProductsByCategory(option.value, "parent");
//     else {
//       // reset to all products if cleared
//       axios
//         .get(`${backendUrl}/api/item/All/${shop[0]?._id}`, {
//           withCredentials: true,
//         })
//         .then((res) => setProducts(res.data.data || []))
//         .catch(() => setProducts([]));
//     }
//   };

//   // 🔹 Handle child change
//   const handleChildChange = (option) => {
//     setSelectedChild(option);
//     if (option) fetchProductsByCategory(option.value, "sub");
//     else if (selectedParent)
//       fetchProductsByCategory(selectedParent.value, "parent");
//   };

//   return (
//     <div className="flex sm:flex-row flex-col gap-4 w-full mb-1">
//       {/* Parent Dropdown */}
//       <div className="w-full sm:w-1/2">
//         <label className="block text-sm font-medium mb-1">
//           Parent Category
//         </label>
//         <Select
//           options={formatOptions(parents)}
//           value={selectedParent}
//           onChange={handleParentChange}
//           components={{
//             Option: customOption,
//             DropdownIndicator: NoDropdownIndicator,
//             IndicatorSeparator: NoIndicatorSeparator,
//           }}
//           placeholder="Select Parent Category"
//           isClearable
//           className="text-[0.8rem] sm:text-md cursor-default select-none"
//           styles={{
//             control: (base) => ({
//               ...base,
//               cursor: "default", // Removes pointer cursor
//               boxShadow: "none", // No focus shadow
//               borderColor: "#d1d5db", // Tailwind gray-300
//               "&:hover": { borderColor: "#9ca3af" }, // Tailwind gray-400 on hover
//             }),
//             option: (base) => ({
//               ...base,
//               cursor: "pointer",
//               fontSize: "0.875rem",
//             }),
//           }}
//         />
//       </div>

//       {/* Child Dropdown */}
//       <div className="w-full sm:w-1/2">
//         <label className="block text-sm font-medium mb-1">Sub Category</label>
//      <Select
//   options={formatOptions(getChildCategories(selectedParent?.value))}
//   value={selectedChild}
//   onChange={handleChildChange}
//   components={{
//     Option: customOption,
//     DropdownIndicator: NoDropdownIndicator,
//     IndicatorSeparator: NoIndicatorSeparator,
//   }}
//   placeholder="Select Sub Category"
//   isClearable
//   isDisabled={!selectedParent}
//   className="text-[0.8rem] sm:text-md cursor-default select-none"
//   styles={{
//     control: (base, state) => ({
//       ...base,
//       cursor: "default",
//       boxShadow: "none",
//       backgroundColor: state.isDisabled ? "#f3f4f6" : "white", // light gray when disabled
//       borderColor: "#d1d5db",
//       "&:hover": { borderColor: "#9ca3af" },
//     }),
//     option: (base) => ({
//       ...base,
//       cursor: "pointer",
//       fontSize: "0.875rem",
//     }),
//   }}
// />
//       </div>
//     </div>
//   );
// };

// export default CategoryScroll;


import { useEffect, useState, useContext } from "react";
import axios from "axios";
import Select from "react-select";
import { AppContext } from "../../../../Context/Global_Context";

const NoDropdownIndicator = () => null;
const NoIndicatorSeparator = () => null;

const CategoryScroll = ({ products, setProducts }) => {
  const { backendUrl, shop } = useContext(AppContext);

  const [parents, setParents] = useState([]);
  const [children, setChildren] = useState([]);
  const [selectedParent, setSelectedParent] = useState(null);
  const [selectedChild, setSelectedChild] = useState(null);
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Fetch categories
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

  const getChildCategories = (parentId) =>
    children.filter((c) => c.parentCategory === parentId);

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
            className="w-10 rounded-sm object-cover hover:w-20"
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

  // Fetch products
  const fetchProductsByCategory = async (id, type = "parent") => {
    try {
      setLoadingProducts(true);
      const url =
        type === "parent"
          ? `${backendUrl}/api/item/parent/${id}`
          : `${backendUrl}/api/item/sub/${id}`;
      const res = await axios.get(url, { withCredentials: true });
      if (res.data.success) setProducts(res.data.data || []);
      else setProducts([]);
    } catch (err) {
      console.error("❌ Fetch Products Error:", err.message);
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  // Initial load
  useEffect(() => {
    if (shop[0]?._id) {
      axios
        .get(`${backendUrl}/api/item/All/${shop[0]?._id}`, {
          withCredentials: true,
        })
        .then((res) => {
          if (res.data.success) setProducts(res.data.data || []);
        })
        .catch((err) =>
          console.error("❌ Fetch All Products Error:", err.message)
        );
    }
  }, [shop]);

  const handleParentChange = (option) => {
    setSelectedParent(option);
    setSelectedChild(null);
    if (option) fetchProductsByCategory(option.value, "parent");
    else {
      axios
        .get(`${backendUrl}/api/item/All/${shop[0]?._id}`, {
          withCredentials: true,
        })
        .then((res) => setProducts(res.data.data || []))
        .catch(() => setProducts([]));
    }
  };

  const handleChildChange = (option) => {
    setSelectedChild(option);
    if (option) fetchProductsByCategory(option.value, "sub");
    else if (selectedParent)
      fetchProductsByCategory(selectedParent.value, "parent");
  };

  // Skeleton loader
  const SkeletonCard = () => (
    <div className="bg-gray-100 animate-pulse rounded-md h-28 flex items-center gap-4 p-4">
      <div className="w-20 h-20 bg-gray-300 rounded-md" />
      <div className="flex-1 space-y-2">
        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        <div className="h-4 bg-gray-300 rounded w-1/4"></div>
      </div>
    </div>
  );

  return (
    <div className="w-full mb-4">
      <div className="flex sm:flex-row flex-col gap-4 w-full mb-2">
        {/* Parent Dropdown */}
        <div className="w-full sm:w-1/2">
          <label className="block text-sm font-medium mb-1">
            Parent Category
          </label>
          <Select
            options={formatOptions(parents)}
            value={selectedParent}
            onChange={handleParentChange}
            components={{
              Option: customOption,
              DropdownIndicator: NoDropdownIndicator,
              IndicatorSeparator: NoIndicatorSeparator,
            }}
            placeholder="Select Parent Category"
            isClearable
            className="text-[0.8rem] sm:text-md cursor-default select-none"
            styles={{
              control: (base) => ({
                ...base,
                cursor: "default",
                boxShadow: "none",
                borderColor: "#d1d5db",
                "&:hover": { borderColor: "#9ca3af" },
              }),
            }}
          />
        </div>

        {/* Child Dropdown */}
        <div className="w-full sm:w-1/2">
          <label className="block text-sm font-medium mb-1">
            Sub Category
          </label>
          <Select
            options={formatOptions(getChildCategories(selectedParent?.value))}
            value={selectedChild}
            onChange={handleChildChange}
            components={{
              Option: customOption,
              DropdownIndicator: NoDropdownIndicator,
              IndicatorSeparator: NoIndicatorSeparator,
            }}
            placeholder="Select Sub Category"
            isClearable
            isDisabled={!selectedParent}
            className="text-[0.8rem] sm:text-md cursor-default select-none"
            styles={{
              control: (base, state) => ({
                ...base,
                cursor: "default",
                boxShadow: "none",
                backgroundColor: state.isDisabled ? "#f3f4f6" : "white",
                borderColor: "#d1d5db",
                "&:hover": { borderColor: "#9ca3af" },
              }),
            }}
          />
        </div>
      </div>

      {/* Loader */}
      {loadingProducts && (
        <div className="flex flex-col gap-3 mt-2">
          {[...Array(3)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryScroll;

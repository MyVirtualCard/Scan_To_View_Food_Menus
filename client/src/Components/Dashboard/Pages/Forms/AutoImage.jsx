import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch } from "react-icons/fi";
// function AutoImage({
//   backendUrl,
//   formik,
//   images,
//   setImages,
//   loading,
//   setLoading,
//   page,
//   setPage,
//   showTooltip,
//   setShowTooltip,
//   tooltipText,
//   setTooltipText,
//   hasMore,
//   setHasMore,
//   loaderRef,
// }) {
//   // auto-hide tooltip
//   useEffect(() => {
//     if (showTooltip && !loading) {
//       const timer = setTimeout(() => setShowTooltip(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [showTooltip, loading]);

//   // Infinite Scroll Observer
//   useEffect(() => {
//     if (!loaderRef.current) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting && !loading && hasMore) {
//           fetchImages(false); // fetch next page
//         }
//       },
//       { threshold: 1 }
//     );

//     observer.observe(loaderRef.current);

//     return () => observer.disconnect();
//   }, [loaderRef.current, loading, hasMore]);

//   const fetchImages = async (reset = false) => {
//     if (
//       !formik.values.itemName?.trim() &&
//       !formik.values.categoryImageName?.trim()
//     ) {
//       toast.error("⚠️ Enter product name or category first!");
//       return;
//     }

//     try {
//       setLoading(true);
//       setTooltipText("Fetching... ✨");
//       setShowTooltip(true);

//       const currentPage = reset ? 1 : page;
//       const res = await axios.post(`${backendUrl}/api/image/fetch-image`, {
//         query: formik.values.itemName || formik.values.categoryImageName,
//         page: currentPage,
//       });

//       if (res.data.imageUrls && res.data.imageUrls.length > 0) {
//         const uniqueUrls = [
//           ...new Set([...(reset ? [] : images), ...res.data.imageUrls]),
//         ];

//         setImages(uniqueUrls);
//         setPage(currentPage + 1);
//         setHasMore(true);

//         if (reset) {
//           formik.setFieldValue("ImageAddress", uniqueUrls[0]);
//           toast.success("Images fetched ✨");
//         } else {
//           toast.success("More images loaded ✨");
//         }
//       } else {
//         setHasMore(false);
//         toast("No more images ❌");
//       }

//       setTooltipText("Search Image");
//     } catch (err) {
//       console.error("Image fetch error:", err);
//       toast.error("❌ Image fetch failed!");
//       setTooltipText("Search Image");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="relative flex flex-col items-center gap-3">
//       {/* Search Button */}
//       <motion.button
//         type="button"
//         onClick={() => fetchImages(true)} // reset images
//         disabled={loading}
//         className={`px-3 py-1.5  text-white shadow-md ${
//           loading
//             ? " cursor-wait  w-10 h-10 flex justify-center align-items-center place-items-center"
//             : "cursor-wait  flex justify-center align-items-center place-items-center "
//         }`}
//       >
//         {!loading ? <FiSearch className="text-2xl text-gray-600 hover:text-gray-800"/> : "✨"}
//       </motion.button>

//       {/* Tooltip */}
//       <AnimatePresence>
//         {showTooltip && (
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{
//               opacity: 1,
//               y: 0,
//               boxShadow: "0 0 10px #22c55e",
//             }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.3 }}
//             className="absolute -top-10 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
//           >
//             {tooltipText}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
function AutoImage({
  backendUrl,
  formik,
  images,
  setImages,
  loading,
  setLoading,
  page,
  setPage,
  showTooltip,
  setShowTooltip,
  tooltipText,
  setTooltipText,
  hasMore,
  setHasMore,
  loaderRef,
}) {
  // auto-hide tooltip
  useEffect(() => {
    if (showTooltip && !loading) {
      const timer = setTimeout(() => setShowTooltip(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showTooltip, loading]);

  // Infinite Scroll Observer
  useEffect(() => {
    if (!loaderRef?.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          fetchImages(false); // next page
        }
      },
      { threshold: 1 }
    );

    observer.observe(loaderRef?.current);

    return () => observer.disconnect();
  }, [loaderRef?.current, loading, hasMore]);

  // const fetchImages = async (reset = false) => {
  //   const query =
  //     formik.values.itemName?.trim() || formik.values.categoryImageName?.trim();

  //   if (!query) {
  //     toast.error("⚠️ Enter product name or category first!");
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     setTooltipText("Fetching... ✨");
  //     setShowTooltip(true);

  //     const currentPage = reset ? 1 : page;

  //     const res = await axios.post(`${backendUrl}/api/image/fetch-image`, {
  //       query,
  //       page: currentPage,
  //     });

  //     if (res.data.imageUrls && res.data.imageUrls.length > 0) {
  //       // if reset, clear all old images
  //       const updated = reset ? res.data.imageUrls : [...images, ...res.data.imageUrls];

  //       // remove duplicates
  //       const uniqueUrls = [...new Set(updated)];

  //       setImages(uniqueUrls);
  //       setPage(currentPage + 1);
  //       setHasMore(true);

  //       if (reset) {
  //         formik.setFieldValue("ImageAddress", uniqueUrls[0]);
  //         toast.success("🔄 New search completed!");
  //       } else {
  //         toast.success("⬇️ More images loaded!");
  //       }
  //     } else {
  //       setHasMore(false);
  //       toast("❌ No more images");
  //     }

  //     setTooltipText("Search Image");
  //   } catch (err) {
  //     console.error("Image fetch error:", err);
  //     toast.error("❌ Image fetch failed!");
  //     setTooltipText("Search Image");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
const fetchImages = async (reset = false) => {
  const query =
    formik.values.itemName?.trim() || formik.values.categoryImageName?.trim() || formik.values.productImageName?.trim();

  if (!query) {
    toast.error("⚠️ Enter product name or category first!");
    return;
  }

  try {
    setLoading(true);
    setTooltipText("Fetching... ✨");
    setShowTooltip(true);

    const currentPage = reset ? 1 : page;

    const res = await axios.post(`${backendUrl}/api/image/fetch-image`, {
      query,
      page: currentPage,
    });

    if (res.data.imageUrls && res.data.imageUrls.length > 0) {
      const updated = reset
        ? res.data.imageUrls
        : [...images, ...res.data.imageUrls];

      // ✅ Only keep first 10 images max
      const limited = updated.slice(0, 10);
      const uniqueUrls = [...new Set(limited)];

      setImages(uniqueUrls);
      setPage(currentPage + 1);

      // ✅ Stop infinite scroll after 10
      setHasMore(uniqueUrls.length < 10);

      if (reset) {
        formik.setFieldValue("ImageAddress", uniqueUrls[0]);
        toast.success("🔄 New search completed!");
      } else {
        toast.success("⬇️ More images loaded!");
      }
    } else {
      setHasMore(false);
      toast("❌ No more images");
    }

    setTooltipText("Search Image");
  } catch (err) {
    console.error("Image fetch error:", err);
    toast.error("❌ Image fetch failed!");
    setTooltipText("Search Image");
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="relative flex flex-col items-center gap-3">
      {/* Search Button */}
      <motion.button
        type="button"
        onClick={() => fetchImages(true)} // reset images on new search
        disabled={loading}
        className={`p-2 rounded-md shadow-md ${
          loading ? "cursor-wait" : "hover:text-gray-800"
        }`}
      >
        {!loading ? (
          <FiSearch className="text-2xl text-gray-600 hover:text-green-600" />
        ) : (
          "✨"
        )}
      </motion.button>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute -top-10 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
          >
            {tooltipText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AutoImage;

function UpdateAutoImage({
  backendUrl,
  Updateformik,
  images,
  setImages,
  loading,
  setLoading,
  page,
  setPage,
  showTooltip,
  setShowTooltip,
  tooltipText,
  setTooltipText,
  hasMore,
  setHasMore,
  loaderRef,
}) {
  // auto-hide tooltip
  useEffect(() => {
    if (showTooltip && !loading) {
      const timer = setTimeout(() => setShowTooltip(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showTooltip, loading]);

  // Infinite Scroll Observer
  useEffect(() => {
    if (!loaderRef?.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading && hasMore) {
          fetchImages(false); // next page
        }
      },
      { threshold: 1 }
    );

    observer.observe(loaderRef?.current);

    return () => observer.disconnect();
  }, [loaderRef?.current, loading, hasMore]);

  // const fetchImages = async (reset = false) => {
  //   const query =
  //     formik.values.itemName?.trim() || formik.values.categoryImageName?.trim();

  //   if (!query) {
  //     toast.error("⚠️ Enter product name or category first!");
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     setTooltipText("Fetching... ✨");
  //     setShowTooltip(true);

  //     const currentPage = reset ? 1 : page;

  //     const res = await axios.post(`${backendUrl}/api/image/fetch-image`, {
  //       query,
  //       page: currentPage,
  //     });

  //     if (res.data.imageUrls && res.data.imageUrls.length > 0) {
  //       // if reset, clear all old images
  //       const updated = reset ? res.data.imageUrls : [...images, ...res.data.imageUrls];

  //       // remove duplicates
  //       const uniqueUrls = [...new Set(updated)];

  //       setImages(uniqueUrls);
  //       setPage(currentPage + 1);
  //       setHasMore(true);

  //       if (reset) {
  //         formik.setFieldValue("ImageAddress", uniqueUrls[0]);
  //         toast.success("🔄 New search completed!");
  //       } else {
  //         toast.success("⬇️ More images loaded!");
  //       }
  //     } else {
  //       setHasMore(false);
  //       toast("❌ No more images");
  //     }

  //     setTooltipText("Search Image");
  //   } catch (err) {
  //     console.error("Image fetch error:", err);
  //     toast.error("❌ Image fetch failed!");
  //     setTooltipText("Search Image");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
const fetchImages = async (reset = false) => {
  const query =
    Updateformik.values.itemName?.trim() || Updateformik.values.categoryImageName?.trim() || Updateformik.values.productImageName?.trim();

  if (!query) {
    toast.error("⚠️ Enter product name or category first!");
    return;
  }

  try {
    setLoading(true);
    setTooltipText("Fetching... ✨");
    setShowTooltip(true);

    const currentPage = reset ? 1 : page;

    const res = await axios.post(`${backendUrl}/api/image/fetch-image`, {
      query,
      page: currentPage,
    });
if (res.data.imageUrls && res.data.imageUrls.length > 0) {
  const updated = reset
    ? res.data.imageUrls
    : [...images, ...res.data.imageUrls];

  // ✅ dedupe first, then limit
  const uniqueUrls = [...new Set(updated)];
  const limited = uniqueUrls.slice(0, 10);

  setImages(limited);
  setPage(currentPage + 1);

  // ✅ true Amazon style infinite scroll OR fixed 10 images
  // setHasMore(res.data.imageUrls.length > 0); // infinite
  setHasMore(limited.length < 10); // fixed 10 images max

  if (reset) {
    Updateformik.setFieldValue("ImageAddress", limited[0]);
    toast.success("🔄 New search completed!");
  } else {
    toast.success("⬇️ More images loaded!");
  }
} else {
  setHasMore(false);
  toast("❌ No more images");
}


    setTooltipText("Search Image");
  } catch (err) {
    console.error("Image fetch error:", err);
    toast.error("❌ Image fetch failed!");
    setTooltipText("Search Image");
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="relative flex flex-col items-center gap-3">
      {/* Search Button */}
      <motion.button
        type="button"
        onClick={() => fetchImages(true)} // reset images on new search
        disabled={loading}
        className={`p-2 rounded-md shadow-md ${
          loading ? "cursor-wait" : "hover:text-gray-800"
        }`}
      >
        {!loading ? (
          <FiSearch className="text-2xl text-gray-600 hover:text-green-600" />
        ) : (
          "✨"
        )}
      </motion.button>

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute -top-10 bg-gray-700 text-white text-xs px-2 py-1 rounded-md shadow-lg whitespace-nowrap"
          >
            {tooltipText}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { AutoImage, UpdateAutoImage };

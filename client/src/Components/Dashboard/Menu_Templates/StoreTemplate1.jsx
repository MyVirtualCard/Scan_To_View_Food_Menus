import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../../../../Context/Global_Context";
import axios from "axios";
import TemplateLoader from "./Loader/TemplateLoader";
const StoreTemplate1 = () => {
  let { backendUrl } = useContext(AppContext);
  const [loading, setLoading] = useState(true); // loader state

  //Store Date States
  let [Categories, setCategories] = useState([]);
  let [Items, setItems] = useState([]);
  let [Shop, setShop] = useState([]);

  //Fetch Store Data
  useEffect(() => {
    if (Shop && Items.length > 0 && Categories.length > 0) return; // ✅ Skip if already fetched

    const fetchShopData = async () => {
      setLoading(true);
      try {
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();
        const pathnameSegments = window.location.pathname
          .split("/")
          .filter(Boolean);

        let apiUrl = "";

        if (hostname === "localhost") {
          if (pathnameSegments.length > 0) {
            apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
          } else {
            console.error("❌ Localhost requires shop path");
            return;
          }
        } else if (hostname === "onlineshop4u.in") {
          if (pathnameSegments.length > 0) {
            apiUrl = `${backendUrl}/api/alldata/${pathnameSegments[0]}`;
          } else {
            console.error("❌ Shop path not provided on main domain");
            return;
          }
        } else if (hostname.endsWith(".onlineshop4u.in")) {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        }
        const res = await axios.get(apiUrl);
        console.log(res.data);
        setItems(res.data.allItems || []);
        setShop(res.data.shop || null);
        setCategories(res.data.categories || []);
      } catch (err) {
        console.error("❌ Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, []);

//   Loader
  if (loading) {
    return <TemplateLoader />;
  };

  return (
    <>
      <h4>New Tempalte</h4>
    </>
  );
};

export default StoreTemplate1;

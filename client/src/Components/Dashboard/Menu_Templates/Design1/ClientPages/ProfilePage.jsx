import React, { useContext, useState, useEffect } from "react";
import { FaUser, FaBox, FaHeart, FaSignOutAlt } from "react-icons/fa";
import StoreFooter from "../Footer/StoreFooter";
import { AppContext } from "../../../../../../Context/Global_Context";
import axios from "axios";
const ProfilePage = () => {
  let { backendUrl, client, setClient } = useContext(AppContext);
  const [Shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [CategoryName, setCategoryName] = useState();

  const [Categories, setCategories] = useState([]);
  let FetchUserData = async () => {
    axios
      .get(`${backendUrl}/api/clientAuth/client/${client?._id}`, {
        withCredentials: true,
      })
      .then((res) => {
        setClient(res.data.client);
       
      })
      .catch((error) => {
        console.log(error);
        setClient(null);
      });
  };
  // ✅ Fetch shop data
  useEffect(() => {
    FetchUserData();
    const fetchShopData = async () => {
      setLoading(true);

      try {
        const hostname = window.location.hostname
          .replace(/^www\./, "")
          .toLowerCase();
        let apiUrl = "";

        if (hostname === "localhost" || hostname === "onlineshop4u.in") {
          const pathSegment = window.location.pathname
            .split("/")
            .filter(Boolean)[0];
          if (!pathSegment) throw new Error("Shop path not provided");
          apiUrl = `${backendUrl}/api/alldata/${pathSegment}`;
        } else {
          apiUrl = `${backendUrl}/api/alldata/customShop/${hostname}`;
        }

        const res = await axios.get(apiUrl);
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

  const [formData, setFormData] = useState({
    name: client?.name || '',
    phone: client?.phone || '',
    email: client?.email || '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, photo: URL.createObjectURL(file) });
    }
  };

  const handleSave = () => {
    alert("Changes saved ✅");
    console.log(formData);
  };

  return (
    <>
      <div className="flex bg-gray-50 min-h-auto py-[10vh] h-[100%] max-w-[1300px] mx-auto relative">
        {/* Sidebar */}
        <div className="w-72 bg-white  p-6">
          <div className="flex flex-col items-center text-center">
            <img
              src={'https://img.freepik.com/premium-photo/color-user-icon-white-background_961147-8.jpg?uid=R128523969&ga=GA1.1.797873182.1752061799&semt=ais_incoming&w=740&q=80'}
              alt="Profile"
              className="w-24 h-24 rounded-full border"
            />
            <h2 className="mt-4 font-semibold text-lg">{formData.name}</h2>
            <p className="text-gray-500 text-sm">{formData.email}</p>
          </div>

          <div className="mt-6 space-y-3">
            <button className="flex items-center w-full p-3 rounded-lg bg-blue-100 text-blue-600">
              <FaUser className="mr-3" /> My Profile
            </button>
            <button className="flex items-center w-full p-3 rounded-lg hover:bg-gray-100">
              <FaBox className="mr-3" /> My Orders
            </button>
            <button className="flex items-center w-full p-3 rounded-lg hover:bg-gray-100">
              <FaHeart className="mr-3" /> Wishlists
            </button>
            <button className="flex items-center w-full p-3 rounded-lg hover:bg-gray-100 text-red-600">
              <FaSignOutAlt className="mr-3" /> Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-white p-6 ml-6">
          <h2 className="text-xl font-semibold mb-6">Edit Profile</h2>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                readOnly
                className="w-full border  border-gray-400 outline-none focus:border-[#80AB5E] rounded p-2 mt-1 bg-gray-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-400 outline-none focus:border-[#80AB5E]  rounded p-2 mt-1"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center space-x-4">
         
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <div className="footer max-w-[1300px] mx-auto">
        <StoreFooter Shop={Shop} />
      </div>
    </>
  );
};

export default ProfilePage;

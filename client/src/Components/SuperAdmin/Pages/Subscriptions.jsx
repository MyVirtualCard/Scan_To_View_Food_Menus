import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import defaultAvatar from "../../../assets/default-avatar.png";
import ManualUsersForm from "./Forms/ManualUsersForm";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { IoMdAdd } from "react-icons/io";
import CouponForm from "./Forms/CouponForm";

export default function Subscriptions() {
  let navigate = useNavigate();
  let { backendUrl } = useContext(AppContext);

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all"); // 👈 NEW
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [open, setOpen] = useState(false);

  const fetchUsers = async () => {
    let toastId = toast.loading("Fetching...");
    try {
      const res = await axios.get(`${backendUrl}/api/subscription/alluser`);
      toast.dismiss(toastId);
      setUsers(res.data.users || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      toast.dismiss(toastId);
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  // 🔎 Filtering logic
  const filteredUsers = users
    .filter(
      (u) =>
        u.username.toLowerCase().includes(search.toLowerCase()) ||
        u.planName?.toLowerCase().includes(search.toLowerCase()) ||
        u.paymentMethod?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((u) => {
      if (roleFilter === "all") return true;
      if (roleFilter === "Monthly") return u.duration === "1M";
      if (roleFilter === "Yearly") return u.duration === "1Y";
      return true;
    });

  // handleEdit
  const handleEdit = (user) => {
    localStorage.setItem("impersonateUser", JSON.stringify(user));
    navigate(`/super-admin/manage/${user?.username}`);
  };

      useEffect(() => {
        fetchUsers()
      }, [page]);
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-xl font-semibold">All Subscriptions</h1>
        </div>
        <div>
          {/* <button
            onClick={() => setOpen(true)}
            className="bg-violet-600 text-white px-4 py-2 rounded-sm shadow hover:bg-violet-700 flex justify-center place-items-center gap-1"
          >
            <IoMdAdd className="text-white text-2xl" /> Add New User
          </button> */}

          <ManualUsersForm
            isOpen={open}
            onClose={() => setOpen(false)}
            fetchUsers={fetchUsers}
          />
        </div>
      </div>

      {/* 🔍 Search */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="🔍 Search users..."
          className="w-full px-4 py-2 rounded-lg bg-gray-100 focus:outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ✅ Role Filter Buttons */}
      <div className="flex gap-3 mb-4">
        <button
          onClick={() => setRoleFilter("all")}
          className={`px-4 py-2 rounded-md text-sm font-medium ${
            roleFilter === "all"
              ? "bg-gray-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setRoleFilter("Monthly")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            roleFilter === "Monthly"
              ? "bg-gray-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Monthly User
        </button>
        <button
          onClick={() => setRoleFilter("Yearly")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            roleFilter === "Yearly"
              ? "bg-gray-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Yearly User
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-violet-500 text-sm font-medium text-white">
            <tr>
              <th className="py-3 px-4 text-start">S.No</th>

              <th className="py-3 px-4 text-start">UserName</th>
              <th className="py-3 px-4 text-center">PlanName</th>
              <th className="py-3 px-4 text-center">Amount</th>
              <th className="py-3 px-4 text-center">Payment Mode</th>
              <th className="py-3 px-4 text-center">Activation Date</th>
              <th className="py-3 px-4 text-center">Expiring Date</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="py-6 text-center text-gray-400 italic"
                >
                  No users found
                </td>
              </tr>
            )}

            {filteredUsers.map((user, idx) => (
              <tr
                key={idx}
                className="hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <td className="py-3 px-4 text-gray-400">{idx + 1}</td>

                <td className="py-3 px-4 text-gray-600 font-semibold text-md">{user.username}</td>
                <td className="py-3 px-4 text-center">
                  {user.planName == "Welcome Plan" && (
                    <span className="bg-gray-500 py-1 px-2 text-white min-w-4 rounded-sm">
                      {user.planName}-{user?.duration}
                    </span>
                  )}
                  {user.planName == "Business Plan" && (
                    <span className="bg-green-700 text-white py-1 px-2 rounded-sm">
                      {user.planName}-{user?.duration}
                    </span>
                  )}
                  {user.planName == "Premium Plan" && (
                    <span className="bg-violet-500 text-white py-1 px-2 rounded-sm">
                      {user.planName}-{user?.duration}
                    </span>
                  )}
                  {user.planName == "Starter Plan" && (
                    <span className="bg-blue-500 text-white py-1 px-2 rounded-sm">
                      {user.planName}-{user?.duration}
                    </span>
                  )}
                     {user.planName == "Free Plan" && (
                    <span className="bg-teal-500 text-white py-1 px-2 rounded-sm">
                      {user.planName}-({user?.duration})
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 text-center">₹ {user?.amount}</td>
                <td className="py-3 px-4 text-center">

                    {user?.paymentMethod === 'offline' &&   <span className="inline-block px-4 py-1 text-xs font-semibold rounded-full bg-blue-800 text-white ml-2">

                    {user?.paymentMethod}
                  </span>}
                    {user?.paymentMethod === 'online' &&   <span className="inline-block px-4 py-1 text-xs font-semibold rounded-full bg-green-800 text-white ml-2">

                    {user?.paymentMethod}
                  </span>}
                  {user?.paymentMethod === 'free' &&   <span className="inline-block px-4 py-1 text-xs font-semibold rounded-full bg-teal-500 text-white ml-2">

                    {user?.paymentMethod}
                  </span>}
                </td>
                <td className="py-3 px-4 text-center">
                  {user?.status === "active" ? (
                    <div className="">
                      <div className="text-xs text-gray-500">
                        {new Date(user.startDate).toLocaleDateString()}{" "}
                      </div>
                    </div>
                  ) : (
                    <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-red-400 text-white">
                      No Subscription
                    </span>
                  )}
                </td>
                <td className="p-3 flex justify-center gap-3">
                  {user?.status === "active" ? (
                    <div className="">
                      {user?.paymentMethod === 'free' ? 'UNLIMITED':  <div className="text-xs text-gray-500">
                        {new Date(user.endDate).toLocaleDateString()}{" "}
                      </div>}
                    
                    </div>
                  ) : (
                    <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-red-400 text-white">
                      No Subscription
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end mt-6 space-x-2">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-3 py-1 text-sm rounded bg-gray-100 disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-3 py-1 text-sm font-semibold bg-purple-600 text-white rounded">
          {page}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-3 py-1 text-sm rounded bg-gray-100 disabled:opacity-50"
        >
          Next
        </button>
      </div>



   
    </div>
  );
}

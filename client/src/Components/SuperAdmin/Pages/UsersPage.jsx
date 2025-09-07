import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import defaultAvatar from "../../../assets/default-avatar.png";
import ManualUsersForm from "./Forms/ManualUsersForm";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { IoMdAdd } from "react-icons/io";
import { MdOutlineLogin } from "react-icons/md";
export default function UsersPage() {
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
      const res = await axios.get(`${backendUrl}/api/auth/alluser`);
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
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.firstname?.toLowerCase().includes(search.toLowerCase()) ||
        u.subscription?.planName?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((u) => {
      if (roleFilter === "all") return true;
      if (roleFilter === "clients") return u.role === "user";
      if (roleFilter === "super-admin") return u.role === "super-admin";
      return true;
    });

  // handleEdit
  const handleEdit = (user) => {
    localStorage.setItem("impersonateUser", JSON.stringify(user));
    navigate(`/super-admin/manage/${user?.username}`);
  };
  const handleImpersonate = async (userId) => {
    try {
      const res = await axios.post(
        `${backendUrl}/api/auth/super-admin/login-as/${userId}`,
        {}, // empty body
        { withCredentials: true } // <-- must be in config, not body
      );

      if (res.data.success) {
        // backend sends `token`, but your code expects `AccessToken`
        localStorage.setItem("token", res.data.token);
        window.location.href = "/client/My-Shop";
      }
    } catch (error) {
      console.error("Impersonation failed:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-xl font-semibold">All Users</h1>
          <p className="text-gray-500 text-sm">
            Manage all registered users in the system
          </p>
        </div>
        <div>
          <button
            onClick={() => setOpen(true)}
            className="bg-violet-600 text-white px-4 py-2 rounded-sm shadow hover:bg-violet-700 flex justify-center place-items-center gap-1"
          >
            <IoMdAdd className="text-white text-2xl" /> Add New User
          </button>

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
          onClick={() => setRoleFilter("clients")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            roleFilter === "clients"
              ? "bg-gray-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Clients
        </button>
        <button
          onClick={() => setRoleFilter("super-admin")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            roleFilter === "super-admin"
              ? "bg-gray-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Super Admin
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        {/* <table className="table-auto w-full text-center align-middle">
          <thead className="bg-violet-500 text-sm font-medium text-white">
            <tr>
              <th className="py-3 px-4 text-start">S.No</th>
              <th className="py-3 px-4">FullName</th>
              <th className="py-3 px-4 text-start">UserName</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Verified</th>
              <th className="py-3 px-4">Subscription</th>

              <th className="py-3 px-4 text-center">Actions</th>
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
                className="hover:bg-gray-100 transition-colors cursor-pointer bg-amber-600 mb-1 border-b border-amber-50 align-middle"
              >
                <td className="py-3 px-4 text-gray-400 italic h-full">{idx + 1}</td>
                <td className="py-6 px-4 flex items-center space-x-3 justify-start">
                  <img
                    src={user.image || defaultAvatar}
                    alt="avatar"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span>{user.firstname || "—"}</span>
                </td>
                <td className="py-3 px-4 text-gray-400">{user.username}</td>
                <td className="py-3 px-4">{user.email}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-4 py-2 rounded-full text-xs font-medium ${
                      user.isVerified
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.isVerified ? "Success" : "Failed"}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {user?.role === "user" && (
                    <>
                      {user.subscription?.status === "active" ? (
                        <div className="">
                          <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">
                            Active
                          </span>
                          <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-blue-600 ml-2">
                            {user.subscription?.paymentMethod}
                          </span>
                          <div className="mt-1 text-sm font-medium text-gray-700">
                            {user.subscription?.planName}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(
                              user.subscription.startDate
                            ).toLocaleDateString()}{" "}
                            →{" "}
                            {user.subscription?.planName === "Free Plan"
                              ? "UNLIMITED"
                              : new Date(
                                  user.subscription.endDate
                                ).toLocaleDateString()}
                          </div>
                        </div>
                      ) : (
                        <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-red-400 text-white">
                          No Subscription
                        </span>
                      )}
                    </>
                  )}
                  {user?.role == "super-admin" && (
                    <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-green-700 text-white">
                      Super Admin
                    </span>
                  )}
                </td>
                <td className="p-3 flex flex-col justify-start place-content-start place-items-center gap-6 h-full">
                  <div className="flex">
                    {user?.role === "user" && (
                      <>
                        <button
                          onClick={() => handleImpersonate(user._id)}
                          className="text-blue-700 flex justify-center place-items-center gap-1 hover:underline"
                        >
                          <MdOutlineLogin />
                          Login
                        </button>
                      </>
                    )}

                    {user?.role === "super-admin" && (
                      <>
                        <button
                          disabled
                          onClick={() => handleImpersonate(user._id)}
                          className="text-blue-700 flex justify-center place-items-center gap-1 hover:opacity-0 cursor-not-allowed pointer-none opacity-50"
                        >
                          <MdOutlineLogin />
                          Login
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex justify-between gap-5">
                    {user?.role === "super-admin" && (
                      <button
                        disabled
                        onClick={() => handleEdit(user)}
                        className="text-gray-600 hover:text-gray-800 hover:opacity-0 cursor-not-allowed pointer-none opacity-50 "
                      >
                        <FaEdit size={18} />
                      </button>
                    )}
                    {user?.role === "user" && (
                      <button
                        onClick={() => handleEdit(user)}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        <FaEdit size={18} />
                      </button>
                    )}
                    <button className="text-red-500 hover:text-red-600">
                      <FaTrash size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table> */}
        <div className="w-full overflow-x-auto rounded-lg shadow">
  <table className="min-w-full table-auto border-collapse text-sm">
    {/* Table Head */}
    <thead className="bg-violet-600 text-white">
      <tr className="text-left">
        <th className="py-3 px-4">#</th>
        <th className="py-3 px-4">Full Name</th>
        <th className="py-3 px-4">Username</th>
        <th className="py-3 px-4">Email</th>
        <th className="py-3 px-4">Verified</th>
        <th className="py-3 px-4">Subscription</th>
        <th className="py-3 px-4 text-center">Actions</th>
      </tr>
    </thead>

    {/* Table Body */}
    <tbody className="divide-y divide-gray-200">
      {filteredUsers.length === 0 ? (
        <tr>
          <td
            colSpan={7}
            className="py-6 text-center text-gray-400 italic"
          >
            No users found
          </td>
        </tr>
      ) : (
        filteredUsers.map((user, idx) => (
          <tr
            key={idx}
            className="bg-white hover:bg-gray-50 transition-colors align-middle"
          >
            {/* Serial Number */}
            <td className="py-3 px-4 text-gray-500">{idx + 1}</td>

            {/* Full Name */}
            <td className="py-3 px-4 flex items-center space-x-3">
              <img
                src={user.image || defaultAvatar}
                alt="avatar"
                className="w-10 h-10 rounded-full object-cover border border-gray-400"
              />
              <span className="font-medium text-gray-800">
                {user.firstname || "—"}
              </span>
            </td>

            {/* Username */}
            <td className="py-3 px-4 text-gray-600">{user.username}</td>

            {/* Email */}
            <td className="py-3 px-4">{user.email}</td>

            {/* Verified Status */}
            <td className="py-3 px-4">
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  user.isVerified
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {user.isVerified ? "Verified" : "Unverified"}
              </span>
            </td>

            {/* Subscription */}
            <td className="py-3 px-4">
              {user?.role === "user" ? (
                user.subscription?.status === "active" ? (
                  <div>
                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-600">
                      Active
                    </span>
                    <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-600 ml-2">
                      {user.subscription?.paymentMethod}
                    </span>
                    <div className="mt-1 text-sm font-medium text-gray-700">
                      {user.subscription?.planName}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(user.subscription.startDate).toLocaleDateString()} →{" "}
                      {user.subscription?.planName === "Free Plan"
                        ? "UNLIMITED"
                        : new Date(user.subscription.endDate).toLocaleDateString()}
                    </div>
                  </div>
                ) : (
                  <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-red-400 text-white">
                    No Subscription
                  </span>
                )
              ) : (
                <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-green-700 text-white">
                  Super Admin
                </span>
              )}
            </td>

            {/* Actions */}
            <td className="py-3 px-4 text-center">
              <div className="flex items-center justify-center gap-4">
                {/* Impersonate/Login */}
                {user?.role === "user" ? (
                  <button
                    onClick={() => handleImpersonate(user._id)}
                    className="flex items-center gap-1 text-blue-600 hover:underline"
                  >
                    <MdOutlineLogin />
                    Login
                  </button>
                ) : (
                  <button
                    disabled
                    className="flex items-center gap-1 text-blue-600 opacity-50 cursor-not-allowed"
                  >
                    <MdOutlineLogin />
                    Login
                  </button>
                )}

                {/* Edit */}
                {user?.role === "user" ? (
                  <button
                    onClick={() => handleEdit(user)}
                    className="text-gray-600 hover:text-gray-800"
                  >
                    <FaEdit size={18} />
                  </button>
                ) : (
                  <button
                    disabled
                    className="text-gray-400 opacity-50 cursor-not-allowed"
                  >
                    <FaEdit size={18} />
                  </button>
                )}

                {/* Delete */}
                <button className="text-red-500 hover:text-red-600">
                  <FaTrash size={18} />
                </button>
              </div>
            </td>
          </tr>
        ))
      )}
    </tbody>
  </table>
</div>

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

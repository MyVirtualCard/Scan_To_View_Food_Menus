// import { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import { AppContext } from "../../../../Context/Global_Context";
// import defaultAvatar from "../../../assets/default-avatar.png";
// import ManualUsersForm from "./Forms/ManualUsersForm";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import { IoMdAdd } from "react-icons/io";
// export default function UsersPage() {
//   let navigate = useNavigate();
//   let { backendUrl } = useContext(AppContext);
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [open, setOpen] = useState(false);
//   const fetchUsers = async () => {
//     let toastId = toast.loading("Fetching...");
//     try {
//       const res = await axios.get(`${backendUrl}/api/auth/alluser`);
//       toast.dismiss(toastId);
//       setUsers(res.data.users || []);
//       setTotalPages(res.data.totalPages || 1);
//     } catch (err) {
//       toast.dismiss(toastId);
//       console.error("Error fetching users:", err);
//     }
//   };
//   useEffect(() => {
//     fetchUsers();
//   }, [page]);

//   const filteredUsers = users.filter(
//     (u) =>
//       u.email.toLowerCase().includes(search.toLowerCase()) ||
//       u.firstname?.toLowerCase().includes(search.toLowerCase()) ||
//       u.subscription?.planName?.toLowerCase().includes(search.toLowerCase())
//   );

//   // handleEdit
//   const handleEdit = (user) => {
//     localStorage.setItem("impersonateUser", JSON.stringify(user));
//     navigate(`/super-admin/manage/${user?.username}`);
//   };
//   return (
//     <div className="p-6">
//       <div className="flex justify-between items-center mb-4">
//         <div>
//           <h1 className="text-xl font-semibold">All Users</h1>
//           <p className="text-gray-500 text-sm">
//             Manage all registered users in the system
//           </p>
//         </div>
//         <div>
//           <button
//             onClick={() => setOpen(true)}
//             className="bg-violet-600 text-white px-4 py-2 rounded-sm shadow hover:bg-violet-700 flex justify-center place-items-center gap-1"
//           >
//             <IoMdAdd className="text-white text-2xl" /> Add New User
//           </button>

//           <ManualUsersForm
//             isOpen={open}
//             onClose={() => setOpen(false)}
//             fetchUsers={fetchUsers}
//           />
//         </div>
//       </div>

//       {/* Search */}
//       <div className="mb-4">
//         <input
//           type="text"
//           placeholder="🔍 Search users..."
//           className="w-full px-4 py-2 rounded-lg bg-gray-100 focus:outline-none"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {/* Table */}
//       <div className="bg-white shadow-sm rounded-lg overflow-hidden">
//         <table className="w-full text-left">
//           <thead className="bg-violet-500 text-sm font-medium text-white">
//             <tr>
//               <th className="py-3 px-4 text-start">S.No</th>
//               <th className="py-3 px-4">FullName</th>
//               <th className="py-3 px-4 text-start">UserName</th>

//               <th className="py-3 px-4">Email</th>
//               <th className="py-3 px-4">Verified</th>
//               <th className="py-3 px-4">Subscription</th>
//               <th className="py-3 px-4">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="text-sm text-gray-700">
//             {filteredUsers.length === 0 && (
//               <tr>
//                 <td
//                   colSpan={5}
//                   className="py-6 text-center text-gray-400 italic"
//                 >
//                   No users found
//                 </td>
//               </tr>
//             )}
//             {filteredUsers.map((user, idx) => (
//               <tr
//                 key={idx}
//                 className="hover:bg-gray-100 transition-colors cursor-pointer "
//               >
//                 <td className="py-3 px-4 text-gray-400 italic">{idx + 1}</td>
//                 {/* Avatar + Name */}
//                 <td className="py-6 px-4 flex items-center place-items-center justify-start space-x-3 min-h-full">
//                   <img
//                     src={user.image || defaultAvatar}
//                     alt="avatar"
//                     className="w-10 h-10 rounded-full object-cover"
//                   />
//                   <span>{user.firstname || "—"}</span>
//                 </td>
//                 <td className="py-3 px-4 text-gray-400 items-center">
//                   {user.username}
//                 </td>

//                 {/* Email */}
//                 <td className="py-3 px-4">{user.email}</td>

//                 {/* Status */}
//                 <td className="py-3 px-4">
//                   <span
//                     className={`px-4 py-2 rounded-full text-xs font-medium ${
//                       user.isVerified
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {user.isVerified ? "Success" : "Failed"}
//                   </span>
//                 </td>

//                 {/* Subscription */}
//                 <td className="py-3 px-4">
//                   {user.subscription?.status === "active" ? (
//                     (() => {
//                       const now = new Date();
//                       const endDate = new Date(user.subscription.endDate);
//                       const isExpired = endDate < now;

//                       return (
//                         <div>
//                           <span
//                             className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
//                               isExpired
//                                 ? "bg-orange-100 text-orange-600"
//                                 : "bg-green-100 text-green-600"
//                             }`}
//                           >
//                             {isExpired ? "Expired" : "Active"}
//                           </span>
//                           <div className="mt-1 text-sm font-medium text-gray-700">
//                             {user.subscription?.planName} -{" "}
//                             {user.subscription?.duration?.split("")[0]}
//                             {user.subscription?.duration?.split("")[1] === "M"
//                               ? "Month"
//                               : "Year"}
//                           </div>
//                           <div className="text-xs text-gray-500">
//                             {new Date(
//                               user.subscription.startDate
//                             ).toLocaleDateString()}{" "}
//                             →{" "}
//                             {new Date(
//                               user.subscription.endDate
//                             ).toLocaleDateString()}
//                           </div>
//                         </div>
//                       );
//                     })()
//                   ) : (
//                     <span className="inline-block px-4 py-2 text-xs font-semibold rounded-md bg-red-400 text-white">
//                       No Subscription
//                     </span>
//                   )}
//                 </td>

//                 {/* Action */}
//                 <td className="p-3 flex justify-end gap-3">
//                   {/* Edit/Manage */}
//                   {user?.role === "user" && (
//                     <button
//                       onClick={() => handleEdit(user)}
//                       className="text-gray-600 hover:text-gray-800"
//                     >
//                       <FaEdit size={18} />
//                     </button>
//                   )}

//                   {/* Delete */}
//                   <button
//                     // onClick={() => handleDelete(user._id)}
//                     className="text-red-500 hover:text-red-600"
//                   >
//                     <FaTrash size={18} />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex justify-end mt-6 space-x-2">
//         <button
//           onClick={() => setPage((p) => Math.max(p - 1, 1))}
//           disabled={page === 1}
//           className="px-3 py-1 text-sm rounded bg-gray-100 disabled:opacity-50"
//         >
//           Previous
//         </button>

//         <span className="px-3 py-1 text-sm font-semibold bg-purple-600 text-white rounded">
//           {page}
//         </span>

//         <button
//           onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
//           disabled={page === totalPages}
//           className="px-3 py-1 text-sm rounded bg-gray-100 disabled:opacity-50"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import defaultAvatar from "../../../assets/default-avatar.png";
import ManualUsersForm from "./Forms/ManualUsersForm";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { IoMdAdd } from "react-icons/io";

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
        <table className="w-full text-left">
          <thead className="bg-violet-500 text-sm font-medium text-white">
            <tr>
              <th className="py-3 px-4 text-start">S.No</th>
              <th className="py-3 px-4">FullName</th>
              <th className="py-3 px-4 text-start">UserName</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Verified</th>
              <th className="py-3 px-4">Subscription</th>
              <th className="py-3 px-4">Actions</th>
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
                <td className="py-3 px-4 text-gray-400 italic">{idx + 1}</td>
                <td className="py-6 px-4 flex items-center space-x-3">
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
                            {user.subscription?.planName === 'Free Plan' ? "UNLIMITED" :      new Date(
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
                <td className="p-3 flex justify-end gap-3">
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

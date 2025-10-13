// import React, { useContext, useEffect, useState, useMemo } from "react";
// import axios from "axios";
// import { AppContext } from "../../../../Context/Global_Context";
// import { motion } from "framer-motion";
// import { FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";

// const Users = () => {
//   const { backendUrl } = useContext(AppContext);
//   const [allUsers, setAllUsers] = useState([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const usersPerPage = 8;

//   // Fetch users
//   const getAllUsers = async () => {
//     try {
//       const res = await axios.get(`${backendUrl}/api/clientAuth/allusers`, {
//         withCredentials: true,
//       });
//       setAllUsers(res.data.success ? res.data.clients : []);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     getAllUsers();
//   }, []);

//   // Filter users by search
//   const filteredUsers = useMemo(() => {
//     const q = searchQuery.toLowerCase();
//     return allUsers.filter(
//       (user) =>
//         user.fullName.toLowerCase().includes(q) ||
//         user.email.toLowerCase().includes(q) ||
//         user.phone.toLowerCase().includes(q)
//     );
//   }, [allUsers, searchQuery]);

//   // Pagination logic
//   const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
//   const paginatedUsers = filteredUsers.slice(
//     (currentPage - 1) * usersPerPage,
//     currentPage * usersPerPage
//   );

//   const handlePageChange = (page) => {
//     if (page < 1 || page > totalPages) return;
//     setCurrentPage(page);
//   };

//   return (
//     <div className="p-4 sm:p-6 max-w-7xl mx-auto">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
//         <h2 className="text-2xl font-bold text-gray-800">User Management</h2>
//         <div className="relative w-full sm:w-1/2">
//           <FiSearch className="absolute left-3 top-3 text-gray-400 text-lg" />
//           <input
//             type="text"
//             placeholder="Search users..."
//             className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
//             value={searchQuery}
//             onChange={(e) => {
//               setSearchQuery(e.target.value);
//               setCurrentPage(1);
//             }}
//           />
//         </div>
//       </div>

//       {/* Table Container */}
//       <div className="overflow-hidden rounded-lg border border-gray-200 shadow-md bg-white">
//         <div className="overflow-x-auto">
//           <table className="min-w-full text-sm text-left">
//          <thead className="bg-gray-100 text-gray-700 uppercase text-xs sticky top-0">
//   <tr>
//     <th className="px-4 py-3 font-semibold w-16">S.No</th>
//     <th className="px-4 py-3 font-semibold w-48">Full Name</th>
//     <th className="px-4 py-3 font-semibold w-[250px]">Email</th> {/* Increased width */}
//     <th className="px-4 py-3 font-semibold w-40">Phone</th>
//     <th className="px-4 py-3 font-semibold w-32">Created</th>
//     <th className="px-4 py-3 font-semibold text-center w-[120px]">Actions</th> {/* Wider */}
//   </tr>
// </thead>
//             <tbody>
//               {paginatedUsers.length > 0 ? (
//                 paginatedUsers.map((user, idx) => (
//                   <motion.tr
//                     key={user._id}
//                     className="border-t border-gray-300 hover:bg-gray-50 transition-colors duration-150"
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ delay: idx * 0.05 }}
//                   >
//                     <td className="px-4 py-3 text-gray-700">
//                       {(currentPage - 1) * usersPerPage + idx + 1}
//                     </td>
//                     <td className="px-4 py-3 font-medium text-gray-900 ">
//                       {user.fullName}
//                     </td>
//                     <td className="px-4 py-3 text-gray-700">{user.email}</td>
//                     <td className="px-4 py-3 text-gray-700">{user.phone}</td>
//                     <td className="px-4 py-3 text-gray-600">
//                       {new Date(user.createdAt).toLocaleDateString()}
//                     </td>
//                     <td className="px-4 py-3 text-center">
//                       <div className="flex justify-center gap-3">
//                         <button className="p-1.5 rounded-full hover:bg-red-100 text-red-500 transition">
//                           <FiTrash2 size={16} />
//                         </button>
//                         <button className="p-1.5 rounded-full hover:bg-blue-100 text-blue-500 transition">
//                           <FiEdit2 size={16} />
//                         </button>
//                       </div>
//                     </td>
//                   </motion.tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan={6}
//                     className="text-center py-6 text-gray-500 text-sm"
//                   >
//                     No users found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Pagination */}
//       {totalPages > 1 && (
//         <div className="flex justify-center mt-6 gap-1 flex-wrap">
//           <button
//             onClick={() => handlePageChange(currentPage - 1)}
//             disabled={currentPage === 1}
//             className="px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 disabled:opacity-40"
//           >
//             Prev
//           </button>
//           {Array.from({ length: totalPages }, (_, i) => (
//             <button
//               key={i}
//               onClick={() => handlePageChange(i + 1)}
//               className={`px-3 py-2 rounded-md transition font-medium ${
//                 currentPage === i + 1
//                   ? "bg-indigo-500 text-white"
//                   : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//               }`}
//             >
//               {i + 1}
//             </button>
//           ))}
//           <button
//             onClick={() => handlePageChange(currentPage + 1)}
//             disabled={currentPage === totalPages}
//             className="px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 disabled:opacity-40"
//           >
//             Next
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Users;

import React, { useContext, useEffect, useState, useMemo } from "react";
import axios from "axios";
import { AppContext } from "../../../../Context/Global_Context";
import { motion } from "framer-motion";
import { FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";

const Users = () => {
  const { backendUrl,shop } = useContext(AppContext);
  const [allUsers, setAllUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 8;

  // ✅ Fetch users from backend
  const getAllUsers = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/clientAuth/${shop[0]?.shopUsername}/clients`, {
        withCredentials: true,
      });
      if (res.data.success) setAllUsers(res.data.clients);
      else setAllUsers([]);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  // ✅ Filter users by search term
  const filteredUsers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return allUsers.filter(
      (user) =>
        user.fullName.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.phone.toLowerCase().includes(q)
    );
  }, [allUsers, searchQuery]);

  // ✅ Pagination
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* 🔹 Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
        <h2 className="text-2xl font-bold text-gray-800">User Management</h2>

        {/* Search Bar */}
        <div className="relative w-full sm:w-1/2">
          <FiSearch className="absolute left-3 top-3 text-gray-400 text-lg" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
          />
        </div>
      </div>

      {/* 🔹 Table Wrapper */}
      <div className="overflow-hidden rounded-lg border border-gray-200 shadow-md bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
              <tr>
                <th className="px-4 py-3 font-semibold w-16">S.No</th>
                <th className="px-4 py-3 font-semibold w-48">Full Name</th>
                <th className="px-4 py-3 font-semibold w-[250px]">Email</th>
                <th className="px-4 py-3 font-semibold w-40">Phone</th>
                <th className="px-4 py-3 font-semibold w-32">Created</th>
                <th className="px-4 py-3 font-semibold text-center w-[120px]">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user, idx) => (
                  <motion.tr
                    key={user._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-t border-gray-300 hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="px-4 py-3 text-gray-700">
                      {(currentPage - 1) * usersPerPage + idx + 1}
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      {user.fullName}
                    </td>
                    <td className="px-4 py-3 text-gray-700">{user.email}</td>
                    <td className="px-4 py-3 text-gray-700">{user.phone}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          className="p-1.5 rounded-full hover:bg-red-100 text-red-500 transition"
                          aria-label="Delete user"
                        >
                          <FiTrash2 size={16} />
                        </button>
                        <button
                          className="p-1.5 rounded-full hover:bg-blue-100 text-blue-500 transition"
                          aria-label="Edit user"
                        >
                          <FiEdit2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="text-center py-6 text-gray-500 text-sm"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🔹 Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-1 flex-wrap">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 disabled:opacity-40"
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i + 1)}
              className={`px-3 py-2 rounded-md transition font-medium ${
                currentPage === i + 1
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Users;

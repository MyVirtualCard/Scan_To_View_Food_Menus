// Coupons.js
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AppContext } from "../../../../Context/Global_Context";
import CouponForm from "./Forms/CouponForm";

const Coupons = () => {
  let { backendUrl } = useContext(AppContext);

  const [coupons, setCoupons] = useState([]);
  const [filteredCoupons, setFilteredCoupons] = useState([]);
  const [filter, setFilter] = useState("all");

  const [openCoupon, setOpenCoupon] = useState(false);
  const [editCoupon, setEditCoupon] = useState(null);

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    couponId: null,
  });

  const fetchCoupons = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/coupons`);
      setCoupons(res.data.coupons || []);
    } catch (err) {
      console.error("Error fetching coupons:", err);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  // ✅ Filtering coupons
  useEffect(() => {
    if (filter === "all") {
      setFilteredCoupons(coupons);
    } else if (filter === "public") {
      setFilteredCoupons(coupons.filter((c) => c.isPublic));
    } else if (filter === "specific") {
      setFilteredCoupons(coupons.filter((c) => !c.isPublic));
    }
  }, [coupons, filter]);

  // ✅ Delete coupon
  const handleDeleteCoupon = async () => {
    try {
      await axios.delete(`${backendUrl}/api/coupons/${deleteModal.couponId}`);
      toast.success("Coupon deleted");
      setDeleteModal({ open: false, couponId: null });
      fetchCoupons();
    } catch (err) {
      toast.error("Error deleting coupon");
    }
  };

  return (
    <>
      {/* Coupons Section */}
      <div className={`mt-10 p-4 ${openCoupon ? "opacity-50 blur-sm" : ""}`}>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">All Coupons</h2>
          <button
            onClick={() => {
              setEditCoupon(null);
              setOpenCoupon(true);
            }}
            className="bg-violet-600 text-white px-4 py-2 rounded-sm shadow hover:bg-violet-700"
          >
            + Add Coupon
          </button>
        </div>

        {/* ✅ Filter Tabs */}
        <div className="flex gap-3 mb-4">
          {["all", "public", "specific"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                filter === tab
                  ? "bg-violet-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {tab === "all"
                ? "All Coupons"
                : tab === "public"
                ? "Public Coupons"
                : "Specific User Coupons"}
            </button>
          ))}
        </div>

        <div className="bg-white shadow-sm rounded-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-700 text-sm font-medium text-white">
              <tr>
                <th className="py-3 px-4 text-center">Code</th>
                <th className="py-3 px-4 text-center">Discount</th>
                <th className="py-3 px-4 text-center">Expiry</th>
                <th className="py-3 px-4 text-center">Usage Limit</th>
                <th className="py-3 px-4 text-center">Type</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {filteredCoupons?.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-6 text-center text-gray-400 italic"
                  >
                    No coupons found
                  </td>
                </tr>
              )}
              {filteredCoupons?.map((coupon) => (
                <tr
                  key={coupon._id}
                  className="hover:bg-gray-100 transition-colors"
                >
                  <td className="py-3 px-4 font-semibold text-center">{coupon.code}</td>
                  <td className="py-3 px-4 text-center">
                    {coupon.discountType === "percent"
                      ? `${coupon.discountValue}%`
                      : `₹${coupon.discountValue}`}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {new Date(coupon.expiryDate).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-center">{coupon.usageLimit || "-"}</td>
                  <td className="py-3 px-4 text-center">
                    {coupon.isPublic ? (
                      <span className="py-1 px-4 bg-green-700 text-white rounded-sm">Public</span>
                    ) : (
                      <span className="py-1 px-4 bg-violet-700 text-white rounded-sm">Specific</span>
                    )}
                  </td>
                  <td className="py-3 px-4 flex gap-3 text-center justify-center">
                    <button
                      onClick={() => {
                        setEditCoupon(coupon);
                        setOpenCoupon(true);
                      }}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() =>
                        setDeleteModal({ open: true, couponId: coupon._id })
                      }
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Coupon Modal */}
      <CouponForm
        isOpen={openCoupon}
        onClose={() => setOpenCoupon(false)}
        fetchCoupons={fetchCoupons}
        editCoupon={editCoupon}
      />

      {/* ✅ Delete Confirmation Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 flex items-center justify-center  bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96 border border-gray-400">
            <h3 className="text-lg font-semibold mb-3">Confirm Delete</h3>
            <p className="text-sm text-gray-600 mb-5">
              Are you sure you want to delete this coupon? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteModal({ open: false, couponId: null })}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteCoupon}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Coupons;

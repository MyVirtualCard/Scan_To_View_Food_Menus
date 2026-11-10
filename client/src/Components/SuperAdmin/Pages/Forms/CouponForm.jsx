import { useState, useEffect, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { AppContext } from "../../../../../Context/Global_Context";

import {
  Percent,
  IndianRupee,
  CalendarDays,
  Hash,
  Users,
  UserCheck,
  X,
  TicketPercent,
  Search,
  Sparkles,
  Globe,
  ShieldCheck,
  Loader2,
  Check,
  Tag,
  Clock,
  Info,
} from "lucide-react";

const BRAND = "#63854a";

const initialForm = {
  code: "",
  discountType: "percent",
  discountValue: "",
  expiryDate: null,
  usageLimit: "",
  isPublic: true,
  assignedTo: [],
};

export default function CouponForm({
  isOpen,
  onClose,
  fetchCoupons,
  editCoupon,
}) {
  const { backendUrl } = useContext(AppContext);

  const [form, setForm] = useState(initialForm);
  const [users, setUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [searchUser, setSearchUser] = useState("");
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  // Fetch users for specific coupons
  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);

      const { data } = await axios.get(`${backendUrl}/api/auth/alluser`, {
        withCredentials: true,
      });

      const userList = data?.users || [];

      setAllUsers(userList);
      setUsers(userList);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast.error("Unable to load users");
    } finally {
      setLoadingUsers(false);
    }
  };

  // Reset / populate form when modal opens
  useEffect(() => {
    if (!isOpen) return;

    if (editCoupon) {
      setForm({
        code: editCoupon.code || "",
        discountType: editCoupon.discountType || "percent",
        discountValue: editCoupon.discountValue ?? "",
        expiryDate: editCoupon.expiryDate
          ? new Date(editCoupon.expiryDate)
          : null,
        usageLimit: editCoupon.usageLimit ?? "",
        isPublic: editCoupon.isPublic ?? true,
        assignedTo: Array.isArray(editCoupon.assignedTo)
          ? editCoupon.assignedTo.map((user) =>
              typeof user === "string" ? user : user._id,
            )
          : [],
      });
    } else {
      setForm(initialForm);
    }

    setSearchUser("");
  }, [isOpen, editCoupon]);

  // Load users only when specific-user mode is selected
  useEffect(() => {
    if (isOpen && !form.isPublic && allUsers.length === 0) {
      fetchUsers();
    }
  }, [isOpen, form.isPublic]);

  // Search users without losing selected users
  useEffect(() => {
    const query = searchUser.trim().toLowerCase();

    if (!query) {
      setUsers(allUsers);
      return;
    }

    setUsers(
      allUsers.filter(
        (user) =>
          user.firstname?.toLowerCase().includes(query) ||
          user.name?.toLowerCase().includes(query) ||
          user.email?.toLowerCase().includes(query),
      ),
    );
  }, [searchUser, allUsers]);

  const toggleUser = (userId) => {
    setForm((prev) => ({
      ...prev,
      assignedTo: prev.assignedTo.includes(userId)
        ? prev.assignedTo.filter((id) => id !== userId)
        : [...prev.assignedTo, userId],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    if (!form.code.trim()) {
      toast.error("Please enter a coupon code");
      return;
    }

    const discount = Number(form.discountValue);

    if (!Number.isFinite(discount) || discount <= 0) {
      toast.error("Enter a valid discount value");
      return;
    }

    if (form.discountType === "percent" && discount > 100) {
      toast.error("Percentage discount cannot exceed 100%");
      return;
    }

    if (!form.expiryDate || Number.isNaN(form.expiryDate.getTime())) {
      toast.error("Please select an expiry date");
      return;
    }

    if (
      form.usageLimit !== "" &&
      (!Number.isInteger(Number(form.usageLimit)) ||
        Number(form.usageLimit) <= 0)
    ) {
      toast.error("Usage limit must be a positive whole number");
      return;
    }

    if (!form.isPublic && form.assignedTo.length === 0) {
      toast.error("Please select at least one user");
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        ...form,
        code: form.code.trim().toUpperCase(),
        discountValue: discount,
        usageLimit: form.usageLimit === "" ? "" : Number(form.usageLimit),
        expiryDate: form.expiryDate.toISOString(),
      };

      if (editCoupon) {
        await axios.put(
          `${backendUrl}/api/coupons/${editCoupon._id}`,
          payload,
          { withCredentials: true },
        );

        toast.success("Coupon updated successfully!");
      } else {
        await axios.post(`${backendUrl}/api/coupons/create`, payload, {
          withCredentials: true,
        });

        toast.success("Coupon created successfully!");
      }

      await fetchCoupons();
      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Unable to save coupon");
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const selectedCount = form.assignedTo.length;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget && !submitting) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 25, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 230, damping: 24 }}
          className="relative w-full max-w-2xl max-h-screen sm:max-h-[94vh] overflow-hidden sm:rounded-3xl bg-white shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div
            className="relative overflow-hidden px-5 sm:px-7 py-6 text-white"
            style={{
              background: `linear-gradient(120deg, ${BRAND}, #466737)`,
            }}
          >
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
            <div className="absolute right-24 -bottom-20 h-40 w-40 rounded-full bg-white/10" />

            <div className="relative flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-inner">
                  <TicketPercent size={25} />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold">
                      {editCoupon ? "Edit Coupon" : "Create Coupon"}
                    </h2>
                    <Sparkles size={17} className="text-yellow-200" />
                  </div>

                  <p className="mt-1 text-sm text-white/80">
                    {editCoupon
                      ? "Update your discount campaign details"
                      : "Create a discount offer for your customers"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={submitting}
                className="rounded-md bg-white/15 p-2.5 transition hover:bg-white/25 disabled:opacity-50"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative mt-5 flex items-center gap-2 text-xs text-white/80">
              <ShieldCheck size={15} />
              <span>Coupon management</span>
              <span>•</span>
              <span>Secure discount configuration</span>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="flex-1 overflow-y-auto px-2 py-2 sm:px-4 space-y-4">
              {/* Section 1 */}
              <section>
                <div className="mb-2">
                  <h3 className="text-sm font-bold text-gray-900">
                    Coupon Information
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Enter a unique code and configure its discount.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Coupon Code */}
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs font-semibold text-gray-700">
                      Coupon Code <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center rounded-md border border-gray-300 bg-gray-50 px-3 transition focus-within:border-[#63854a] focus-within:ring-4 focus-within:ring-[#63854a]/10">
                      <Hash size={18} className="shrink-0 text-gray-400" />

                      <input
                        type="text"
                        value={form.code}
                        onChange={(e) =>
                          updateForm(
                            "code",
                            e.target.value.toUpperCase().replace(/\s/g, ""),
                          )
                        }
                        placeholder="e.g. SAVE20"
                        maxLength={30}
                        required
                        className="w-full bg-transparent px-3 py-3 text-sm font-semibold tracking-wider text-gray-800 outline-none placeholder:font-normal placeholder:tracking-normal"
                      />

                      <span className="rounded-md bg-[#63854a]/10 px-2 py-1 text-[10px] font-bold text-[#63854a]">
                        CODE
                      </span>
                    </div>
                  </div>

                  {/* Discount Type */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-gray-700">
                      Discount Type
                    </label>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => updateForm("discountType", "percent")}
                        className={`flex items-center justify-center gap-2 rounded-md border px-3 py-3 text-sm font-semibold transition ${
                          form.discountType === "percent"
                            ? "border-[#63854a] bg-[#63854a] text-white shadow-md shadow-[#63854a]/20"
                            : "border-gray-300 bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <Percent size={17} />
                        Percent
                      </button>

                      <button
                        type="button"
                        onClick={() => updateForm("discountType", "flat")}
                        className={`flex items-center justify-center gap-2 rounded-md border px-3 py-3 text-sm font-semibold transition ${
                          form.discountType === "flat"
                            ? "border-[#63854a] bg-[#63854a] text-white shadow-md shadow-[#63854a]/20"
                            : "border-gray-300 bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        <IndianRupee size={17} />
                        Flat
                      </button>
                    </div>
                  </div>

                  {/* Discount Value */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-gray-700">
                      Discount Value <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center rounded-md border border-gray-300 bg-gray-50 px-3 transition focus-within:border-[#63854a] focus-within:ring-4 focus-within:ring-[#63854a]/10">
                      {form.discountType === "percent" ? (
                        <Percent size={18} className="text-gray-400" />
                      ) : (
                        <IndianRupee size={18} className="text-gray-400" />
                      )}

                      <input
                        type="number"
                        min="0.01"
                        max={
                          form.discountType === "percent" ? "100" : undefined
                        }
                        step="0.01"
                        value={form.discountValue}
                        onChange={(e) =>
                          updateForm("discountValue", e.target.value)
                        }
                        placeholder={
                          form.discountType === "percent" ? "20" : "100"
                        }
                        required
                        className="w-full bg-transparent px-3 py-3 text-sm font-semibold text-gray-800 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Discount Preview */}
                {Number(form.discountValue) > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 flex items-center gap-3 rounded-md border border-[#63854a]/15 bg-[#63854a]/5 p-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#63854a]/10 text-[#63854a]">
                      <Tag size={18} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800">
                        Discount preview
                      </p>
                      <p className="text-sm font-bold text-[#63854a]">
                        {form.discountType === "percent"
                          ? `${form.discountValue}% OFF`
                          : `₹${form.discountValue} OFF`}
                      </p>
                    </div>
                  </motion.div>
                )}
              </section>

              <div className="h-px bg-gray-100" />

              {/* Section 2 */}
              <section>
                <div className="mb-2">
                  <h3 className="text-sm font-bold text-gray-900">
                    Validity & Usage
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Set when the coupon expires and how often it can be used.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Expiry Date */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-gray-700">
                      Expiry Date <span className="text-red-500">*</span>
                    </label>

                    <div className="flex items-center rounded-md border border-gray-300 bg-gray-50 px-3 transition focus-within:border-[#63854a] focus-within:ring-4 focus-within:ring-[#63854a]/10">
                      <CalendarDays
                        size={18}
                        className="shrink-0 text-gray-400"
                      />

                      <DatePicker
                        selected={form.expiryDate}
                        onChange={(date) => updateForm("expiryDate", date)}
                        minDate={new Date()}
                        dateFormat="dd/MM/yyyy"
                        placeholderText="Select expiry date"
                        className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none"
                        wrapperClassName="w-full"
                        required
                      />
                    </div>
                  </div>

                  {/* Usage Limit */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-gray-700">
                      Maximum Usage
                    </label>

                    <div className="flex items-center rounded-md border border-gray-300 bg-gray-50 px-3 transition focus-within:border-[#63854a] focus-within:ring-4 focus-within:ring-[#63854a]/10">
                      <Users size={18} className="text-gray-400" />

                      <input
                        type="number"
                        min="1"
                        step="1"
                        value={form.usageLimit}
                        onChange={(e) =>
                          updateForm("usageLimit", e.target.value)
                        }
                        placeholder="Unlimited"
                        className="w-full bg-transparent px-3 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400"
                      />
                    </div>
                    <p className="mt-1.5 text-[10px] text-gray-400">
                      Leave empty for unlimited usage.
                    </p>
                  </div>
                </div>
              </section>

              <div className="h-px bg-gray-100" />

              {/* Section 3 */}
              <section>
                <div className="mb-2">
                  <h3 className="text-sm font-bold text-gray-900">
                    Customer Eligibility
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Choose who can redeem this coupon.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Public */}
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        isPublic: true,
                        assignedTo: [],
                      }))
                    }
                    className={`flex items-start gap-3 rounded-md border p-4 text-left transition ${
                      form.isPublic
                        ? "border-[#63854a] bg-[#63854a]/5 ring-2 ring-[#63854a]/10"
                        : "border-gray-300 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
                        form.isPublic
                          ? "bg-[#63854a] text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Globe size={19} />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-800">
                        Public Coupon
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Available to all customers.
                      </p>
                    </div>

                    {form.isPublic && (
                      <Check size={18} className="text-[#63854a]" />
                    )}
                  </button>

                  {/* Specific */}
                  <button
                    type="button"
                    onClick={() => updateForm("isPublic", false)}
                    className={`flex items-start gap-3 rounded-md border p-4 text-left transition ${
                      !form.isPublic
                        ? "border-[#63854a] bg-[#63854a]/5 ring-2 ring-[#63854a]/10"
                        : "border-gray-300 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${
                        !form.isPublic
                          ? "bg-[#63854a] text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <UserCheck size={19} />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-bold text-gray-800">
                        Specific Users
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Only selected customers.
                      </p>
                    </div>

                    {!form.isPublic && (
                      <Check size={18} className="text-[#63854a]" />
                    )}
                  </button>
                </div>

                {/* User Selection */}
                <AnimatePresence>
                  {!form.isPublic && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 overflow-hidden"
                    >
                      <div className="rounded-2xl border border-gray-300 bg-gray-50 p-4">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <UserCheck size={17} className="text-[#63854a]" />
                            <h4 className="text-sm font-bold text-gray-800">
                              Assign Customers
                            </h4>
                          </div>

                          <span className="rounded-full bg-[#63854a]/10 px-3 py-1 text-xs font-bold text-[#63854a]">
                            {selectedCount} selected
                          </span>
                        </div>

                        {/* Search */}
                        <div className="mb-3 flex items-center rounded-md border border-gray-300 bg-white px-3 focus-within:border-[#63854a] focus-within:ring-4 focus-within:ring-[#63854a]/10">
                          <Search size={17} className="text-gray-400" />
                          <input
                            type="text"
                            value={searchUser}
                            onChange={(e) => setSearchUser(e.target.value)}
                            placeholder="Search by name or email..."
                            className="w-full bg-transparent px-3 py-3 text-sm outline-none"
                          />
                        </div>

                        {/* Users */}
                        <div className="max-h-52 space-y-1 overflow-y-auto rounded-md border border-gray-300 bg-white p-2">
                          {loadingUsers ? (
                            <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
                              <Loader2 size={18} className="animate-spin" />
                              Loading customers...
                            </div>
                          ) : users.length > 0 ? (
                            users.map((user) => {
                              const userId = user._id;
                              const checked = form.assignedTo.includes(userId);

                              return (
                                <label
                                  key={userId}
                                  className={`flex cursor-pointer items-center gap-3 rounded-lg p-3 transition ${
                                    checked
                                      ? "bg-[#63854a]/10"
                                      : "hover:bg-gray-50"
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleUser(userId)}
                                    className="h-4 w-4 accent-[#63854a]"
                                  />

                                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#63854a]/10 text-sm font-bold text-[#63854a]">
                                    {(user.firstname || user.name || "U")
                                      .charAt(0)
                                      .toUpperCase()}
                                  </div>

                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-gray-800">
                                      {user.firstname ||
                                        user.name ||
                                        "Unnamed User"}
                                    </p>
                                    <p className="truncate text-xs text-gray-500">
                                      {user.email || "No email"}
                                    </p>
                                  </div>

                                  {checked && (
                                    <Check
                                      size={17}
                                      className="text-[#63854a]"
                                    />
                                  )}
                                </label>
                              );
                            })
                          ) : (
                            <div className="py-8 text-center">
                              <Users
                                size={25}
                                className="mx-auto text-gray-300"
                              />
                              <p className="mt-2 text-sm text-gray-500">
                                No customers found
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-3 flex items-start gap-2 text-xs text-gray-500">
                          <Info size={15} className="mt-0.5 shrink-0" />
                          Select the customers who are allowed to use this
                          coupon.
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>
            </div>

            {/* Footer */}
            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <p className="hidden items-center gap-2 text-xs text-gray-400 sm:flex">
                <ShieldCheck size={15} />
                Review details before saving.
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="flex-1 rounded-md border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 sm:flex-none"
                >
                  Cancel
                </button>

                <motion.button
                  type="submit"
                  disabled={submitting || loadingUsers}
                  whileHover={!submitting ? { scale: 1.02 } : {}}
                  whileTap={!submitting ? { scale: 0.97 } : {}}
                  style={{ backgroundColor: BRAND }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#63854a]/20 transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <TicketPercent size={17} />
                      {editCoupon ? "Update Coupon" : "Create Coupon"}
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// import React, { useContext, useEffect, useState } from "react";
// import "./styles/ProfileSetting.scss";
// import { AppContext } from "../../../../Context/Global_Context";
// import axios from "axios";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import toast from "react-hot-toast";
// import {
//   FaMobileAlt,
//   FaRegUser,
//   FaUserAstronaut,
// } from "react-icons/fa";
// import { MdOutlineAlternateEmail } from "react-icons/md";
// import { FaUsersViewfinder } from "react-icons/fa6";
// import { RxUpdate } from "react-icons/rx";
// import { BsShieldCheck } from "react-icons/bs";
// import { HiOutlineIdentification } from "react-icons/hi2";

// const ProfileSetting = () => {
//   const { backendUrl } = useContext(AppContext);
//   const [userDatas, setUserDatas] = useState(null);

//   // Fetch current user data
//   useEffect(() => {
//     axios
//       .get(`${backendUrl}/api/auth/current`, { withCredentials: true })
//       .then((res) => {
//         setUserDatas(res.data?.data);
//       })
//       .catch((err) => console.log(err));
//   }, [backendUrl]);

//   const formik = useFormik({
//     initialValues: {
//       firstname: userDatas?.firstname || "",
//       username: userDatas?.username || "",
//       email: userDatas?.email || "",
//       mobilenumber: userDatas?.mobilenumber || "",
//       role: userDatas?.role || "",
//       isVerified: userDatas?.isVerified || false,
//       subscription: {
//         planName: userDatas?.subscription?.planName || "",
//         duration: userDatas?.subscription?.duration || "",
//         paymentMethod: userDatas?.subscription?.paymentMethod || "",
//         startDate: userDatas?.subscription?.startDate || "",
//         endDate: userDatas?.subscription?.endDate || "",
//         status: userDatas?.subscription?.status || "",
//       },
//     },
//     enableReinitialize: true,
//     validationSchema: Yup.object({
//       firstname: Yup.string().required("Full name is required"),
//       username: Yup.string().required("Username is required"),
//       email: Yup.string().email("Invalid email").required("Email is required"),
//       mobilenumber: Yup.string().required("Mobile number is required"),
//     }),
//     onSubmit: async (values) => {
//       const toastId = toast.loading("Updating...");
//       try {
//         const response = await axios.put(
//           `${backendUrl}/api/user/update`,
//           values,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//               "Content-Type": "application/json",
//             },
//             withCredentials: true,
//           }
//         );
//         toast.dismiss(toastId);
//         toast.success(response.data.message || "Profile updated!");
//       } catch (error) {
//         toast.dismiss(toastId);
//         toast.error(error.response?.data?.message || "Update failed!");
//       }
//     },
//   });

//   return (
//     <div className="profile_setting_container min-h-screen flex justify-center items-start py-5 px-4 sm:px-5 bg-gray-50">
//       <div className="bg-white shadow-xl w-full max-w-7xl rounded-2xl p-3 border border-gray-100">
//         {/* Title */}
//         <div className="flex items-center justify-between border-b border-gray-300 pb-3 mb-5">
//           <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
//             <HiOutlineIdentification className="text-purple-600" />
//             User Profile
//           </h2>
//           <div className="flex items-center gap-2">
//             {formik.values.isVerified ? (
//               <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
//                 <BsShieldCheck /> Verified
//               </span>
//             ) : (
//               <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
//                 Not Verified
//               </span>
//             )}
//           </div>
//         </div>

//         {/* Personal Details Section */}
//         <form onSubmit={formik.handleSubmit}>
//           <h3 className="text-lg font-semibold text-gray-700 mb-3">
//             Personal Details
//           </h3>

//           <div className="grid md:grid-cols-2 gap-6 mb-8">
//             {[
//               {
//                 name: "firstname",
//                 label: "Full Name",
//                 icon: <FaRegUser className="text-gray-500 text-xl" />,
//                 placeholder: "Enter your full name",
//               },
//               {
//                 name: "username",
//                 label: "Username",
//                 icon: <FaUserAstronaut className="text-blue-600 text-xl" />,
//                 placeholder: "Enter your username",
//               },
//               {
//                 name: "email",
//                 label: "Email",
//                 icon: <MdOutlineAlternateEmail className="text-blue-700 text-xl" />,
//                 placeholder: "Enter your email",
//               },
//               {
//                 name: "mobilenumber",
//                 label: "Mobile Number",
//                 icon: <FaMobileAlt className="text-red-600 text-xl" />,
//                 placeholder: "Enter your mobile number",
//               },
//               {
//                 name: "role",
//                 label: "Role",
//                 icon: <FaUsersViewfinder className="text-red-500 text-xl" />,
//                 placeholder: "User Role",
//               },
//             ].map((field) => (
//               <div key={field.name} className="relative">
//                 <label className="block text-sm font-medium text-gray-600 mb-1">
//                   {field.label}
//                 </label>
//                 <div className="absolute top-10 left-3">{field.icon}</div>
//                 <input
//                   type="text"
//                   name={field.name}
//                   placeholder={field.placeholder}
//                   value={formik.values[field.name]}
//                   onChange={formik.handleChange}
//                   className="w-full pl-10 pr-3 py-3 border rounded-lg border-gray-300 text-gray-700 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition"
//                 />
//                 {formik.touched[field.name] && formik.errors[field.name] && (
//                   <p className="text-red-500 text-xs mt-1">
//                     {formik.errors[field.name]}
//                   </p>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Subscription Section */}
//           <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-5 rounded-xl border border-purple-100 shadow-sm mb-8">
//             <h3 className="text-lg font-semibold text-gray-700 mb-4">
//               Subscription Details
//             </h3>
//             <div className="grid md:grid-cols-2 gap-6">
//               {[
//                 { label: "Plan Name", name: "planName" },
//                 { label: "Duration", name: "duration" },
//                 { label: "Payment Method", name: "paymentMethod" },
//                 { label: "Start Date", name: "startDate" },
//                 { label: "End Date", name: "endDate" },
//                 { label: "Status", name: "status" },
//               ].map((subField) => (
//                 <div key={subField.name}>
//                   <label className="block text-sm font-medium text-gray-600 mb-1">
//                     {subField.label}
//                   </label>
//                   <input
//                     type="text"
//                     name={`subscription.${subField.name}`}
//                     value={formik.values.subscription[subField.name]}
//                     onChange={formik.handleChange}
//                     className="w-full border border-gray-300 py-3 px-3 rounded-lg text-gray-700 outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-200 transition"
//                     readOnly
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Update Button */}
//           <div className="flex justify-end">
//             <button
//               type="submit"
//               className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white flex items-center gap-2 px-8 py-3 rounded-lg shadow-md hover:from-purple-700 hover:to-indigo-800 transition"
//             >
//               <RxUpdate className="text-xl" /> Update
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ProfileSetting;

import React, { useContext, useEffect, useMemo, useState } from "react";
import "./styles/ProfileSetting.scss";
import { AppContext } from "../../../../Context/Global_Context";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  UserCog,
  RefreshCw,
  CreditCard,
  CalendarDays,
  Wallet,
  CircleCheck,
  Clock3,
  AlertCircle,
  ReceiptText,
  Crown,
  Pencil,
  Save,
  BadgeCheck,
  PackageCheck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const currency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

const dateFormat = (value) => {
  if (!value) return "Not available";
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

const isPaid = (item) =>
  ["paid", "success", "captured"].includes(
    String(item?.status || "").toLowerCase(),
  );

const statusStyle = (status) => {
  const styles = {
    active: "bg-emerald-50 text-emerald-700 border-emerald-200",
    paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    overdue: "bg-red-50 text-red-700 border-red-200",
    suspended: "bg-red-50 text-red-700 border-red-200",
    expired: "bg-slate-100 text-slate-600 border-slate-200",
    failed: "bg-red-50 text-red-700 border-red-200",
    cancelled: "bg-slate-100 text-slate-600 border-slate-200",
  };

  return (
    styles[String(status || "").toLowerCase()] ||
    "bg-slate-100 text-slate-600 border-slate-200"
  );
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold capitalize ${statusStyle(status)}`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-current" />
    {String(status || "Unknown").replaceAll("_", " ")}
  </span>
);

const Field = ({
  label,
  name,
  value,
  icon: Icon,
  onChange,
  error,
  touched,
  readOnly = false,
  type = "text",
}) => (
  <div className="min-w-0">
    <label className="mb-2 block text-xs font-bold text-slate-600">
      {label}
    </label>

    <div className="relative">
      {Icon && (
        <Icon
          size={17}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      )}

      <input
        type={type}
        name={name}
        value={value ?? ""}
        onChange={onChange}
        readOnly={readOnly}
        className={`w-full rounded-xl border py-3 pl-10 pr-3 text-sm font-medium text-slate-700 outline-none transition ${
          readOnly
            ? "cursor-default border-slate-200 bg-slate-50"
            : "border-slate-200 bg-white focus:border-violet-400 focus:ring-4 focus:ring-violet-100"
        }`}
      />
    </div>

    {touched && error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

const MetricCard = ({ label, value, icon: Icon, color }) => {
  const colors = {
    violet: "bg-violet-50 text-violet-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    blue: "bg-blue-50 text-blue-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colors[color]}`}
        >
          <Icon size={19} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">{label}</p>
          <p className="mt-1 truncate text-lg font-black text-slate-900">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
};

const ProfileSetting = () => {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate();
  const [userDatas, setUserDatas] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [subscriptionDetails, setSubscriptionDetails] = useState(null);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(`${backendUrl}/api/auth/current`, {
        withCredentials: true,
      });

      const user = data?.data || null;
      setUserDatas(user);

      const subscriptionId = user?.subscription?.subscriptionId;

      if (!subscriptionId) {
        setSubscriptionDetails(null);
        return;
      }

      setSubscriptionLoading(true);

      const subscriptionResponse = await axios.get(
        `${backendUrl}/api/subscription/current`,
        { withCredentials: true },
      );

      if (subscriptionResponse.data?.success) {
        setSubscriptionDetails(subscriptionResponse.data.subscription);
      } else {
        setSubscriptionDetails(null);
      }
    } catch (error) {
      console.error("Profile fetch error:", error);
      setSubscriptionDetails(null);

      toast.error(error.response?.data?.message || "Unable to load profile");
    } finally {
      setLoading(false);
      setSubscriptionLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [backendUrl]);

  const subscription = subscriptionDetails || userDatas?.subscription || {};
  const installments = useMemo(
    () =>
      [...(subscription?.installments || [])].sort(
        (a, b) => Number(a.number) - Number(b.number),
      ),
    [subscription?.installments],
  );

  const payments = useMemo(
    () =>
      [...(subscription?.payments || [])].sort(
        (a, b) => new Date(b.paidAt || 0) - new Date(a.paidAt || 0),
      ),
    [subscription?.payments],
  );

  const paidInstallments = installments.filter(isPaid);

  const nextInstallment = installments.find((item) => !isPaid(item));

  const paymentMode = subscription?.paymentMode || "full";
  const isInstallment = paymentMode === "installment";
  const canPayNextInstallment =
    isInstallment &&
    Boolean(nextInstallment) &&
    ["pending", "overdue", "failed"].includes(
      String(nextInstallment?.status || "pending").toLowerCase(),
    );
  const totalAmount = Number(
    subscription?.totalAmount ?? subscription?.amount ?? 0,
  );

  const paidAmount = Number(subscription?.paidAmount || 0);

  const balanceAmount = Number(
    subscription?.balanceAmount ?? Math.max(0, totalAmount - paidAmount),
  );

  const progress =
    totalAmount > 0 ? Math.min(100, (paidAmount / totalAmount) * 100) : 0;

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstname: userDatas?.firstname || "",
      username: userDatas?.username || "",
      email: userDatas?.email || "",
      mobilenumber: userDatas?.mobilenumber || "",
    },
    validationSchema: Yup.object({
      firstname: Yup.string().required("Full name is required"),
      username: Yup.string().required("Username is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      mobilenumber: Yup.string().required("Mobile number is required"),
    }),
    onSubmit: async (values) => {
      const toastId = toast.loading("Updating profile...");

      try {
        const response = await axios.put(
          `${backendUrl}/api/user/update`,
          values,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            withCredentials: true,
          },
        );

        toast.dismiss(toastId);
        toast.success(response.data.message || "Profile updated!");
        setEditMode(false);
        await fetchProfile();
      } catch (error) {
        toast.dismiss(toastId);
        toast.error(error.response?.data?.message || "Profile update failed");
      }
    },
  });

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1300px] space-y-6 pb-10">
      {/* HEADER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950 p-5 text-white sm:p-7">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-200">
              <UserRound size={13} />
              Account settings
            </span>

            <h1 className="mt-3 text-2xl font-black sm:text-3xl">My Profile</h1>

            <p className="mt-2 text-sm text-slate-300">
              Manage your personal information and subscription details.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 p-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-xl font-black">
              {userDatas?.firstname?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <p className="font-bold">{userDatas?.firstname || "User"}</p>
              <p className="text-xs text-slate-300">{userDatas?.email}</p>
            </div>

            <BadgeCheck className="ml-2 text-emerald-300" size={22} />
          </div>
        </div>
      </div>

      {/* PERSONAL PROFILE */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              Personal information
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Your account and contact information
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditMode(!editMode);
              if (editMode) formik.resetForm();
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <Pencil size={14} />
            {editMode ? "Cancel editing" : "Edit profile"}
          </button>
        </div>

        <form onSubmit={formik.handleSubmit} className="p-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Full name"
              name="firstname"
              value={formik.values.firstname}
              onChange={formik.handleChange}
              icon={UserRound}
              error={formik.errors.firstname}
              touched={formik.touched.firstname}
              readOnly={!editMode}
            />

            <Field
              label="Username"
              name="username"
              value={formik.values.username}
              onChange={formik.handleChange}
              icon={UserCog}
              readOnly
            />

            <Field
              label="Email address"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              icon={Mail}
              error={formik.errors.email}
              touched={formik.touched.email}
              readOnly={!editMode}
            />

            <Field
              label="Mobile number"
              name="mobilenumber"
              value={formik.values.mobilenumber}
              onChange={formik.handleChange}
              icon={Phone}
              error={formik.errors.mobilenumber}
              touched={formik.touched.mobilenumber}
              readOnly={!editMode}
            />

            <Field
              label="Account role"
              value={userDatas?.role || "Customer"}
              icon={ShieldCheck}
              readOnly
            />

            <Field
              label="Account verification"
              value={userDatas?.isVerified ? "Verified" : "Not verified"}
              icon={BadgeCheck}
              readOnly
            />
          </div>

          {editMode && (
            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-6 py-3 text-sm font-bold text-white hover:bg-violet-800 disabled:opacity-50"
              >
                <Save size={16} />
                Save changes
              </button>
            </div>
          )}
        </form>
      </section>

      {/* SUBSCRIPTION */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {subscriptionLoading && (
          <div className="p-6 text-center text-sm text-slate-500">
            Loading subscription details...
          </div>
        )}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 p-5 text-white sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Crown size={22} className="text-amber-300" />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-300">
                  Subscription plan
                </p>
                <h2 className="mt-1 text-2xl font-black">
                  {subscription?.planName || "No active plan"}
                </h2>
              </div>
            </div>

            <StatusBadge status={subscription?.status || "unknown"} />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
              <p className="text-xs text-slate-300">Plan duration</p>
              <p className="mt-1 font-extrabold">
                {subscription?.duration || "—"}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
              <p className="text-xs text-slate-300">Payment mode</p>
              <p className="mt-1 font-extrabold capitalize">
                {isInstallment ? "6 Installments" : "Full payment"}
              </p>
            </div>

            <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.06] p-3 sm:col-span-1">
              <p className="text-xs text-slate-300">Payment method</p>
              <p className="mt-1 font-extrabold capitalize">
                {subscription?.paymentMethod || "—"}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div className="flex items-center gap-2 text-slate-300">
              <CalendarDays size={15} />
              Started: {dateFormat(subscription?.startDate)}
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Clock3 size={15} />
              Access until:{" "}
              {dateFormat(subscription?.accessEndDate || subscription?.endDate)}
            </div>
          </div>
        </div>

        {/* PAYMENT SUMMARY */}
        <div className="space-y-5 p-5 sm:p-6">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900">
              Payment summary
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Track your plan payment and remaining balance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Total plan amount"
              value={currency(totalAmount)}
              icon={CreditCard}
              color="violet"
            />

            <MetricCard
              label="Amount paid"
              value={currency(paidAmount)}
              icon={Wallet}
              color="emerald"
            />

            <MetricCard
              label="Outstanding balance"
              value={currency(balanceAmount)}
              icon={ReceiptText}
              color="amber"
            />

            <MetricCard
              label="Payment progress"
              value={`${Math.round(progress)}%`}
              icon={PackageCheck}
              color="blue"
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">
                Overall payment progress
              </span>
              <span className="text-sm font-black text-emerald-700">
                {Math.round(progress)}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-teal-400 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* INSTALLMENT SCHEDULE */}
      {isInstallment && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* INSTALLMENT SCHEDULE */}
          {isInstallment && (
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    Installment schedule
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Six monthly payments · Two months access per successful
                    installment
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                  {paidInstallments.length}/{installments.length || 6} Paid
                </span>
              </div>

              <div className="space-y-3 p-5">
                {subscriptionLoading ? (
                  <p className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                    Loading installments...
                  </p>
                ) : installments.length === 0 ? (
                  <p className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                    Installment information is unavailable.
                  </p>
                ) : (
                  installments.map((item) => {
                    const paid = isPaid(item);
                    const itemStatus = item.status || "pending";

                    const isNext =
                      !paid &&
                      Number(item.number) === Number(nextInstallment?.number);

                    const canPay = isNext && canPayNextInstallment;

                    return (
                      <div
                        key={item.number}
                        className={`flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${
                          paid
                            ? "border-emerald-200 bg-emerald-50/40"
                            : isNext
                              ? "border-amber-200 bg-amber-50/40"
                              : "border-slate-200 bg-slate-50/60"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              paid
                                ? "bg-emerald-100 text-emerald-700"
                                : isNext
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-white text-slate-500"
                            }`}
                          >
                            {paid ? (
                              <CircleCheck size={20} />
                            ) : isNext ? (
                              <AlertCircle size={20} />
                            ) : (
                              <CreditCard size={19} />
                            )}
                          </div>

                          <div>
                            <p className="text-sm font-extrabold text-slate-900">
                              Installment {item.number}
                              {paid && (
                                <span className="ml-2 text-[10px] font-bold text-emerald-700">
                                  PAID
                                </span>
                              )}
                              {isNext && (
                                <span className="ml-2 text-[10px] font-bold text-amber-700">
                                  NEXT PAYMENT
                                </span>
                              )}
                            </p>

                            {/* <p className="mt-1 text-xs text-slate-500">
                              Due: {dateFormat(item.dueDate)}
                            </p> */}

                            {paid && (
                              <p className="mt-1 text-[11px] text-slate-700">
                                Paid on {dateFormat(item.paidAt)}
                              </p>
                            )}

                            {paid && (
                              <p className="mt-1 text-[11px] font-medium text-emerald-700">
                                Access: {dateFormat(item.accessStartDate)} –{" "}
                                {dateFormat(item.accessEndDate)}
                              </p>
                            )}
                            {canPay && (
                              <p className="mt-1 text-[11px] font-medium text-amber-700">
                                You can pay this installment in advance.
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 sm:justify-end">
                          <p className="text-sm font-black text-slate-900">
                            {currency(item.totalAmount)}
                          </p>

                          <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge status={itemStatus} />

                            {canPay && (
                              <button
                                type="button"
                                onClick={() => {
                                  navigate("/client/subscription-payment", {
                                    state: {
                                      checkoutType: "installment",
                                      subscriptionId: subscription._id,
                                      installmentNumber: Number(item.number),
                                    },
                                  });
                                }}
                                className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
                              >
                                <CreditCard size={14} />
                                Pay in Advance
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {nextInstallment && (
                <div className="border-t border-slate-100 bg-amber-50/50 p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-extrabold text-slate-800">
                        Next installment: #{nextInstallment.number}
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
                        Amount: {currency(nextInstallment.totalAmount)}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Due: {dateFormat(nextInstallment.dueDate)}
                      </p>
                    </div>

                    <span className="text-xs font-bold text-emerald-700">
                      <ShieldCheck size={14} className="mr-1 inline" />
                      Advance payment supported
                    </span>
                  </div>
                </div>
              )}
            </section>
          )}

          {nextInstallment && (
            <div className="border-t border-slate-100 bg-amber-50/50 p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-extrabold text-slate-800">
                    Next installment: #{nextInstallment.number}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Amount: {currency(nextInstallment.totalAmount)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Due: {dateFormat(nextInstallment.dueDate)}
                  </p>
                </div>

                <span className="text-xs font-bold text-emerald-700">
                  <ShieldCheck size={14} className="mr-1 inline" />
                  Advance payment supported
                </span>
              </div>
            </div>
          )}
        </section>
      )}

      {/* PAYMENT HISTORY */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="text-base font-extrabold text-slate-900">
            Payment history
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Your verified subscription transactions
          </p>
        </div>

        {payments.length === 0 ? (
          <div className="p-8 text-center">
            <ReceiptText size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-slate-600">
              No payment history available
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Payment date</th>
                  <th className="px-5 py-3">Installment</th>
                  <th className="px-5 py-3">Payment ID</th>
                  <th className="px-5 py-3 text-right">Amount</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment, index) => (
                  <tr
                    key={payment.paymentId || index}
                    className="border-t border-slate-100 text-xs"
                  >
                    <td className="px-5 py-4 font-medium text-slate-600">
                      {dateFormat(payment.paidAt)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-700">
                      {payment.installmentNumber
                        ? `Installment ${payment.installmentNumber}`
                        : "Full payment"}
                    </td>

                    <td className="max-w-[180px] truncate px-5 py-4 text-slate-500">
                      {payment.paymentId || "—"}
                    </td>

                    <td className="px-5 py-4 text-right font-extrabold text-slate-900">
                      {currency(payment.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default ProfileSetting;

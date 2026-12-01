import React, { useState, useEffect, useContext, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import Lottie from "lottie-react";

import {
  Store,
  Plus,
  Search,
  MapPin,
  Phone,
  Package,
  Layers,
  Pencil,
  Trash2,
  ExternalLink,
  Crown,
  Sparkles,
  X,
  AlertTriangle,
  CheckCircle2,
  Building2,
  ArrowUpRight,
  ChevronRight,
  Globe,
  ShoppingBag,
  FileText,
} from "lucide-react";

import { AppContext } from "../../../../Context/Global_Context";
import AddShopForm from "./Forms/AddShopForm";
import PlanComponent from "./Plan";
import ClientLoader from "../PageLoader/ClientLoader";

import shopAnime from "../../../assets/Lottie_Animation/shop.json";

const Shop_Content = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    backendUrl,
    shop,
    setShop,
    category,
    items,
    CurrentShopData,
    setCurrentShopData,
    setReload,
    plan,
    setPlan,
    user,
    hasActivePlan,
    hasActiveDemo,
    demoExpired,
    setHasActivePlan,
  } = useContext(AppContext);

  // --------------------------------------------------
  // STATES
  // --------------------------------------------------

  const [openForm, setOpenForm] = useState(false);
  const [shopEditFormToggle, setShopEditFormToggle] = useState(false);

  const [fullDescription, setFullDescription] = useState(null);

  const [deletePopupToggle, setDeletePopupToggle] = useState(false);
  const [deleteShopId, setDeleteShopId] = useState(null);

  const [singleShopId, setSingleShopId] = useState(null);
  const [selectedShopId, setSelectedShopId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [minLoadingDone, setMinLoadingDone] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const canAccessStore = hasActivePlan || hasActiveDemo;
  const shops = Array.isArray(shop) ? shop : [];

  const getSubscriptionBadge = (planData, hasActivePlan, hasActiveDemo) => {
    const subscription =
      planData?.subscription || planData?.currentSubscription || {};

    const status = String(
      planData?.accessStatus ||
        planData?.subscriptionAccessStatus ||
        subscription?.status ||
        "",
    ).toLowerCase();

    const installments = Array.isArray(subscription?.installments)
      ? [...subscription.installments].sort(
          (a, b) => Number(a.number) - Number(b.number),
        )
      : [];

    const nextInstallment = installments.find(
      (item) =>
        !["paid", "success", "captured"].includes(
          String(item.status || "").toLowerCase(),
        ),
    );

    const dueDate = nextInstallment?.dueDate
      ? new Date(nextInstallment.dueDate)
      : null;

    const now = new Date();
    const graceEnd = dueDate
      ? new Date(dueDate.getTime() + 3 * 24 * 60 * 60 * 1000)
      : null;

    const isPastGrace = graceEnd && now > graceEnd;
    const isDueSoon =
      dueDate &&
      now <= graceEnd &&
      dueDate <= new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const styles = {
      active: "border-emerald-200 bg-emerald-50 text-emerald-700",
      demo: "border-blue-200 bg-blue-50 text-blue-700",
      payment_due: "border-amber-200 bg-amber-50 text-amber-700",
      overdue: "border-orange-200 bg-orange-50 text-orange-700",
      suspended: "border-rose-200 bg-rose-50 text-rose-700",
      expired: "border-gray-200 bg-gray-100 text-gray-600",
      pending: "border-violet-200 bg-violet-50 text-violet-700",
      no_access: "border-gray-200 bg-gray-100 text-gray-600",
    };

    const makeBadge = (key, label) => ({
      key,
      label,
      className: styles[key],
      dueDate,
    });

    if (status === "suspended") {
      return makeBadge("suspended", "Suspended");
    }

    if (status === "expired" || planData?.demoExpired) {
      return makeBadge("expired", "Expired");
    }

    if (
      status === "pending" ||
      status === "failed" ||
      subscription?.paymentStatus === "pending"
    ) {
      return makeBadge("pending", "Pending payment");
    }

    if (hasActiveDemo) {
      return makeBadge("demo", "Demo access");
    }

    if (isPastGrace && !hasActivePlan) {
      return makeBadge("suspended", "Suspended");
    }

    if (isPastGrace) {
      return makeBadge("overdue", "Overdue");
    }

    if (hasActivePlan && isDueSoon) {
      return makeBadge("payment_due", "Payment due");
    }

    if (hasActivePlan) {
      return makeBadge("active", "Active subscription");
    }

    return makeBadge("no_access", "No active plan");
  };

  const subscriptionBadge = getSubscriptionBadge(
    plan,
    hasActivePlan,
    hasActiveDemo,
  );

  const currentSubscription =
    plan?.subscription || plan?.currentSubscription || {};
  const subscription = currentSubscription;
  const subscriptionInstallments = Array.isArray(
    currentSubscription?.installments,
  )
    ? [...currentSubscription.installments].sort(
        (a, b) => Number(a.number) - Number(b.number),
      )
    : [];
  const installmentList = subscriptionInstallments;

  const paidInstallmentCount = installmentList.filter((item) =>
    ["paid", "success", "captured"].includes(
      String(item?.status || "").toLowerCase(),
    ),
  ).length;

  const isInstallmentSubscription =
    String(subscription?.paymentMode || "").toLowerCase() === "installment";

  const nextDueInstallment = installmentList.find(
    (item) =>
      !["paid", "success", "captured"].includes(
        String(item?.status || "").toLowerCase(),
      ),
  );

  const selectedPlanName =
    subscription?.planName || plan?.planName || "No plan selected";

  const subscriptionEndDate =
    subscription?.endDate ||
    subscription?.expiryDate ||
    subscription?.renewalDate;

  const formatSubscriptionDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Not available";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const isInstallmentPaid = (item) =>
    ["paid", "success", "captured"].includes(
      String(item?.status || "").toLowerCase(),
    );

  const nextUnpaidInstallment = subscriptionInstallments.find(
    (item) => !isInstallmentPaid(item),
  );

  const subscriptionStatus = String(
    plan?.accessStatus ||
      plan?.subscriptionAccessStatus ||
      currentSubscription?.status ||
      "",
  ).toLowerCase();

  const isPlanExpired =
    subscriptionStatus === "expired" || plan?.canRenew === true;

  const installmentDueDate = nextUnpaidInstallment?.dueDate
    ? new Date(nextUnpaidInstallment.dueDate)
    : null;

  // const canPayInstallment =
  //   Boolean(nextUnpaidInstallment) &&
  //   (!installmentDueDate ||
  //     (!Number.isNaN(installmentDueDate.getTime()) &&
  //       new Date() >= installmentDueDate));
  const canPayInstallment = Boolean(nextUnpaidInstallment);
  const canRenewPlan =
    Boolean(currentSubscription?._id) &&
    (plan?.canRenew === true || (isPlanExpired && !nextUnpaidInstallment));

  const handleInstallmentPayment = () => {
    if (!nextUnpaidInstallment || !canPayInstallment) return;

    navigate("/client/subscription-payment", {
      state: {
        checkoutType: "installment",
        subscriptionId: currentSubscription._id,
        installmentNumber: Number(nextUnpaidInstallment.number),
      },
    });
  };

  const handlePlanRenewal = () => {
    if (!canRenewPlan) return;

    navigate("/client/subscription-payment", {
      state: {
        checkoutType: "renewal",
        subscriptionId: currentSubscription._id,
        renewalOf: currentSubscription._id,
      },
    });
  };
  // --------------------------------------------------
  // INITIAL LOADER
  // --------------------------------------------------

  useEffect(() => {
    const timer = setTimeout(() => {
      setMinLoadingDone(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // --------------------------------------------------
  // FETCH SUBSCRIPTION & SHOP
  // --------------------------------------------------

  const fetchPlanAndShop = useCallback(
    async ({ silent = false } = {}) => {
      if (!silent) setLoading(true);

      try {
        const { data: planData } = await axios.get(
          `${backendUrl}/api/subscription/check`,
          {
            withCredentials: true,
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        setHasActivePlan(Boolean(planData?.hasActivePlan));
        setPlan(planData);

        const hasAccess =
          Boolean(planData?.hasActivePlan) || Boolean(planData?.hasActiveDemo);

        if (!hasAccess) {
          setShop([]);
          setCurrentShopData(null);
          return;
        }

        const shopResponse = await axios.get(`${backendUrl}/api/shop`, {
          withCredentials: true,
        });

        const shopList = shopResponse.data?.data || [];

        if (shopResponse.data?.success && Array.isArray(shopList)) {
          setShop(shopList);
          setCurrentShopData(shopList[0] || null);
        } else {
          setShop([]);
          setCurrentShopData(null);
        }
      } catch (error) {
        console.error(
          "Shop fetch failed:",
          error.response?.data?.message || error.message,
        );
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [backendUrl, setHasActivePlan, setPlan, setShop, setCurrentShopData],
  );

  useEffect(() => {
    fetchPlanAndShop();
  }, [location.pathname, fetchPlanAndShop]);

  // --------------------------------------------------
  // DELETE SHOP
  // --------------------------------------------------

  const handleShopDelete = async () => {
    if (!deleteShopId) return;

    const toastId = toast.loading("Deleting your store...");

    try {
      await axios.delete(`${backendUrl}/api/shop/${deleteShopId}`, {
        withCredentials: true,
      });

      toast.dismiss(toastId);
      toast.success("Store deleted successfully!");

      setDeletePopupToggle(false);
      setDeleteShopId(null);

      setOpenForm(false);
      setShopEditFormToggle(false);

      await fetchPlanAndShop();
    } catch (error) {
      toast.dismiss(toastId);

      toast.error(error.response?.data?.message || "Failed to delete store.");
    }
  };

  // --------------------------------------------------
  // EDIT SHOP
  // --------------------------------------------------

  const handleEditShop = (shopData) => {
    setSingleShopId(shopData._id);
    setSelectedShopId(shopData._id);
    setShopEditFormToggle(true);
    setOpenForm(false);
  };

  const handleCreateShop = () => {
    setSingleShopId(null);
    setSelectedShopId(null);
    setShopEditFormToggle(false);
    setOpenForm(true);
  };

  const closeShopForm = () => {
    setOpenForm(false);
    setShopEditFormToggle(false);
    setSingleShopId(null);
  };

  // --------------------------------------------------
  // SEARCH
  // --------------------------------------------------

  const filteredShops = shops.filter((item) => {
    const search = searchQuery.toLowerCase().trim();

    if (!search) return true;

    return [
      item.shopName,
      item.type,
      item.shopUsername,
      item.addressLine1,
      item.state,
      item.country,
      item.phone,
    ].some((value) =>
      String(value || "")
        .toLowerCase()
        .includes(search),
    );
  });
  // Refresh subscription status every 30 seconds
  useEffect(() => {
    const refreshSubscription = () => {
      if (document.visibilityState === "visible") {
        fetchPlanAndShop({
          silent: true,
          subscriptionOnly: true,
        });
      }
    };

    const interval = setInterval(refreshSubscription, 30000);

    window.addEventListener("focus", refreshSubscription);
    document.addEventListener("visibilitychange", refreshSubscription);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", refreshSubscription);
      document.removeEventListener("visibilitychange", refreshSubscription);
    };
  }, [fetchPlanAndShop]);
  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (loading || !minLoadingDone) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <ClientLoader />
      </div>
    );
  }

  // --------------------------------------------------
  // ACCESS / PLAN
  // --------------------------------------------------

  if (!canAccessStore) {
    return (
      <div className="min-w-0 space-y-5">
        <PlanComponent
          hasActivePlan={hasActivePlan}
          setHasActivePlan={setHasActivePlan}
        />

        {/* INSTALLMENT PAYMENT */}
        {nextUnpaidInstallment && (
          <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Crown size={19} className="text-amber-600" />
                  <h3 className="font-extrabold text-slate-800">
                    Pending installment
                  </h3>
                </div>

                <p className="mt-2 text-sm text-slate-500">
                  Installment {nextUnpaidInstallment.number} is pending.
                </p>

                {installmentDueDate &&
                  !Number.isNaN(installmentDueDate.getTime()) && (
                    <p className="mt-1 text-xs font-semibold text-slate-500">
                      Due date: {installmentDueDate.toLocaleDateString("en-IN")}
                    </p>
                  )}
              </div>

              <button
                type="button"
                disabled={!canPayInstallment}
                onClick={handleInstallmentPayment}
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                  canPayInstallment
                    ? "bg-amber-500 text-white hover:bg-amber-600"
                    : "cursor-not-allowed bg-slate-200 text-slate-400"
                }`}
              >
                <ShoppingBag size={17} />
                {canPayInstallment
                  ? `Pay Installment ${nextUnpaidInstallment.number}`
                  : "Installment Not Due Yet"}
              </button>
            </div>
          </div>
        )}

        {/* PLAN RENEWAL */}
        {canRenewPlan && (
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Crown size={20} className="text-emerald-700" />
                  <h3 className="font-extrabold text-slate-800">
                    Your subscription has expired
                  </h3>
                </div>

                <p className="mt-2 text-sm text-slate-600">
                  Renew your plan to continue using your online store.
                </p>
              </div>

              <button
                type="button"
                onClick={handlePlanRenewal}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
              >
                <ShoppingBag size={17} />
                Renew Plan / Shop Now
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --------------------------------------------------
  // FORM VIEW
  // --------------------------------------------------

  if (openForm || shopEditFormToggle) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto w-full max-w-[1200px] min-w-0"
      >
        <div className="mb-5 flex  items-start justify-between gap-3">
          <div>
            <div className="mb-1 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.5px] text-[#a18ba6]">
              <Store size={14} />
              Store management
            </div>

            <h1 className="text-xl font-extrabold tracking-tight text-[#49334b] sm:text-2xl">
              {shopEditFormToggle ? "Edit your store" : "Create your store"}
            </h1>

            <p className="mt-1 text-sm leading-6 text-[#817487]">
              {shopEditFormToggle
                ? "Update your business information and store details."
                : "Set up your business profile and launch your online store."}
            </p>
          </div>

          <button
            type="button"
            onClick={closeShopForm}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d1d1d1] bg-white px-3 text-xs font-bold text-[#fc0992] shadow-sm transition hover:bg-[#f7ccf8] hover:text-[#d83291]"
          >
            <X size={16} />
            Close
          </button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#eee4ef] bg-white shadow-[0_8px_35px_rgba(73,51,75,0.05)]">
          <AddShopForm
            setOpenForm={setOpenForm}
            OpenForm={openForm}
            ShopEditFormToggle={shopEditFormToggle}
            setShopEditFormToggle={setShopEditFormToggle}
            SingleShopId={singleShopId}
            setSingleShopId={setSingleShopId}
            selectedShopId={selectedShopId}
            fetchPlanAndShop={fetchPlanAndShop}
          />
        </div>
      </motion.div>
    );
  }

  // --------------------------------------------------
  // MAIN VIEW
  // --------------------------------------------------

  return (
    <div className="mx-auto w-full max-w-[1500px] min-w-0 space-y-5 pb-8">
      {/* ============================================
          PAGE HEADER
      ============================================ */}

      <div className="relative overflow-hidden rounded-md border border-[#eaddea] bg-gradient-to-br from-white via-[#fff7fb] to-[#f4edfa] p-2 shadow-[0_6px_25px_rgba(73,51,75,0.04)] sm:p-3">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#e64b98]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#833c9f]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#edd9e9] bg-white/80 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[1.3px] text-[#a34e85]">
              <Sparkles size={13} />
              Business workspace
            </div>

            <h1 className="text-2xl font-black tracking-tight text-[#49334b] sm:text-3xl">
              My Store
              <span className="text-[#d83291]">.</span>
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#77697e] sm:text-[14px]">
              Manage your business profile, monitor store information and keep
              your online presence up to date.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {/* <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                <CheckCircle2 size={13} />
                {hasActivePlan ? "Active subscription" : "Demo access"}
              </span> */}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold ${subscriptionBadge.className}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {subscriptionBadge.label}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#eadfea] bg-white/80 px-3 py-1.5 text-[10px] font-bold text-[#806d87]">
                <Store size={13} />
                {shops.length} {shops.length === 1 ? "Store" : "Stores"}
              </span>
            </div>
          </div>
          {/* SUBSCRIPTION PLAN SUMMARY */}
          {hasActivePlan && (
            <div className="relative hidden sm:block w-full shrink-0 rounded-xl border border-[#ead7e9] bg-white/90 p-3 shadow-sm sm:ml-auto sm:w-auto sm:min-w-[250px] sm:max-w-[300px]">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#e64b98] to-[#833c9f] text-white shadow-sm">
                  <Crown size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-extrabold uppercase tracking-[1.4px] text-[#a18ba6]">
                    Selected subscription
                  </p>

                  <h3 className="mt-0.5 truncate text-sm font-black text-[#49334b]">
                    {selectedPlanName}
                  </h3>

                  {isInstallmentSubscription ? (
                    <>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold text-[#806d87]">
                          Installments paid
                        </span>

                        <span className="text-[10px] font-extrabold text-[#88459b]">
                          {paidInstallmentCount}/{installmentList.length || 6}
                        </span>
                      </div>

                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#f0e7f2]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#e64b98] to-[#833c9f] transition-all"
                          style={{
                            width: `${
                              (paidInstallmentCount /
                                (installmentList.length || 6)) *
                              100
                            }%`,
                          }}
                        />
                      </div>

                      <p className="mt-2 text-[10px] font-semibold text-[#806d87]">
                        {nextDueInstallment ? (
                          <>
                            Next payment:{" "}
                            <span className="font-extrabold text-amber-600">
                              {formatSubscriptionDate(
                                nextDueInstallment.dueDate,
                              )}
                            </span>
                          </>
                        ) : (
                          <span className="text-emerald-600">
                            All installments paid
                          </span>
                        )}
                      </p>
                    </>
                  ) : (
                    <div className="mt-2">
                      <p className="text-[10px] font-bold text-[#806d87]">
                        Subscription renewal date
                      </p>

                      <p className="mt-0.5 text-xs font-extrabold text-emerald-700">
                        {formatSubscriptionDate(subscriptionEndDate)}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#f0e8f0] pt-2">
                <span className="text-[9px] font-bold uppercase tracking-wide text-[#a092a4]">
                  {isInstallmentSubscription
                    ? "Installment billing"
                    : "Full payment"}
                </span>

                <span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-extrabold text-emerald-700">
                  {subscriptionBadge.label}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ============================================
          EMPTY STATE
      ============================================ */}

      {shops.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative flex min-h-[350px] flex-wrap items-center justify-center overflow-hidden rounded-md border border-dashed border-[#e8d9e9] bg-white px-2 py-2 text-center sm:min-h-[420px]"
        >
          <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#e64b98]/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[#833c9f]/10 blur-3xl" />

          <div className="relative mb-3 w-full max-w-[280px] sm:max-w-[340px]">
            <Lottie
              animationData={shopAnime}
              loop
              autoplay
              className="h-auto w-full"
            />
          </div>

          <div className="relative max-w-lg">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0f7] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#c13d91]">
              <Sparkles size={12} />
              Your business starts here
            </span>

            <h2 className="mt-4 text-xl font-black tracking-tight text-[#49334b] sm:text-2xl">
              Launch your first online store
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#827487]">
              Create your business profile, showcase your products and start
              building your online presence with OnlineShop4U.
            </p>

            <button
              type="button"
              onClick={handleCreateShop}
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#e64b98] to-[#833c9f] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#d83291]/20 transition hover:-translate-y-1 hover:shadow-xl active:scale-95"
            >
              <Plus size={18} />
              Create my first store
              <ArrowUpRight size={16} />
            </button>

            <p className="mt-4 text-[11px] font-medium text-[#a397a8]">
              Simple setup · No coding required
            </p>
          </div>
        </motion.div>
      )}

      {/* ============================================
          SEARCH EMPTY STATE
      ============================================ */}

      {shops.length > 0 && filteredShops.length === 0 && (
        <div className="rounded-2xl border border-[#eee5ef] bg-white px-5 py-12 text-center">
          <Search className="mx-auto text-[#b49db8]" size={30} />
          <h3 className="mt-3 text-base font-extrabold text-[#49334b]">
            No stores found
          </h3>
          <p className="mt-1 text-sm text-[#938397]">
            Try another search term.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 text-xs font-bold text-[#c13d91] hover:underline"
          >
            Clear search
          </button>
        </div>
      )}

      {/* ============================================
          STORE CARDS
      ============================================ */}

      {filteredShops.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {filteredShops.map((data, index) => (
            <motion.article
              key={data._id || index}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: Math.min(index * 0.06, 0.3),
              }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#d4d4d4] bg-white shadow-[0_5px_25px_rgba(73,51,75,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#e3c4dc] hover:shadow-[0_14px_35px_rgba(73,51,75,0.09)]"
            >
              {/* Card top accent */}
              {/* <div className="h-1 bg-gradient-to-r from-[#e64b98] via-[#bd3b9c] to-[#833c9f]" /> */}

              <div className="flex flex-1 flex-col p-2 sm:p-3">
                {/* Shop identity */}
                <div className="flex min-w-0 items-start gap-3 relative">
                  <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#cccccc] bg-gradient-to-br from-[#fff5fa] to-[#f5eff9] p-2">
                    {data.logo?.url ? (
                      <img
                        src={data.logo.url}
                        alt={`${data.shopName || "Store"} logo`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <Store size={28} className="text-[#b57da7]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 absolute top-1 right-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide ${subscriptionBadge.className}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {subscriptionBadge.label}
                      </span>
                    </div>

                    <h3 className="mt-2 break-words text-base font-extrabold leading-6 text-[#49334b] sm:text-2xl">
                      {data.shopName || "Untitled store"}
                    </h3>

                    <p className="mt-0.5 text-xs sm:text-md font-semibold text-[#a34e85]">
                      {data.type || "Business"}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <div className="mt-5">
                  <div className="mb-1.5 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#757575]">
                    <FileText size={13} />
                    Store description
                  </div>

                  <p className="min-h-[42px] break-words text-[14px] leading-6 text-[#262129]">
                    {data.description
                      ? data.description.length > 110
                        ? `${data.description.slice(0, 110)}...`
                        : data.description
                      : "No store description has been added yet."}
                  </p>

                  {data.description?.length > 110 && (
                    <button
                      type="button"
                      onClick={() => setFullDescription(data.description)}
                      className="mt-1 inline-flex items-center gap-1 text-[11px] font-extrabold text-[#c13d91] transition hover:text-[#833c9f]"
                    >
                      Read full description
                      <ChevronRight size={13} />
                    </button>
                  )}
                </div>

                {/* Location */}
                <div className="mt-2 rounded-xl bg-[#faf7fb] p-1">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-[#bd599b]"
                    />

                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9c8aa1]">
                        Business address
                      </p>

                      <p className="mt-1 break-words text-sm font-semibold leading-5 text-[#2e2731]">
                        {[
                          data.addressLine1,
                          data.state,
                          data.country,
                          data.pincode,
                        ]
                          .filter(Boolean)
                          .join(", ") || "Address not provided"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-1 flex items-start gap-2 border-t border-[#eee5ef] pt-3">
                    <Phone size={14} className="shrink-0 text-[#bd599b]" />
                    {/* <span className="break-all text-xs font-bold text-[#5f5266]">
                      {data.phone || "Phone not provided"}
                    </span> */}

                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#9c8aa1]">
                        Phone
                      </p>

                      {data.phone || "Phone not provided"}
                    </div>
                  </div>
                </div>

                {/* Store statistics */}
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2 rounded-sm border border-[#cccccc] bg-white p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5eafa] text-[#88459b]">
                      <Layers size={16} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-lg font-black leading-5 text-[#49334b]">
                        {category?.length || 0}
                      </p>
                      <p className="mt-1 truncate text-[9px] font-bold uppercase tracking-wide text-[#a092a4]">
                        Categories
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2  rounded-sm border border-[#cccccc] bg-white p-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fff0f6] text-[#c13d91]">
                      <Package size={16} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-lg font-black leading-5 text-[#49334b]">
                        {items?.length || 0}
                      </p>
                      <p className="mt-1 truncate text-[9px] font-bold uppercase tracking-wide text-[#a092a4]">
                        Products
                      </p>
                    </div>
                  </div>
                </div>

                {/* Shop URL */}
                {data.shopUsername && (
                  <div className="mt-4 flex min-w-0 items-center gap-2 rounded-lg border border-dashed border-[#e9dce9] px-3 py-2">
                    <Globe size={13} className="shrink-0 text-[#a58ba8]" />
                    <span className="min-w-0 flex-1 truncate text-[13px] font-semibold text-[#7f5c8a]">
                      {data.customDomain || data.shopUsername}
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-1 grid grid-cols-2 gap-2 border-t border-[#f0e8f0] pt-1">
                  <button
                    type="button"
                    onClick={() => handleEditShop(data)}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#c0c0c0] bg-white px-3 text-xs font-extrabold text-[#765c7d] transition hover:border-[#d8a5c8] hover:bg-[#fff2f8] hover:text-[#c13d91] active:scale-95"
                  >
                    <Pencil size={14} />
                    Edit store
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setDeleteShopId(data._id);
                      setDeletePopupToggle(true);
                    }}
                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-rose-300 bg-rose-50/60 px-3 text-xs font-extrabold text-rose-500 transition hover:border-rose-400 hover:bg-rose-100 active:scale-95"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* ============================================
          FULL DESCRIPTION MODAL
      ============================================ */}

      <AnimatePresence>
        {fullDescription && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullDescription(null)}
            className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#241629]/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#eee3ef] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#f0e8f0] bg-gradient-to-r from-[#fff3f8] to-[#f6eff9] px-5 py-4">
                <div>
                  <h3 className="text-base font-extrabold text-[#49334b]">
                    Store description
                  </h3>
                  <p className="mt-1 text-[10px] text-[#9b8a9f]">
                    Complete business information
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setFullDescription(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#8e7b94] shadow-sm transition hover:text-rose-500"
                  aria-label="Close description"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="max-h-[65vh] overflow-y-auto p-5">
                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-[#65566b]">
                  {fullDescription}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================================
          DELETE CONFIRMATION
      ============================================ */}

      <AnimatePresence>
        {deletePopupToggle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeletePopupToggle(false)}
            className="fixed inset-0 z-[10001] flex items-center justify-center bg-[#241629]/55 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-2xl"
            >
              <div className="p-6 text-center sm:p-7">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
                  <AlertTriangle size={28} />
                </div>

                <h3 className="mt-4 text-xl font-black text-[#49334b]">
                  Delete this store?
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#7d7081]">
                  Are you sure you want to permanently delete this store?
                  Related categories, products, orders, customers and business
                  information may also be affected.
                </p>

                <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[11px] font-bold leading-5 text-rose-600">
                  This action cannot be undone. Make sure you have backed up any
                  important business information.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeletePopupToggle(false)}
                    className="min-h-11 rounded-xl border border-[#e9e0eb] bg-white px-4 text-xs font-extrabold text-[#76677a] transition hover:bg-[#faf7fb]"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleShopDelete}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-4 text-xs font-extrabold text-white shadow-md shadow-rose-200 transition hover:-translate-y-0.5 active:scale-95"
                  >
                    <Trash2 size={15} />
                    Delete store
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --------------------------------------------------
// REUSABLE STAT CARD
// --------------------------------------------------

const StatCard = ({ icon: Icon, label, value, color }) => {
  const styles = {
    pink: "bg-[#fff0f7] text-[#c13d91]",
    purple: "bg-[#f3eafb] text-[#88459b]",
    blue: "bg-[#edf4ff] text-[#4678c8]",
    green: "bg-[#eaf8ef] text-[#328b56]",
  };

  return (
    <div className="flex min-w-0 items-center gap-3 rounded-md border border-gray-300 bg-white p-3 shadow-[0_4px_18px_rgba(73,51,75,0.035)] sm:p-4">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles[color]}`}
      >
        <Icon size={19} />
      </div>

      <div className="min-w-0">
        <p className="truncate text-[10px] font-bold uppercase tracking-wide text-[#a092a4] sm:text-[11px]">
          {label}
        </p>
        <p className="mt-1 truncate text-lg font-black leading-5 text-[#49334b] sm:text-xl">
          {value}
        </p>
      </div>
    </div>
  );
};

export default Shop_Content;

import React, { useCallback, useContext, useEffect, useState } from "react";

import axios from "axios";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

import { AppContext } from "../../../../../Context/Global_Context";

import {
  ChartNoAxesCombined,
  Activity,
  Users,
  Eye,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Save,
  ExternalLink,
  ShieldCheck,
  Info,
  EyeOff,
  Radio,
  ArrowUpRight,
  Globe,
  MousePointerClick,
  BarChart3,
  Sparkles,
  CircleHelp,
  ChevronRight,
  LoaderCircle,
  Zap,
} from "lucide-react";

const GA4_REGEX = /^G-[A-Z0-9]+$/i;

const COLORS = {
  primary: "#C04498",
  primaryDark: "#A52F80",
  primarySoft: "#F9EAF5",
  purple: "#8B5CF6",
  orange: "#F97316",
  orangeSoft: "#FFF3E9",
  green: "#10B981",
  greenSoft: "#ECFDF5",
  background: "#FCF9FC",
  text: "#30243A",
  muted: "#91879A",
  border: "#F0E8F0",
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const GoogleAnalytics = () => {
  const { backendUrl } = useContext(AppContext);

  const [measurementId, setMeasurementId] = useState("");
  const [enabled, setEnabled] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [showId, setShowId] = useState(false);

  const getHeaders = useCallback(
    () => ({
      Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      "Content-Type": "application/json",
    }),
    [],
  );

  // -----------------------------------------
  // FETCH SETTINGS
  // -----------------------------------------

  const fetchSettings = useCallback(
    async (isRefresh = false) => {
      try {
        if (isRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        const { data } = await axios.get(
          `${backendUrl}/api/analytics/settings`,
          {
            headers: getHeaders(),
            withCredentials: true,
          },
        );

        if (data?.success) {
          setMeasurementId(data.settings?.googleAnalyticsId || "");

          setEnabled(Boolean(data.settings?.googleAnalyticsEnabled));
        }
      } catch (error) {
        console.error("GA4 settings error:", error);

        toast.error(
          error.response?.data?.message || "Unable to load analytics settings.",
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [backendUrl, getHeaders],
  );

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  // -----------------------------------------
  // SAVE SETTINGS
  // -----------------------------------------

  const handleSave = async () => {
    const id = measurementId.trim().toUpperCase();

    if (enabled && !GA4_REGEX.test(id)) {
      toast.error("Enter a valid GA4 Measurement ID.");
      return;
    }

    if (id && !GA4_REGEX.test(id)) {
      toast.error("Invalid GA4 Measurement ID.");
      return;
    }

    try {
      setSaving(true);

      const { data } = await axios.put(
        `${backendUrl}/api/analytics/settings`,
        {
          googleAnalyticsId: id,
          googleAnalyticsEnabled: enabled,
        },
        {
          headers: getHeaders(),
          withCredentials: true,
        },
      );

      if (data?.success) {
        setMeasurementId(data.settings?.googleAnalyticsId || "");

        setEnabled(Boolean(data.settings?.googleAnalyticsEnabled));

        toast.success(data.message || "Analytics settings saved.");
      }
    } catch (error) {
      console.error("GA4 save error:", error);

      toast.error(
        error.response?.data?.message || "Failed to save analytics settings.",
      );
    } finally {
      setSaving(false);
    }
  };

  const isConnected = enabled && GA4_REGEX.test(measurementId.trim());

  // -----------------------------------------
  // LOADING
  // -----------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-[#FCF9FC]">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F9EAF5]">
            <LoaderCircle size={28} className="animate-spin text-[#C04498]" />
          </div>

          <p className="mt-4 text-sm font-semibold text-[#817487]">
            Loading analytics workspace...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCF9FC] px-2 py-2 sm:px-2 lg:px-2">
      <div className="mx-auto max-w-7xl">
        {/* ================================== */}
        {/* HEADER */}
        {/* ================================== */}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mb-3 p-2"
        >
          <motion.div
            variants={fadeUp}
            className="flex flex-col justify-between gap-4 md:flex-row md:items-center"
          >
            <div className="flex items-center gap-3">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#d6d6d6] bg-white shadow-lg">
                <ChartNoAxesCombined size={27} className="text-[#C04498]" />

                <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-orange-500" />
              </div>

              <div>
                <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-[#A69BAA]">
                  Workspace
                  <ChevronRight size={13} />
                  <span className="text-[#C04498]">Marketing & Analytics</span>
                </div>

                <h1 className="text-2xl font-extrabold tracking-tight text-[#30243A] sm:text-3xl">
                  Google Analytics
                </h1>

                <p className="mt-1 text-sm text-[#91879A]">
                  Understand your storefront traffic and customer activity.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fetchSettings(true)}
                disabled={refreshing}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#F0E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#65596D] shadow-sm transition hover:border-[#E8C5DD] hover:text-[#C04498] disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh
              </button>

              <a
                href="https://analytics.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 rounded-sm bg-[#C04498] px-4 py-3 text-sm font-bold text-white shadow-md shadow-pink-100 transition hover:bg-[#A52F80] sm:inline-flex"
              >
                Open GA4
                <ExternalLink size={15} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* ================================== */}
        {/* CONNECTION HERO */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative mb-6 overflow-hidden rounded-3xl border border-[#F1E5F0] bg-white shadow-sm"
        >
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#F9EAF5] opacity-70 blur-3xl" />
          <div className="absolute -bottom-28 right-48 h-56 w-56 rounded-full bg-[#FFF1E5] opacity-70 blur-3xl" />

          <div className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_300px] lg:items-center">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F9EAF5] px-3 py-1.5 text-xs font-bold text-[#B23B8C]">
                  <Sparkles size={13} />
                  ANALYTICS WORKSPACE
                </span>

                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${
                    isConnected
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isConnected
                        ? "animate-pulse bg-emerald-500"
                        : "bg-amber-500"
                    }`}
                  />
                  {isConnected ? "Tracking Enabled" : "Setup Required"}
                </span>
              </div>

              <h2 className="max-w-xl text-2xl font-extrabold leading-tight text-[#30243A] sm:text-3xl">
                Make smarter decisions with
                <span className="text-[#C04498]"> store insights.</span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#91879A]">
                Connect your Google Analytics 4 property to monitor visitors,
                understand customer journeys and measure your storefront
                performance.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="https://analytics.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#30243A] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#4A3854]"
                >
                  View Analytics Reports
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="https://support.google.com/analytics/answer/9304153"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#F0E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#65596D] transition hover:border-[#E8C5DD] hover:text-[#C04498]"
                >
                  Setup Guide
                  <CircleHelp size={16} />
                </a>
              </div>
            </div>

            {/* Animated visual */}
            <div className="relative flex min-h-[190px] items-center justify-center">
              <div className="relative flex h-48 w-48 items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-1 rounded-full border border-dashed border-[#E9C7DF]"
                />

                <motion.div
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute h-36 w-36 rounded-full bg-gradient-to-br from-[#F9EAF5] to-[#FFF0E5]"
                />

                <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-[28px] border border-white bg-white shadow-xl shadow-pink-100">
                  <ChartNoAxesCombined size={43} className="text-[#C04498]" />
                </div>

                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                  className="absolute right-3 top-5 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-orange-500 shadow-lg"
                >
                  <Activity size={20} />
                </motion.div>

                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                  }}
                  className="absolute bottom-5 left-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-500 shadow-lg"
                >
                  <Radio size={20} />
                </motion.div>

                <span className="absolute right-5 bottom-8 h-3 w-3 rounded-full bg-[#C04498]" />
                <span className="absolute left-8 top-6 h-2 w-2 rounded-full bg-orange-400" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================================== */}
        {/* ANALYTICS OVERVIEW */}
        {/* ================================== */}

        {/* <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {[
            {
              label: "Total Visitors",
              value: "—",
              description: "Requires GA4 Data API",
              icon: Users,
              color: "#C04498",
              bg: "#F9EAF5",
            },
            {
              label: "Page Views",
              value: "—",
              description: "Requires GA4 Data API",
              icon: Eye,
              color: "#8B5CF6",
              bg: "#F1ECFF",
            },
            {
              label: "Store Sessions",
              value: "—",
              description: "Requires GA4 Data API",
              icon: Activity,
              color: "#0D9488",
              bg: "#E8FAF6",
            },
            {
              label: "Purchases",
              value: "—",
              description: "Requires ecommerce reporting",
              icon: ShoppingBag,
              color: "#F97316",
              bg: "#FFF1E5",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-[#F0E8F0] bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ background: item.bg, color: item.color }}
                  >
                    <Icon size={21} />
                  </div>

                  <span className="rounded-lg bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-400">
                    API REQUIRED
                  </span>
                </div>

                <p className="mt-5 text-sm font-semibold text-[#91879A]">
                  {item.label}
                </p>

                <h3 className="mt-1 text-3xl font-extrabold text-[#30243A]">
                  {item.value}
                </h3>

                <p className="mt-2 text-xs text-[#A69BAA]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div> */}

        {/* ================================== */}
        {/* MAIN CONTENT */}
        {/* ================================== */}

        <div className="grid items-start gap-6 xl:grid-cols-[1.5fr_0.85fr]">
          {/* SETTINGS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="overflow-hidden rounded-2xl border border-[#F0E8F0] bg-white shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3EDF3] px-5 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1E5] text-orange-500">
                  <ChartNoAxesCombined size={22} />
                </div>

                <div>
                  <h2 className="font-extrabold text-[#30243A]">
                    GA4 Configuration
                  </h2>
                  <p className="mt-1 text-xs text-[#A69BAA]">
                    Connect your Google Analytics property
                  </p>
                </div>
              </div>

              <span
                className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                  isConnected
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {isConnected ? "Connected" : "Disconnected"}
              </span>
            </div>

            <div className="space-y-6 p-5 sm:p-7">
              {/* Measurement ID */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label
                    htmlFor="ga4-measurement-id"
                    className="text-sm font-bold text-[#51445A]"
                  >
                    GA4 Measurement ID
                  </label>

                  <span className="text-[11px] font-semibold text-[#A69BAA]">
                    REQUIRED
                  </span>
                </div>

                <div className="relative">
                  <input
                    id="ga4-measurement-id"
                    type={showId ? "text" : "password"}
                    value={measurementId}
                    onChange={(e) =>
                      setMeasurementId(e.target.value.toUpperCase())
                    }
                    placeholder="G-XXXXXXXXXX"
                    maxLength={30}
                    autoComplete="off"
                    className="h-13 w-full rounded-sm border border-[#c7c7c7] bg-[#FFFDFF] px-4 py-3.5 pr-12 text-sm font-bold tracking-wide text-[#51445A] outline-none transition placeholder:font-normal placeholder:tracking-normal focus:border-[#C04498] focus:ring-4 focus:ring-[#F9EAF5]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowId((prev) => !prev)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A69BAA] transition hover:text-[#C04498]"
                  >
                    {showId ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                </div>

                <p className="mt-2 text-xs text-[#A69BAA]">
                  Find your ID in Google Analytics → Admin → Data Streams → Web.
                </p>
              </div>

              {/* Enable toggle */}
              <div className="rounded-2xl border border-[#F2E7EF] bg-gradient-to-r from-[#FFF8FC] to-[#FFF9F3] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#C04498] shadow-sm">
                      <Zap size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-extrabold text-[#51445A]">
                        Enable storefront tracking
                      </h3>

                      <p className="mt-1 max-w-lg text-xs leading-6 text-[#91879A]">
                        Allow your storefront to send page-view events to your
                        connected GA4 property.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    onClick={() => setEnabled((prev) => !prev)}
                    className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${
                      enabled ? "bg-emerald-500" : "bg-slate-300"
                    }`}
                  >
                    <motion.span
                      animate={{ x: enabled ? 20 : 3 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                      className="absolute left-0 top-1 h-5 w-5 rounded-full bg-white shadow-md"
                    />
                  </button>
                </div>
              </div>

              {/* Connection message */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={isConnected ? "connected" : "disconnected"}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`overflow-hidden rounded-xl border p-4 ${
                    isConnected
                      ? "border-emerald-100 bg-emerald-50/70"
                      : "border-amber-100 bg-amber-50/70"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isConnected ? (
                      <ShieldCheck
                        size={21}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />
                    ) : (
                      <Info
                        size={21}
                        className="mt-0.5 shrink-0 text-amber-600"
                      />
                    )}

                    <div>
                      <h4 className="text-sm font-bold text-[#51445A]">
                        {isConnected
                          ? "Tracking is enabled"
                          : "Complete your GA4 setup"}
                      </h4>

                      <p className="mt-1 text-xs leading-6 text-[#91879A]">
                        {isConnected
                          ? "Your storefront is configured to send page-view events. Check the GA4 Realtime report to verify incoming traffic."
                          : "Enter a valid Measurement ID, enable tracking and save your settings to start storefront tracking."}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Save button */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#F3EDF3] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#A69BAA]">
                  Changes apply to your storefront after saving.
                </p>

                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-[#C04498] to-[#A52F80] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-pink-100 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <LoaderCircle size={18} className="animate-spin" />
                  ) : (
                    <Save size={18} />
                  )}

                  {saving ? "Saving..." : "Save Analytics Settings"}
                </button>
              </div>
            </div>
          </motion.div>

          {/* TRACKING MONITOR */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="overflow-hidden rounded-2xl border border-[#F0E8F0] bg-white shadow-sm"
          >
            <div className="border-b border-[#F3EDF3] px-5 py-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-extrabold text-[#30243A]">
                    Tracking Monitor
                  </h2>
                  <p className="mt-1 text-xs text-[#A69BAA]">
                    Storefront connection status
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F9EAF5] text-[#C04498]">
                  <Activity size={21} />
                </div>
              </div>
            </div>

            <div className="p-5">
              {/* Animated status */}
              <div className="rounded-2xl bg-[#FCF8FC] p-5 text-center">
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                  {isConnected && (
                    <>
                      <motion.div
                        animate={{
                          scale: [1, 1.55],
                          opacity: [0.5, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                        }}
                        className="absolute inset-2 rounded-full border-2 border-emerald-400"
                      />

                      <motion.div
                        animate={{
                          scale: [1, 1.35],
                          opacity: [0.35, 0],
                        }}
                        transition={{
                          duration: 2,
                          delay: 0.6,
                          repeat: Infinity,
                        }}
                        className="absolute inset-2 rounded-full border border-emerald-300"
                      />
                    </>
                  )}

                  <div
                    className={`relative flex h-16 w-16 items-center justify-center rounded-2xl ${
                      isConnected
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    {isConnected ? (
                      <Radio size={29} />
                    ) : (
                      <AlertCircle size={29} />
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-base font-extrabold text-[#30243A]">
                  {isConnected ? "Ready to Track" : "Waiting for Setup"}
                </h3>

                <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-[#91879A]">
                  {isConnected
                    ? "Your storefront tracking configuration is enabled."
                    : "Connect your GA4 Measurement ID to activate tracking."}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#65596D] shadow-sm">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isConnected
                        ? "animate-pulse bg-emerald-500"
                        : "bg-amber-500"
                    }`}
                  />
                  {isConnected ? "Configuration Active" : "Not Configured"}
                </div>
              </div>

              {/* Steps */}
              <div className="mt-6">
                <h3 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-[#A69BAA]">
                  Tracking checklist
                </h3>

                {[
                  {
                    label: "Measurement ID added",
                    detail: measurementId
                      ? measurementId
                      : "Waiting for Measurement ID",
                    complete: GA4_REGEX.test(measurementId.trim()),
                  },
                  {
                    label: "Tracking enabled",
                    detail: enabled
                      ? "Enabled in settings"
                      : "Currently disabled",
                    complete: enabled,
                  },
                  {
                    label: "Settings saved",
                    detail: "Stored in your shop configuration",
                    complete: isConnected,
                  },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className="relative flex gap-3 pb-5 last:pb-0"
                  >
                    {index !== 2 && (
                      <div className="absolute left-[11px] top-6 h-full w-px bg-[#EEE6EE]" />
                    )}

                    <div
                      className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                        item.complete
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {item.complete ? (
                        <CheckCircle2 size={15} />
                      ) : (
                        <span className="text-[10px] font-bold">
                          {index + 1}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#51445A]">
                        {item.label}
                      </p>
                      <p className="mt-1 break-all text-[11px] text-[#A69BAA]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="https://analytics.google.com/analytics/web/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#EDE5ED] bg-white px-4 py-3 text-xs font-bold text-[#C04498] transition hover:bg-[#FDF5FB]"
              >
                Check GA4 Realtime
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* ================================== */}
        {/* HOW IT WORKS */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 rounded-2xl border border-[#F0E8F0] bg-white p-5 shadow-sm sm:p-7"
        >
          <div className="mb-6">
            <h2 className="text-lg font-extrabold text-[#30243A]">
              How your store tracking works
            </h2>
            <p className="mt-1 text-sm text-[#91879A]">
              Follow the data flow from your storefront to Google Analytics.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Globe,
                title: "Customer visits",
                description: "A customer opens your OnlineShop4U storefront.",
                color: "#C04498",
                bg: "#F9EAF5",
              },
              {
                icon: MousePointerClick,
                title: "GA4 collects events",
                description:
                  "Your storefront tracker sends page-view events using your Measurement ID.",
                color: "#F97316",
                bg: "#FFF1E5",
              },
              {
                icon: BarChart3,
                title: "View your reports",
                description:
                  "Google Analytics processes events and displays reports in your GA4 property.",
                color: "#0D9488",
                bg: "#E8FAF6",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -4 }}
                  className="relative rounded-2xl border border-[#F2EDF2] bg-[#FFFDFF] p-5"
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                      background: item.bg,
                      color: item.color,
                    }}
                  >
                    <Icon size={21} />
                  </div>

                  <span className="absolute right-5 top-5 text-xs font-extrabold text-[#D9CFD9]">
                    0{index + 1}
                  </span>

                  <h3 className="text-sm font-extrabold text-[#51445A]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-[#91879A]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ================================== */}
        {/* FOOTER NOTICE */}
        {/* ================================== */}

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#F0E8F0] bg-white p-4">
          <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#C04498]" />

          <p className="text-xs leading-6 text-[#91879A]">
            Analytics settings are stored against your shop. Actual visitor
            counts, sessions, revenue and conversion reports require the Google
            Analytics Data API integration. Tracking also depends on your
            storefront tracker, visitor consent requirements and Google
            Analytics processing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GoogleAnalytics;

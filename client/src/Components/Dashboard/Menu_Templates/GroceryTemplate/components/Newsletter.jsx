import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  ArrowRight,
  Send,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Loader2,
} from "lucide-react";

const Newsletter = ({
  DynamicStyling,
  onSubscribe,
  title = "Stay in the Loop",
  subtitle = "Get exclusive offers, new arrivals and shopping updates delivered straight to your inbox.",
}) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const reduceMotion = useReducedMotion();

  const primaryColor =
    DynamicStyling?.topNavbar?.navbarStyle?.primary ||
    DynamicStyling?.primary ||
    "#087443";

  const handleSubmit = async (e) => {
    e.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setStatus("error");
      setMessage("Please enter your email address.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    if (typeof onSubscribe !== "function") {
      setStatus("error");
      setMessage("Subscription service is currently unavailable.");
      return;
    }

    try {
      setStatus("loading");
      setMessage("");

      const response = await onSubscribe(normalizedEmail);

      if (response?.success === false) {
        throw new Error(
          response.message || "Unable to subscribe. Please try again.",
        );
      }

      setStatus("success");
      setMessage(response?.message || "You're successfully subscribed!");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      className="relative isolate w-full overflow-hidden px-3 py-8 sm:px-5 sm:py-10 lg:px-8"
      aria-labelledby="newsletter-heading"
    >
      {/* Background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(115deg, ${primaryColor}0D, #f7faf7 50%, ${primaryColor}12)`,
        }}
      />

      <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-emerald-100/60 blur-[80px]" />

      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 25,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="relative mx-auto max-w-[1440px]"
      >
        <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/80 px-4 py-7 shadow-[0_10px_35px_rgba(15,23,42,0.045)] backdrop-blur-xl sm:px-8 sm:py-9 lg:px-12">
          {/* Decorative circles */}
          <div
            className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full opacity-[0.07]"
            style={{ backgroundColor: primaryColor }}
          />

          <div className="relative grid items-center gap-6 md:grid-cols-[1fr_1.1fr] md:gap-10">
            {/* Left content */}
            <div className="flex items-start gap-3 sm:gap-4">
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl sm:h-14 sm:w-14"
                style={{
                  backgroundColor: `${primaryColor}12`,
                  color: primaryColor,
                }}
              >
                <Mail size={25} strokeWidth={1.7} />
              </motion.div>

              <div className="min-w-0">
                <div
                  className="mb-1.5 inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] sm:text-[10px]"
                  style={{ color: primaryColor }}
                >
                  <Sparkles size={12} />
                  Newsletter
                </div>

                <h2
                  id="newsletter-heading"
                  className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl lg:text-3xl"
                >
                  {title}
                </h2>

                <p className="mt-1.5 max-w-md text-[11px] leading-5 text-slate-500 sm:text-xs sm:leading-6">
                  {subtitle}
                </p>
              </div>
            </div>

            {/* Right subscription form */}
            <div className="w-full">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-2 sm:flex-row sm:items-center"
              >
                <div className="relative min-w-0 flex-1">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== "loading") {
                        setStatus("idle");
                        setMessage("");
                      }
                    }}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    aria-label="Email address"
                    aria-invalid={status === "error"}
                    disabled={status === "loading"}
                    required
                    className="h-12 w-full rounded-sm border !border-slate-300 bg-white pl-11 pr-4 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:!border-emerald-600 focus:ring-4 focus:ring-emerald-500/10 disabled:opacity-60 sm:h-[50px] sm:text-sm"
                  />
                </div>

                <motion.button
                  whileHover={reduceMotion ? undefined : { scale: 1.025 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-sm px-6 text-xs font-bold text-white shadow-md transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:h-[50px] sm:text-sm"
                  style={{
                    backgroundColor: primaryColor,
                  }}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Subscribing...
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight size={16} />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Feedback */}
              <div
                aria-live="polite"
                aria-atomic="true"
                className="mt-2 min-h-[20px]"
              >
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700"
                  >
                    <CheckCircle2 size={14} />
                    {message}
                  </motion.p>
                )}

                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] font-semibold text-red-600"
                  >
                    {message}
                  </motion.p>
                )}
              </div>

              {/* Privacy message */}
              <div className="mt-1 flex items-center gap-1.5 text-[9px] text-slate-400 sm:text-[10px]">
                <ShieldCheck size={13} />
                Your email is safe. No spam, unsubscribe anytime.
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Newsletter;

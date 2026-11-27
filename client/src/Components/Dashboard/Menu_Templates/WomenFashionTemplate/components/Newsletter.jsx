import React, { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useFashionTheme } from "../FashionTheme";

const Newsletter = ({
  DynamicStyling,
  onSubscribe,
  title = "A little note from us",
  subtitle = "New arrivals, styling inspiration and exclusive offers — delivered with love.",
}) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const reduceMotion = useReducedMotion();
  const headingId = useId();

  // Fashion theme colors
  const fashionTheme = useFashionTheme();

  const primaryColor =
    fashionTheme?.primary || DynamicStyling?.primary || "#B84C68";

  const primaryHover = fashionTheme?.primaryHover || "#963B55";

  const pageBackground = fashionTheme?.pageBackground || "#FFF5F7";

  const borderColor = fashionTheme?.border || "#F2DCE3";

  const textColor = fashionTheme?.text || "#272126";

  const mutedColor = fashionTheme?.muted || "#8A6D78";

  const surfaceSoft = fashionTheme?.surfaceSoft || "#FCE7EC";

  const handleSubmit = async (event) => {
    event.preventDefault();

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
      setMessage("Our subscription service is unavailable right now.");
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
      setMessage(response?.message || "You're on the list. Welcome!");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      aria-labelledby={headingId}
      className="w-full px-2 py-3 sm:px-2 sm:py-3 lg:px-4"
      style={{ backgroundColor: pageBackground }}
    >
      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mx-auto max-w-[1440px]"
      >
        <div
          className="relative isolate overflow-hidden rounded-[24px] border bg-white px-5 py-7 sm:rounded-[32px] sm:px-8 sm:py-10 lg:px-14 lg:py-12"
          style={{
            borderColor,
            boxShadow: "0 18px 55px rgba(184, 76, 104, 0.07)",
          }}
        >
          {/* Soft fashion background */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full blur-3xl"
            style={{
              backgroundColor: surfaceSoft,
              opacity: 0.8,
            }}
          />

          <div
            className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-64 w-64 rounded-full blur-3xl"
            style={{
              backgroundColor: "#F9E1E8",
              opacity: 0.55,
            }}
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            {/* Editorial content */}
            <div className="flex items-start gap-4 sm:gap-5">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full sm:h-14 sm:w-14"
                style={{
                  backgroundColor: surfaceSoft,
                  color: primaryColor,
                }}
              >
                <Mail size={23} strokeWidth={1.6} />
              </div>

              <div className="min-w-0">
                <div
                  className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: primaryColor }}
                >
                  <Sparkles size={12} strokeWidth={1.8} />
                  The Style Edit
                </div>

                <h2
                  id={headingId}
                  className="max-w-xl text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl lg:text-4xl"
                  style={{
                    color: textColor,
                    fontFamily: "Georgia, 'Times New Roman', serif",
                  }}
                >
                  {title}
                </h2>

                <p
                  className="mt-3 max-w-md text-sm leading-6 sm:text-[15px]"
                  style={{ color: mutedColor }}
                >
                  {subtitle}
                </p>

                <div
                  className="mt-5 hidden h-px w-16 sm:block"
                  style={{ backgroundColor: primaryColor }}
                />
              </div>
            </div>

            {/* Subscription form */}
            <div className="min-w-0">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <div className="relative min-w-0 flex-1">
                  <Mail
                    size={17}
                    strokeWidth={1.7}
                    className="absolute left-4 top-1/2 -translate-y-1/2"
                    style={{ color: mutedColor }}
                  />

                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);

                      if (status !== "loading") {
                        setStatus("idle");
                        setMessage("");
                      }
                    }}
                    placeholder="Your email address"
                    autoComplete="email"
                    aria-label="Email address"
                    aria-invalid={status === "error"}
                    aria-describedby={`${headingId}-feedback`}
                    disabled={status === "loading"}
                    required
                    className="h-13 w-full rounded-full border !border-gray-400 bg-white pl-11 pr-5 text-sm outline-none transition-all placeholder:opacity-70 focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{
                      borderColor: status === "error" ? "#DC2626" : borderColor,
                      color: textColor,
                      "--tw-ring-color": `${primaryColor}20`,
                    }}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={reduceMotion ? undefined : { y: -1 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  disabled={status === "loading"}
                  className="group inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:px-7"
                  style={{
                    backgroundColor: primaryColor,
                  }}
                  onMouseEnter={(event) => {
                    if (status !== "loading") {
                      event.currentTarget.style.backgroundColor = primaryHover;
                    }
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.backgroundColor = primaryColor;
                  }}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Joining...
                    </>
                  ) : (
                    <>
                      Join the list
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Status feedback */}
              <div
                id={`${headingId}-feedback`}
                aria-live="polite"
                aria-atomic="true"
                className="mt-3 min-h-5"
              >
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-xs font-medium"
                    style={{ color: primaryColor }}
                  >
                    <CheckCircle2 size={15} />
                    {message}
                  </motion.p>
                )}

                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-medium text-red-600"
                  >
                    {message}
                  </motion.p>
                )}
              </div>

              {/* Privacy note */}
              <div
                className="mt-2 flex items-center gap-1.5 text-[10px] sm:text-xs"
                style={{ color: mutedColor }}
              >
                <ShieldCheck size={14} strokeWidth={1.7} />
                <span>No spam, just style. Unsubscribe whenever you like.</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Newsletter;

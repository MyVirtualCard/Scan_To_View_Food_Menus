import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export default function MobileStepsCarousel({ steps }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  // Automatically change steps
  useEffect(() => {
    if (steps.length <= 1 || paused) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % steps.length);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [steps.length, paused]);

  // Reset when steps change
  useEffect(() => {
    setActive(0);
  }, [steps.length]);

  const changeStep = (direction) => {
    setActive((current) => (current + direction + steps.length) % steps.length);
  };

  const handleDragEnd = (_, info) => {
    const distance = info.offset.x;
    const velocity = info.velocity.x;

    if (distance < -40 || velocity < -350) {
      changeStep(1);
    } else if (distance > 40 || velocity > 350) {
      changeStep(-1);
    }

    setPaused(false);
  };

  const step = steps[active];
  const StepIcon = step.icon;

  return (
    <div
      className="sm:hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Compact mobile step card */}
      <div className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#f0e3eb] bg-white/85 px-3 py-3 shadow-[0_4px_18px_rgba(73,51,75,0.045)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.n}
            drag={steps.length > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            dragDirectionLock
            onDragStart={() => setPaused(true)}
            onDragEnd={handleDragEnd}
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : 25,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: reduceMotion ? 0 : -25,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              ease: "easeInOut",
            }}
            className="flex min-h-[66px] touch-pan-y cursor-grab items-center gap-3 active:cursor-grabbing"
          >
            {/* Icon */}
            <div
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${step.tone}`}
            >
              <StepIcon size={22} strokeWidth={2} className={step.iconColor} />

              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#49334b] px-1 text-[9px] font-extrabold text-white">
                {step.n}
              </span>
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <p className="mb-0.5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#ad7290]">
                HOW IT WORKS · {active + 1}/03
              </p>

              <h3 className="text-sm font-extrabold leading-snug text-[#49334b]">
                {step.title}
              </h3>

              <p className="mt-0.5 text-[11px] leading-4 text-[#887987]">
                {step.subtitle}
              </p>
            </div>

            <ArrowRight size={17} className="shrink-0 text-[#b47a97]" />
          </motion.div>
        </AnimatePresence>

        {/* Progress and navigation */}
        <div className="mt-3 flex items-center justify-between border-t border-[#f1e7ed] pt-2.5">
          <div className="flex items-center gap-1.5">
            {steps.map((item, index) => (
              <button
                key={item.n}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show step ${index + 1}: ${item.title}`}
                aria-current={active === index ? "step" : undefined}
                className="flex h-5 items-center justify-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    active === index ? "w-6 bg-[#a34e70]" : "w-1.5 bg-[#e6d5df]"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => changeStep(-1)}
              aria-label="Previous step"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#eee1e9] bg-white text-[#a34e70] active:scale-95"
            >
              <ChevronLeft size={15} />
            </button>

            <button
              type="button"
              onClick={() => changeStep(1)}
              aria-label="Next step"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#eee1e9] bg-white text-[#a34e70] active:scale-95"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-1.5 text-center text-[9px] font-medium text-[#a394a0]">
        Swipe to explore the steps
      </p>
    </div>
  );
}

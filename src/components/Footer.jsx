import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

function Footer() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: 0.15,
      },
    },
  };

  return (
    <footer
      className="
     relative
     overflow-hidden
     bg-[#3A292F]
     px-4
     py-20
     text-white
     sm:px-6
     sm:py-28
     lg:py-36
   "
    >
      {/* =========================================
BACKGROUND ATMOSPHERE
========================================== */}
      ```
      <div
        className="
      pointer-events-none
      absolute
      inset-0
      bg-[radial-gradient(circle_at_50%_35%,rgba(169,87,112,0.12),transparent_45%)]
    "
      />
      {/* Left glowing orb */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, 30, 0],
                y: [0, -20, 0],
                scale: [1, 1.12, 1],
                opacity: [0.2, 0.35, 0.2],
              }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
      pointer-events-none
      absolute
      -left-48
      top-1/3
      h-[28rem]
      w-[28rem]
      rounded-full
      bg-[#A95770]/20
      blur-3xl
    "
      />
      {/* Right glowing orb */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                x: [0, -25, 0],
                y: [0, 20, 0],
                scale: [1, 1.1, 1],
                opacity: [0.12, 0.25, 0.12],
              }
        }
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="
      pointer-events-none
      absolute
      -right-48
      bottom-0
      h-[28rem]
      w-[28rem]
      rounded-full
      bg-[#C9A86A]/10
      blur-3xl
    "
      />
      {/* =========================================
      SUBTLE FLOATING SPARKLES
  ========================================== */}
      {!shouldReduceMotion && (
        <>
          <motion.span
            animate={{
              y: [0, -15, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
          pointer-events-none
          absolute
          left-[12%]
          top-[18%]
          text-xs
          text-[#C9A86A]/60
        "
          >
            ✦
          </motion.span>

          <motion.span
            animate={{
              y: [0, 12, 0],
              opacity: [0.15, 0.5, 0.15],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="
          pointer-events-none
          absolute
          right-[14%]
          top-[25%]
          text-[10px]
          text-[#E8B9C5]/60
        "
          >
            ✦
          </motion.span>

          <motion.span
            animate={{
              y: [0, -10, 0],
              opacity: [0.15, 0.45, 0.15],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
            className="
          pointer-events-none
          absolute
          bottom-[18%]
          left-[18%]
          text-[9px]
          text-[#C9A86A]/50
        "
          >
            ✦
          </motion.span>
        </>
      )}
      {/* =========================================
      MAIN CONTENT
  ========================================== */}
      <div
        className="
      relative
      mx-auto
      max-w-4xl
    "
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          className="
        relative
        rounded-[2.5rem]
        border
        border-white/10
        bg-white/[0.045]
        px-6
        py-14
        text-center
        shadow-[0_30px_100px_rgba(0,0,0,0.12)]
        backdrop-blur-xl
        sm:px-10
        sm:py-20
      "
        >
          {/* Inner border */}

          <div
            className="
          pointer-events-none
          absolute
          inset-2
          rounded-[2.2rem]
          border
          border-white/[0.04]
        "
          />

          {/* =========================================
          HEART
      ========================================== */}

          <motion.div variants={fadeUp} className="relative mx-auto h-16 w-16">
            {/* Glow */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.35, 1],
                      opacity: [0.15, 0.3, 0.15],
                    }
              }
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
            absolute
            inset-0
            rounded-full
            bg-[#A95770]/30
            blur-xl
          "
            />

            {/* Circle */}

            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.04, 1],
                    }
              }
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
            relative
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-white/[0.06]
            text-[#E8B9C5]
          "
            >
              <Heart
                size={24}
                strokeWidth={1.2}
                fill="currentColor"
                fillOpacity={0.1}
              />
            </motion.div>
          </motion.div>

          {/* =========================================
          LABEL
      ========================================== */}

          <motion.p
            variants={fadeUp}
            className="
          relative
          mt-7
          text-[9px]
          font-medium
          uppercase
          tracking-[0.45em]
          text-[#E8B9C5]
        "
          >
            With Love
          </motion.p>

          {/* =========================================
          HEADING
      ========================================== */}

          <motion.h2
            variants={fadeUp}
            className="
          relative
          mx-auto
          mt-5
          max-w-2xl
          font-serif
          text-4xl
          font-light
          leading-[1.15]
          tracking-[-0.02em]
          text-white
          sm:text-5xl
          lg:text-6xl
        "
          >
            Thank you for being
            <br />
            <span className="text-[#E8B9C5]">part of our story.</span>
          </motion.h2>

          {/* =========================================
          DESCRIPTION
      ========================================== */}

          <motion.p
            variants={fadeUp}
            className="
          relative
          mx-auto
          mt-6
          max-w-md
          text-sm
          leading-7
          text-white/50
          sm:text-base
        "
          >
            Your love, presence, and blessings mean more to us than words can
            say.
          </motion.p>

          {/* =========================================
          ANIMATED DIVIDER
      ========================================== */}

          <motion.div
            variants={fadeUp}
            className="
          relative
          mx-auto
          mt-10
          flex
          items-center
          justify-center
          gap-4
        "
          >
            <motion.span
              initial={{
                width: 0,
                opacity: 0,
              }}
              whileInView={{
                width: 48,
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.4,
                ease: "easeOut",
              }}
              className="h-px bg-white/15"
            />

            <motion.span
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      rotate: [0, 45, 0],
                      opacity: [0.5, 1, 0.5],
                    }
              }
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-xs text-[#C9A86A]"
            >
              ✦
            </motion.span>

            <motion.span
              initial={{
                width: 0,
                opacity: 0,
              }}
              whileInView={{
                width: 48,
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.4,
                ease: "easeOut",
              }}
              className="h-px bg-white/15"
            />
          </motion.div>

          {/* =========================================
          NAMES
      ========================================== */}

          <motion.div
            variants={fadeUp}
            className="
          relative
          mt-9
          flex
          items-center
          justify-center
          gap-3
          font-serif
          text-3xl
          font-light
          text-[#E8B9C5]
          sm:text-4xl
        "
          >
            <motion.span
              whileHover={{
                y: -2,
              }}
              transition={{
                duration: 0.3,
              }}
            >
              Binura
            </motion.span>

            <span
              className="
            text-xl
            text-[#C9A86A]
          "
            >
              &
            </span>

            <motion.span
              whileHover={{
                y: -2,
              }}
              transition={{
                duration: 0.3,
              }}
            >
              Upeksha
            </motion.span>
          </motion.div>

          {/* =========================================
          DATE
      ========================================== */}

          <motion.p
            variants={fadeUp}
            className="
          mt-4
          text-[10px]
          font-medium
          uppercase
          tracking-[0.4em]
          text-white/40
        "
          >
            27 · 08 · 2026
          </motion.p>

          {/* =========================================
          CLOSING MESSAGE
      ========================================== */}

          <motion.p
            variants={fadeUp}
            className="
          relative
          mt-8
          font-serif
          text-sm
          italic
          text-white/35
        "
          >
            With love, forever & always.
          </motion.p>
        </motion.div>

        {/* =========================================
        BOTTOM FOOTER
    ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
            delay: 0.4,
          }}
          className="
        mt-8
        flex
        flex-col
        items-center
        justify-center
        gap-3
        text-center
        sm:flex-row
        sm:gap-5
      "
        >
          <p
            className="
          text-[9px]
          uppercase
          tracking-[0.25em]
          text-white/25
        "
          >
            Binura & Upeksha
          </p>

          <motion.span
            animate={
              shouldReduceMotion
                ? {}
                : {
                    rotate: [0, 180, 360],
                    opacity: [0.3, 0.7, 0.3],
                  }
            }
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
            }}
            className="
          hidden
          text-[#C9A86A]/50
          sm:block
        "
          >
            ✦
          </motion.span>

          <p
            className="
          text-[9px]
          uppercase
          tracking-[0.25em]
          text-white/25
        "
          >
            Our Wedding Day
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;

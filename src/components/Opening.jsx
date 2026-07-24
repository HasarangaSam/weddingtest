import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import envelopImage from "../assets/envelop.jpg";
import sealImage from "../assets/seal.jpg";

function Opening({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    // Prevent multiple clicks during transition
    if (isOpening) return;

    setIsOpening(true);

    // Let the opening animation finish
    // before revealing the main website
    setTimeout(() => {
      onOpen();
    }, 1200);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.9,
          ease: [0.76, 0, 0.24, 1],
        },
      }}
      className="
        fixed
        inset-0
        z-50
        flex
        min-h-[100dvh]
        items-center
        justify-center
        overflow-hidden
        bg-[#F8F3EE]
        px-5
        py-5
        sm:px-8
        sm:py-8
      "
    >
      {/* =========================================
          SOFT AMBIENT BACKGROUND
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          opacity: 0.7,
          scale: 1,
        }}
        transition={{
          duration: 2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          pointer-events-none
          absolute
          -left-32
          -top-32
          h-80
          w-80
          rounded-full
          bg-[#F4DDE3]
          blur-[100px]
        "
      />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          opacity: 0.6,
          scale: 1,
        }}
        transition={{
          duration: 2,
          delay: 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          pointer-events-none
          absolute
          -bottom-32
          -right-32
          h-96
          w-96
          rounded-full
          bg-[#EFD9D0]
          blur-[110px]
        "
      />

      {/* =========================================
          MAIN CONTENT
      ========================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 35,
        }}
        animate={{
          opacity: isOpening ? 0 : 1,
          y: isOpening ? -15 : 0,
          scale: isOpening ? 1.025 : 1,
        }}
        transition={{
          duration: isOpening ? 1.05 : 1.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          relative
          z-10
          flex
          w-full
          max-w-md
          flex-col
          items-center
        "
      >
        {/* =========================================
            TOP TYPOGRAPHY
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: -25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            flex
            flex-col
            items-center
            text-center
          "
        >
          {/* Ornamental divider */}

          <motion.div
            initial={{
              opacity: 0,
              scaleX: 0,
            }}
            animate={{
              opacity: 1,
              scaleX: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mb-4
              flex
              items-center
              gap-3
            "
          >
            <span className="h-px w-10 bg-[#C9A86A]/60" />

            <span className="text-xs text-[#B88754]">❦</span>

            <span className="h-px w-10 bg-[#C9A86A]/60" />
          </motion.div>

          {/* Invitation label */}

          <motion.p
            initial={{
              opacity: 0,
              letterSpacing: "0.2em",
            }}
            animate={{
              opacity: 1,
              letterSpacing: "0.38em",
            }}
            transition={{
              duration: 1.2,
              delay: 0.7,
              ease: "easeOut",
            }}
            className="
              text-[9px]
              font-medium
              uppercase
              text-[#8E626E]
              sm:text-[10px]
            "
          >
            You are cordially invited
          </motion.p>

          {/* Couple Names */}

          <motion.h1
            initial={{
              opacity: 0,
              y: 15,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.1,
              delay: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-3
              font-serif
              text-[2.35rem]
              font-normal
              leading-none
              tracking-[0.02em]
              text-[#392E31]
              sm:text-5xl
            "
          >
            Binura & Upeksha
          </motion.h1>

          {/* Wedding Invitation */}

          <motion.p
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 1.15,
            }}
            className="
              mt-3
              font-serif
              text-base
              italic
              tracking-wide
              text-[#806B70]
              sm:text-lg
            "
          >
            Wedding Invitation
          </motion.p>

          {/* Date */}

          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 1.35,
            }}
            className="
              mt-3
              flex
              items-center
              gap-3
              font-serif
              text-[11px]
              tracking-[0.3em]
              text-[#806B70]
            "
          >
            <span>27</span>

            <span className="text-[#B88754]">•</span>

            <span>08</span>

            <span className="text-[#B88754]">•</span>

            <span>2026</span>
          </motion.div>
        </motion.div>

        {/* =========================================
            ENVELOPE
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 35,
            scale: 0.94,
          }}
          animate={{
            opacity: isOpening ? 0 : 1,
            y: isOpening ? -10 : 0,
            scale: isOpening ? 1.02 : 1,
          }}
          transition={{
            duration: isOpening ? 1 : 1.3,
            delay: isOpening ? 0 : 1.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            relative
            mt-6
            w-full
            sm:mt-8
          "
        >
          {/* Envelope */}

          <motion.div
            animate={{
              y: isOpening ? -4 : 0,
            }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              relative
              mx-auto
              w-full
              overflow-hidden
              rounded-xl
              shadow-[0_25px_60px_rgba(72,42,48,0.18)]
              sm:rounded-2xl
            "
          >
            <img
              src={envelopImage}
              alt="Elegant wedding envelope"
              draggable="false"
              className="
                block
                h-auto
                w-full
                select-none
                object-cover
              "
            />

            {/* =====================================
                WAX SEAL
            ====================================== */}

            <motion.button
              type="button"
              onClick={handleOpen}
              disabled={isOpening}
              aria-label="Open wedding invitation"
              animate={
                isOpening
                  ? {
                      scale: 0.78,
                      y: 5,
                      opacity: 0.9,
                    }
                  : {
                      scale: 1,
                      y: 0,
                      opacity: 1,
                    }
              }
              whileHover={
                !isOpening
                  ? {
                      scale: 1.06,
                    }
                  : undefined
              }
              whileTap={
                !isOpening
                  ? {
                      scale: 0.86,
                      y: 3,
                    }
                  : undefined
              }
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 20,
                mass: 0.7,
              }}
              className="
                absolute
                left-1/2
                top-1/2
                flex
                -translate-x-1/2
                -translate-y-1/2
                items-center
                justify-center
                rounded-full
                outline-none
                disabled:cursor-default
              "
            >
              {/* Seal shadow */}

              <motion.span
                animate={
                  isOpening
                    ? {
                        opacity: 0,
                        scale: 1.5,
                      }
                    : {
                        opacity: [0.25, 0.4, 0.25],
                        scale: [1, 1.05, 1],
                      }
                }
                transition={{
                  duration: isOpening ? 0.7 : 2.8,
                  repeat: isOpening ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  inset-[-5px]
                  rounded-full
                  bg-[#5B303C]
                  blur-md
                "
              />

              {/* Seal image */}

              <motion.img
                src={sealImage}
                alt=""
                draggable="false"
                animate={
                  isOpening
                    ? {
                        scale: 0.94,
                        rotate: -3,
                      }
                    : {
                        scale: [1, 1.025, 1],
                        rotate: 0,
                      }
                }
                transition={{
                  duration: isOpening ? 0.45 : 3,
                  repeat: isOpening ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="
                  relative
                  h-[4.75rem]
                  w-[4.75rem]
                  select-none
                  rounded-full
                  object-cover
                  shadow-[0_7px_18px_rgba(60,30,40,0.32)]
                  sm:h-24
                  sm:w-24
                "
              />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* =========================================
            INSTRUCTION
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: isOpening ? 0 : 1,
            y: isOpening ? 10 : 0,
          }}
          transition={{
            duration: 0.7,
            delay: isOpening ? 0 : 1.8,
          }}
          className="
            mt-4
            flex
            flex-col
            items-center
            text-center
            sm:mt-5
          "
        >
          {/* Animated indicator */}

          <motion.div
            animate={{
              y: [0, 4, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              mb-2
              text-xs
              text-[#B88754]
            "
          >
            ↓
          </motion.div>

          <p
            className="
              font-serif
              text-sm
              font-medium
              italic
              tracking-[0.08em]
              text-[#6F5159]
            "
          >
            Touch the seal to reveal
          </p>

          <p
            className="
              mt-1
              font-serif
              text-[11px]
              tracking-wide
              text-[#9A7D83]
            "
          >
            Your invitation awaits
          </p>
        </motion.div>
      </motion.div>

      {/* =========================================
          SOFT LIGHT REVEAL

          Appears after seal is touched and
          creates a smooth transition into
          the actual wedding website.
      ========================================== */}

      <AnimatePresence>
        {isOpening && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.4,
            }}
            animate={{
              opacity: [0, 0.25, 0.5, 0],
              scale: [0.4, 0.8, 1.5, 2],
            }}
            transition={{
              duration: 1.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              z-20
              h-40
              w-40
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-white
              blur-3xl
            "
          />
        )}
      </AnimatePresence>
    </motion.section>
  );
}

export default Opening;

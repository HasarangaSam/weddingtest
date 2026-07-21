import { motion } from "framer-motion";
import { Heart } from "lucide-react";

function Footer() {
  return (
    <footer
      className="
        relative
        overflow-hidden
        bg-[#FFFDFB]
        px-4
        py-20
        sm:px-6
        sm:py-28
      "
    >
      {/* =========================================
          BACKGROUND DECORATION
      ========================================== */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.35, 0.55, 0.35],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          pointer-events-none
          absolute
          -left-40
          top-1/2
          h-96
          w-96
          -translate-y-1/2
          rounded-full
          bg-[#FCECEF]
          blur-3xl
        "
      />

      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="
          pointer-events-none
          absolute
          -right-40
          bottom-0
          h-96
          w-96
          rounded-full
          bg-[#F6DDE3]
          blur-3xl
        "
      />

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
        {/* =========================================
            PINK FOOTER CARD
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            rounded-[2.5rem]
            border
            border-[#F1D9E0]
            bg-[#FCECEF]
            p-3
            shadow-[0_25px_80px_rgba(169,87,112,0.08)]
            sm:p-5
          "
        >
          {/* =========================================
              INNER WHITE CARD
          ========================================== */}

          <div
            className="
              rounded-[2rem]
              border
              border-white/80
              bg-white/70
              px-6
              py-14
              text-center
              backdrop-blur-xl
              sm:px-10
              sm:py-20
            "
          >
            {/* =========================================
                HEART
            ========================================== */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.5,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              animate={{
                y: [0, -3, 0],
              }}
              className="
                mx-auto
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-full
                border
                border-[#EED4DC]
                bg-[#FCECEF]
                text-[#A95770]
              "
            >
              <Heart
                size={23}
                strokeWidth={1.2}
                fill="currentColor"
                fillOpacity={0.12}
              />
            </motion.div>

            {/* =========================================
                SMALL LABEL
            ========================================== */}

            <p
              className="
                mt-7
                text-[9px]
                font-medium
                uppercase
                tracking-[0.4em]
                text-[#A95770]
              "
            >
              With Love
            </p>

            {/* =========================================
                MAIN MESSAGE
            ========================================== */}

            <h2
              className="
                mx-auto
                mt-5
                max-w-2xl
                font-serif
                text-4xl
                font-light
                leading-tight
                text-[#332B2E]
                sm:text-5xl
                lg:text-6xl
              "
            >
              Thank you for being
              <br />
              <span className="text-[#A95770]">part of our story.</span>
            </h2>

            {/* =========================================
                DESCRIPTION
            ========================================== */}

            <p
              className="
                mx-auto
                mt-6
                max-w-md
                text-sm
                leading-7
                text-[#806B70]
                sm:text-base
              "
            >
              Your love, presence, and blessings mean more to us than words can
              say.
            </p>

            {/* =========================================
                DIVIDER
            ========================================== */}

            <div
              className="
                mx-auto
                mt-10
                flex
                items-center
                justify-center
                gap-4
              "
            >
              <span
                className="
                  h-px
                  w-12
                  bg-[#DDB8C3]
                "
              />

              <span
                className="
                  text-xs
                  text-[#C9A86A]
                "
              >
                ✦
              </span>

              <span
                className="
                  h-px
                  w-12
                  bg-[#DDB8C3]
                "
              />
            </div>

            {/* =========================================
                NAMES
            ========================================== */}

            <motion.p
              initial={{
                opacity: 0,
              }}
              whileInView={{
                opacity: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="
                mt-9
                font-serif
                text-3xl
                font-light
                text-[#A95770]
                sm:text-4xl
              "
            >
              Binura
              <span
                className="
                  mx-3
                  text-xl
                  text-[#C9A86A]
                "
              >
                &
              </span>
              Upeksha
            </motion.p>

            {/* =========================================
                DATE
            ========================================== */}

            <p
              className="
                mt-4
                text-[10px]
                font-medium
                uppercase
                tracking-[0.35em]
                text-[#806B70]
              "
            >
              27 · 08 · 2026
            </p>

            {/* =========================================
                CLOSING LINE
            ========================================== */}

            <p
              className="
                mt-8
                font-serif
                text-sm
                italic
                text-[#A88D95]
              "
            >
              With love, forever & always.
            </p>
          </div>
        </motion.div>

        {/* =========================================
            BOTTOM COPYRIGHT
        ========================================== */}

        <div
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
        ></div>
      </div>
    </footer>
  );
}

export default Footer;

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

function Footer() {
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
      "
    >
      {/* =========================================
          BACKGROUND DECORATION
      ========================================== */}

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.3, 0.45, 0.3],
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
          bg-[#A95770]/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.4, 0.2],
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
          bg-[#C9A86A]/10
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
          }}
          className="
            rounded-[2.5rem]
            border
            border-white/10
            bg-white/[0.04]
            px-6
            py-14
            text-center
            backdrop-blur-xl
            sm:px-10
            sm:py-20
          "
        >
          {/* Heart */}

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
              border-white/10
              bg-white/5
              text-[#E8B9C5]
            "
          >
            <Heart
              size={23}
              strokeWidth={1.2}
              fill="currentColor"
              fillOpacity={0.12}
            />
          </motion.div>

          {/* Small Label */}

          <p
            className="
              mt-7
              text-[9px]
              font-medium
              uppercase
              tracking-[0.4em]
              text-[#E8B9C5]
            "
          >
            With Love
          </p>

          {/* Main Message */}

          <h2
            className="
              mx-auto
              mt-5
              max-w-2xl
              font-serif
              text-4xl
              font-light
              leading-tight
              text-white
              sm:text-5xl
              lg:text-6xl
            "
          >
            Thank you for being
            <br />
            part of our story.
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-6
              max-w-md
              text-sm
              leading-7
              text-white/55
              sm:text-base
            "
          >
            Your love, presence, and blessings mean more to us than words can
            say.
          </p>

          {/* Divider */}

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
                bg-white/15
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
                bg-white/15
              "
            />
          </div>

          {/* Names */}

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
              text-[#E8B9C5]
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

          {/* Date */}

          <p
            className="
              mt-4
              text-[10px]
              font-medium
              uppercase
              tracking-[0.35em]
              text-white/45
            "
          >
            27 · 08 · 2026
          </p>

          {/* Closing Line */}

          <p
            className="
              mt-8
              font-serif
              text-sm
              italic
              text-white/40
            "
          >
            With love, forever & always.
          </p>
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

          <span
            className="
              hidden
              text-[#C9A86A]/50
              sm:block
            "
          >
            ✦
          </span>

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
        </div>
      </div>
    </footer>
  );
}

export default Footer;

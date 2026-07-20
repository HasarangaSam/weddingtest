import { motion } from "framer-motion";
import heroImage from "../assets/hero.jpg";

function Hero() {
  return (
    <section
      className="
        relative
        min-h-screen
        w-full
        overflow-hidden
        bg-[#FFFDFB]
        px-4
        py-4
        sm:px-6
        sm:py-6
      "
    >
      {/* =========================================
          HERO IMAGE CARD
      ========================================== */}

      <div
        className="
          relative
          flex
          min-h-[calc(100svh-2rem)]
          w-full
          items-center
          justify-center
          overflow-hidden
          rounded-[2rem]
          sm:min-h-[calc(100svh-3rem)]
          sm:rounded-[2.5rem]
        "
      >
        {/* =========================================
            BACKGROUND IMAGE
        ========================================== */}

        <motion.div
          initial={{
            scale: 1.08,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 1.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            absolute
            inset-0
            will-change-transform
          "
        >
          <motion.img
            src={heroImage}
            alt="Binura and Upeksha"
            initial={{
              scale: 1.02,
            }}
            animate={{
              scale: [1.02, 1, 1.02],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="
              h-full
              w-full
              object-cover
              object-center
              will-change-transform
            "
          />
        </motion.div>

        {/* =========================================
            IMAGE OVERLAY
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 1.6,
            delay: 0.2,
            ease: "easeOut",
          }}
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-black/20
            via-black/10
            to-black/65
          "
        />

        {/* =========================================
            SOFT PINK TINT
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 1.8,
            delay: 0.3,
            ease: "easeOut",
          }}
          className="
            absolute
            inset-0
            bg-[#7d5362]/10
            mix-blend-multiply
          "
        />

        {/* =========================================
            TOP DECORATION
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: -12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
            delay: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            absolute
            left-1/2
            top-8
            flex
            -translate-x-1/2
            items-center
            gap-3
            text-white/90
            sm:top-10
          "
        >
          <motion.span
            initial={{
              width: 0,
              opacity: 0,
            }}
            animate={{
              width: "2.5rem",
              opacity: 1,
            }}
            transition={{
              duration: 0.7,
              delay: 0.7,
              ease: "easeOut",
            }}
            className="
              h-px
              bg-white/60
              sm:w-16
            "
          />

          <motion.span
            animate={{
              rotate: [0, 8, -8, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-sm"
          >
            ✦
          </motion.span>

          <motion.span
            initial={{
              width: 0,
              opacity: 0,
            }}
            animate={{
              width: "2.5rem",
              opacity: 1,
            }}
            transition={{
              duration: 0.7,
              delay: 0.7,
              ease: "easeOut",
            }}
            className="
              h-px
              bg-white/60
              sm:w-16
            "
          />
        </motion.div>

        {/* =========================================
            MAIN HERO CONTENT
        ========================================== */}

        <div
          className="
            relative
            z-10
            flex
            w-full
            max-w-3xl
            flex-col
            items-center
            px-6
            pb-12
            pt-20
            text-center
            text-white
            sm:px-10
            sm:pb-16
          "
        >
          {/* Together with their families */}

          <motion.p
            initial={{
              opacity: 0,
              y: 12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              text-[10px]
              font-medium
              uppercase
              tracking-[0.35em]
              text-white/90
              sm:text-xs
            "
          >
            Together with their families
          </motion.p>

          {/* Names */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-7
              will-change-transform
            "
          >
            <motion.h1
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                font-serif
                text-6xl
                font-light
                tracking-wide
                drop-shadow-lg
                sm:text-7xl
                md:text-8xl
              "
            >
              Binura
            </motion.h1>

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.7,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.7,
                delay: 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                my-1
                font-serif
                text-4xl
                font-light
                italic
                text-[#F8DCE4]
                sm:text-5xl
              "
            >
              &
            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                font-serif
                text-6xl
                font-light
                tracking-wide
                drop-shadow-lg
                sm:text-7xl
                md:text-8xl
              "
            >
              Upeksha
            </motion.h1>
          </motion.div>

          {/* Decorative symbol */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.5,
              rotate: -20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 1.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-7
              text-lg
              text-[#F8DCE4]
            "
          >
            ✦
          </motion.div>

          {/* Wedding Date */}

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
              duration: 0.8,
              delay: 1.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-5
              flex
              flex-wrap
              items-center
              justify-center
              gap-3
              text-xs
              uppercase
              tracking-[0.2em]
              text-white/95
              sm:text-sm
            "
          >
            <span>27 August 2026</span>

            <span className="h-1 w-1 rounded-full bg-[#F8DCE4]" />

            <span>7.00 PM</span>
          </motion.div>

          {/* Venue */}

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
              duration: 0.8,
              delay: 1.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-3
              flex
              items-center
              gap-3
              text-xs
              uppercase
              tracking-[0.2em]
              text-white/80
              sm:text-sm
            "
          >
            <span>Avenra Gardens</span>

            <span className="h-1 w-1 rounded-full bg-white/60" />

            <span>Negombo</span>
          </motion.div>
        </div>

        {/* =========================================
            BOTTOM SCROLL INDICATOR
        ========================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
            delay: 2,
            ease: "easeOut",
          }}
          className="
            absolute
            bottom-7
            left-1/2
            flex
            -translate-x-1/2
            flex-col
            items-center
            gap-2
            text-white/80
          "
        >
          <span
            className="
              text-[9px]
              uppercase
              tracking-[0.3em]
            "
          >
            Scroll to explore
          </span>

          <motion.span
            animate={{
              y: [0, 4, 0],
              opacity: [0.65, 1, 0.65],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-sm"
          >
            ↓
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

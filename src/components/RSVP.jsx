import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useState } from "react";

import RSVPModal from "./RSVPModal";

function RSVP() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        className="
          relative
          overflow-hidden
          bg-[#FCECEF]
          px-4
          py-24
          sm:px-6
          sm:py-32
          lg:py-40
        "
      >
        {/* =========================================
            BACKGROUND DECORATION
        ========================================== */}

        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.45, 0.6, 0.45],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            pointer-events-none
            absolute
            left-1/2
            top-1/2
            h-[550px]
            w-[550px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-white/60
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -left-40
            top-20
            h-80
            w-80
            rounded-full
            bg-white/40
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -right-40
            bottom-10
            h-96
            w-96
            rounded-full
            bg-[#F6DDE3]/70
            blur-3xl
          "
        />

        {/* =========================================
            MAIN CONTAINER
        ========================================== */}

        <div className="relative mx-auto max-w-5xl">
          {/* =========================================
              OUTER CARD
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              rounded-[2.75rem]
              border
              border-white/80
              bg-white/50
              p-2
              shadow-[0_30px_100px_rgba(169,87,112,0.1)]
              backdrop-blur-xl
              sm:p-4
              lg:p-5
            "
          >
            {/* =========================================
                INNER CARD
            ========================================== */}

            <div
              className="
                relative
                overflow-hidden
                rounded-[2.25rem]
                border
                border-white/90
                bg-[#FFFDFB]/85
                px-6
                py-16
                text-center
                backdrop-blur-xl
                sm:px-10
                sm:py-24
                lg:px-16
                lg:py-28
              "
            >
              {/* =========================================
                  INNER DECORATIVE CIRCLES
              ========================================== */}

              <div
                className="
                  pointer-events-none
                  absolute
                  -right-24
                  -top-24
                  h-56
                  w-56
                  rounded-full
                  border
                  border-[#F0DDE2]/70
                "
              />

              <div
                className="
                  pointer-events-none
                  absolute
                  -left-24
                  -bottom-24
                  h-56
                  w-56
                  rounded-full
                  border
                  border-[#F0DDE2]/70
                "
              />

              <div
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-0
                  h-px
                  w-32
                  -translate-x-1/2
                  bg-gradient-to-r
                  from-transparent
                  via-[#E2BDC8]
                  to-transparent
                "
              />

              {/* =========================================
                  CONTENT
              ========================================== */}

              <div className="relative z-10">
                {/* Decorative Divider */}

                <motion.div
                  initial={{
                    opacity: 0,
                    scaleX: 0,
                  }}
                  whileInView={{
                    opacity: 1,
                    scaleX: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.8,
                  }}
                  className="
                    flex
                    items-center
                    justify-center
                    gap-3
                  "
                >
                  <span className="h-px w-10 bg-[#C98296]" />

                  <span className="text-xs text-[#C9A86A]">✦</span>

                  <span className="h-px w-10 bg-[#C98296]" />
                </motion.div>

                {/* =========================================
                    HEART ICON
                ========================================== */}

                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.6,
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
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    scale: 1.08,
                  }}
                  className="
                    mx-auto
                    mt-8
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#F0DDE2]
                    bg-[#FCECEF]
                    text-[#A95770]
                    shadow-[0_10px_30px_rgba(169,87,112,0.08)]
                  "
                >
                  <Heart
                    size={26}
                    strokeWidth={1.2}
                    fill="currentColor"
                    fillOpacity={0.1}
                  />
                </motion.div>

                {/* =========================================
                    LABEL
                ========================================== */}

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15,
                  }}
                  className="
                    mt-7
                    text-[10px]
                    font-medium
                    uppercase
                    tracking-[0.45em]
                    text-[#A95770]
                  "
                >
                  Kindly Reply
                </motion.p>

                {/* =========================================
                    MAIN HEADING
                ========================================== */}

                <motion.h2
                  initial={{
                    opacity: 0,
                    y: 20,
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
                    delay: 0.2,
                  }}
                  className="
                    mx-auto
                    mt-5
                    max-w-2xl
                    font-serif
                    text-4xl
                    font-light
                    leading-[1.15]
                    text-[#332B2E]
                    sm:text-5xl
                    lg:text-6xl
                  "
                >
                  We'd love to
                  <br />
                  celebrate with you.
                </motion.h2>

                {/* =========================================
                    DESCRIPTION
                ========================================== */}

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 20,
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
                    delay: 0.25,
                  }}
                  className="
                    mx-auto
                    mt-6
                    max-w-xl
                    text-sm
                    leading-7
                    text-[#806B70]
                    sm:text-base
                    sm:leading-8
                  "
                >
                  Your presence would mean the world to us. Please let us know
                  if you can join us as we celebrate the beginning of our
                  forever.
                </motion.p>

                {/* =========================================
                    RSVP BUTTON
                ========================================== */}

                <motion.button
                  initial={{
                    opacity: 0,
                    y: 20,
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
                    delay: 0.35,
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: "0 20px 45px rgba(169,87,112,0.28)",
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="
                    mt-10
                    inline-flex
                    items-center
                    justify-center
                    gap-3
                    rounded-full
                    bg-[#A95770]
                    px-10
                    py-4
                    text-xs
                    font-medium
                    uppercase
                    tracking-[0.25em]
                    text-white
                    shadow-[0_15px_35px_rgba(169,87,112,0.2)]
                    transition-colors
                    duration-300
                    hover:bg-[#91485F]
                    sm:px-14
                  "
                >
                  RSVP Now
                  <Sparkles size={14} strokeWidth={1.5} />
                </motion.button>

                {/* =========================================
                    BOTTOM DECORATION
                ========================================== */}

                <motion.div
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
                    delay: 0.5,
                  }}
                  className="mt-12"
                >
                  <div
                    className="
                      flex
                      items-center
                      justify-center
                      gap-3
                    "
                  >
                    <span className="h-px w-10 bg-[#E2BDC8]" />

                    <span className="text-xs text-[#C9A86A]">♡</span>

                    <span className="h-px w-10 bg-[#E2BDC8]" />
                  </div>

                  <p
                    className="
                      mt-5
                      font-serif
                      text-base
                      italic
                      text-[#A95770]
                      sm:text-lg
                    "
                  >
                    Binura & Upeksha
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          RSVP MODAL
      ========================================== */}

      <RSVPModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}

export default RSVP;

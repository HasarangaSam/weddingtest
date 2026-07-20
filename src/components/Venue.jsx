import { motion } from "framer-motion";
import { Clock3, ExternalLink, MapPin } from "lucide-react";

import venueImage from "../assets/venue.jpg";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Avenra+Gardens+Negombo+Sri+Lanka";

function Venue() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#FFFDFB]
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

      <div
        className="
          pointer-events-none
          absolute
          -right-48
          top-1/4
          h-[500px]
          w-[500px]
          rounded-full
          bg-[#FCECEF]/70
          blur-3xl
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          -left-48
          bottom-0
          h-[500px]
          w-[500px]
          rounded-full
          bg-[#F6DDE3]/50
          blur-3xl
        "
      />

      <div className="relative mx-auto max-w-6xl">
        {/* =========================================
            SECTION HEADER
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
            amount: 0.4,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mx-auto
            max-w-2xl
            text-center
          "
        >
          {/* Decorative divider */}

          <div
            className="
              flex
              items-center
              justify-center
              gap-3
            "
          >
            <span className="h-px w-10 bg-[#C98296]" />

            <span className="text-sm text-[#C9A86A]">✦</span>

            <span className="h-px w-10 bg-[#C98296]" />
          </div>

          {/* Eyebrow */}

          <p
            className="
              mt-5
              text-[10px]
              font-medium
              uppercase
              tracking-[0.4em]
              text-[#A95770]
            "
          >
            The Venue
          </p>

          {/* Heading */}

          <h2
            className="
              mt-5
              font-serif
              text-4xl
              font-light
              leading-[1.15]
              text-[#332B2E]
              sm:text-5xl
              lg:text-6xl
            "
          >
            A place to
            <br />
            celebrate love.
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto
              mt-6
              max-w-xl
              text-sm
              leading-7
              text-[#806B70]
              sm:text-base
            "
          >
            Join us at a beautiful place where we will gather with our favourite
            people to celebrate this special beginning.
          </p>
        </motion.div>

        {/* =========================================
            MAIN VENUE LAYOUT
        ========================================== */}

        <div
          className="
            mt-16
            grid
            gap-6
            sm:mt-20
            lg:grid-cols-12
            lg:gap-8
          "
        >
          {/* =========================================
              VENUE IMAGE
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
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
              group
              relative
              overflow-hidden
              rounded-[2.5rem]
              border
              border-white
              bg-white
              p-2
              shadow-[0_25px_80px_rgba(169,87,112,0.09)]
              lg:col-span-7
            "
          >
            <div
              className="
                relative
                h-[480px]
                overflow-hidden
                rounded-[2rem]
                sm:h-[600px]
                lg:h-full
                lg:min-h-[680px]
              "
            >
              {/* Venue Image */}

              <motion.img
                src={venueImage}
                alt="Avenra Gardens wedding venue"
                whileHover={{
                  scale: 1.04,
                }}
                transition={{
                  duration: 1.2,
                  ease: "easeOut",
                }}
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                "
              />

              {/* Image Overlay */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-[#2B2528]/65
                  via-[#2B2528]/5
                  to-transparent
                "
              />

              {/* Top Label */}

              <div
                className="
                  absolute
                  left-5
                  top-5
                  rounded-full
                  border
                  border-white/30
                  bg-black/10
                  px-4
                  py-2
                  text-[9px]
                  font-medium
                  uppercase
                  tracking-[0.3em]
                  text-white
                  backdrop-blur-md
                  sm:left-7
                  sm:top-7
                "
              >
                27 August 2026
              </div>

              {/* Bottom Venue Information */}

              <div
                className="
                  absolute
                  bottom-5
                  left-5
                  right-5
                  rounded-[1.75rem]
                  border
                  border-white/25
                  bg-white/10
                  p-6
                  text-white
                  backdrop-blur-xl
                  sm:bottom-7
                  sm:left-7
                  sm:right-7
                  sm:p-7
                "
              >
                <p
                  className="
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.35em]
                    text-white/75
                  "
                >
                  Our Celebration
                </p>

                <h3
                  className="
                    mt-3
                    font-serif
                    text-3xl
                    font-light
                    sm:text-4xl
                  "
                >
                  Avenra Gardens
                </h3>

                <div
                  className="
                    mt-4
                    flex
                    items-center
                    gap-2
                    text-sm
                    text-white/80
                  "
                >
                  <MapPin size={15} strokeWidth={1.5} />

                  <span>Negombo, Sri Lanka</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* =========================================
              RIGHT SIDE
          ========================================== */}

          <motion.div
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              flex
              flex-col
              gap-6
              lg:col-span-5
            "
          >
            {/* =========================================
                INFORMATION CARD
            ========================================== */}

            <div
              className="
                rounded-[2.5rem]
                border
                border-[#F0DDE2]
                bg-[#FCECEF]/60
                p-2
                shadow-[0_25px_80px_rgba(169,87,112,0.07)]
                backdrop-blur-xl
              "
            >
              <div
                className="
                  rounded-[2rem]
                  border
                  border-white/80
                  bg-white/75
                  p-7
                  backdrop-blur-xl
                  sm:p-9
                "
              >
                {/* Card Heading */}

                <div>
                  <p
                    className="
                      text-[10px]
                      font-medium
                      uppercase
                      tracking-[0.35em]
                      text-[#A95770]
                    "
                  >
                    Where to find us
                  </p>

                  <h3
                    className="
                      mt-4
                      font-serif
                      text-3xl
                      font-light
                      text-[#332B2E]
                      sm:text-4xl
                    "
                  >
                    Avenra Gardens
                  </h3>
                </div>

                {/* Location */}

                <div
                  className="
                    mt-8
                    flex
                    items-start
                    gap-4
                    border-b
                    border-[#F0DDE2]
                    pb-7
                  "
                >
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#FCECEF]
                      text-[#A95770]
                    "
                  >
                    <MapPin size={19} strokeWidth={1.4} />
                  </div>

                  <div>
                    <p
                      className="
                        text-[10px]
                        font-medium
                        uppercase
                        tracking-[0.25em]
                        text-[#A95770]
                      "
                    >
                      Location
                    </p>

                    <p
                      className="
                        mt-2
                        text-sm
                        leading-6
                        text-[#806B70]
                      "
                    >
                      Avenra Gardens
                      <br />
                      Negombo, Sri Lanka
                    </p>
                  </div>
                </div>

                {/* Ceremony Time */}

                <div
                  className="
                    mt-7
                    flex
                    items-start
                    gap-4
                  "
                >
                  <div
                    className="
                      flex
                      h-12
                      w-12
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#FCECEF]
                      text-[#A95770]
                    "
                  >
                    <Clock3 size={19} strokeWidth={1.4} />
                  </div>

                  <div>
                    <p
                      className="
                        text-[10px]
                        font-medium
                        uppercase
                        tracking-[0.25em]
                        text-[#A95770]
                      "
                    >
                      Ceremony
                    </p>

                    <p
                      className="
                        mt-2
                        text-sm
                        leading-6
                        text-[#806B70]
                      "
                    >
                      Thursday, 27 August 2026
                      <br />
                      7.00 PM
                    </p>
                  </div>
                </div>

                {/* Directions Button */}

                <motion.a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    y: -3,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  className="
                    mt-9
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-full
                    bg-[#A95770]
                    px-6
                    py-4
                    text-xs
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-white
                    shadow-[0_15px_35px_rgba(169,87,112,0.2)]
                    transition-colors
                    duration-300
                    hover:bg-[#91485F]
                  "
                >
                  Get Directions
                  <ExternalLink size={15} strokeWidth={1.5} />
                </motion.a>
              </div>
            </div>

            {/* =========================================
                MAP CARD
            ========================================== */}

            <div
              className="
                rounded-[2.5rem]
                border
                border-[#F0DDE2]
                bg-white
                p-2
                shadow-[0_25px_80px_rgba(169,87,112,0.07)]
              "
            >
              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[2rem]
                "
              >
                <iframe
                  title="Avenra Gardens location on Google Maps"
                  src="https://www.google.com/maps?q=Avenra+Gardens+Negombo+Sri+Lanka&output=embed"
                  className="
                    h-[300px]
                    w-full
                    border-0
                    sm:h-[340px]
                  "
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                {/* Map Label */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    bottom-4
                    left-4
                    rounded-full
                    border
                    border-white/50
                    bg-white/80
                    px-4
                    py-2
                    text-[9px]
                    font-medium
                    uppercase
                    tracking-[0.2em]
                    text-[#A95770]
                    shadow-lg
                    backdrop-blur-md
                  "
                >
                  Avenra Gardens · Negombo
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* =========================================
            BOTTOM MESSAGE
        ========================================== */}

        <motion.div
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
            delay: 0.3,
          }}
          className="
            mt-14
            text-center
            sm:mt-20
          "
        >
          <p
            className="
              font-serif
              text-lg
              font-light
              italic
              text-[#A95770]
              sm:text-xl
            "
          >
            We can't wait to welcome you there.
          </p>

          <div
            className="
              mt-5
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
        </motion.div>
      </div>
    </section>
  );
}

export default Venue;

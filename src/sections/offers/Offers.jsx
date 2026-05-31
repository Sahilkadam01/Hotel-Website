import { motion } from "framer-motion";

import {
  FaWifi,
  FaSwimmingPool,
  FaUtensils,
  FaShuttleVan,
  FaConciergeBell,
  FaDumbbell,
} from "react-icons/fa";

const amenities = [
  {
    icon: <FaWifi />,
    title: "Free High-Speed WiFi",
    desc: "Stay connected with fast and reliable internet throughout the property.",
  },
  {
    icon: <FaSwimmingPool />,
    title: "Luxury Swimming Pool",
    desc: "Relax and unwind in our beautifully designed outdoor pool.",
  },
  {
    icon: <FaUtensils />,
    title: "Fine Dining",
    desc: "Experience world-class cuisine prepared by expert chefs.",
  },
  {
    icon: <FaShuttleVan />,
    title: "Airport Transfer",
    desc: "Comfortable pickup and drop-off services for guests.",
  },
  {
    icon: <FaConciergeBell />,
    title: "24/7 Room Service",
    desc: "Premium hospitality available whenever you need it.",
  },
  {
    icon: <FaDumbbell />,
    title: "Fitness Center",
    desc: "Modern gym equipment for your daily fitness routine.",
  },
];

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="
        py-[80px]
        md:py-[100px]
        lg:py-[120px]
        px-[30px]
        bg-[#08111f]
        overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
          className="text-center"
        >
          <span
            className="
              text-yellow-500
              uppercase
              tracking-[4px]
              text-sm
            "
          >
            Hotel Amenities
          </span>

          <h2
            className="
              text-white
              text-4xl
              md:text-5xl
              font-bold
              mt-4
            "
          >
            Everything You Need For
            A Perfect Stay
          </h2>

          <p
            className="
              text-gray-400
              max-w-2xl
              mx-auto
              mt-5
            "
          >
            Enjoy premium facilities,
            exceptional service and
            unforgettable experiences.
          </p>
        </motion.div>

        {/* Cards */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-8
            mt-20
          "
        >
          {amenities.map(
            (item, index) => (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  rotateY: 25,
                }}
                whileInView={{
                  opacity: 1,
                  rotateY: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                  delay:
                    index * 0.1,
                }}
                whileHover={{
                  y: -10,
                }}
                className="
                  group
                  bg-white/5
                  backdrop-blur-lg
                  border
                  border-white/10
                  rounded-[30px]
                  p-8
                  relative
                  overflow-hidden
                "
              >
                {/* Glow */}
                <div
                  className="
                    absolute
                    inset-0
                    opacity-0
                    group-hover:opacity-100
                    duration-500
                    bg-gradient-to-br
                    from-yellow-500/10
                    to-transparent
                  "
                />

                {/* Icon */}
                <div
                  className="
                    w-20
                    h-20
                    rounded-2xl
                    bg-yellow-500/10
                    flex
                    items-center
                    justify-center
                    text-yellow-500
                    text-4xl
                    mb-6
                  "
                >
                  {item.icon}
                </div>

                {/* Content */}
                <h3
                  className="
                    text-white
                    text-xl
                    font-semibold
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    text-gray-400
                    mt-4
                    leading-relaxed
                  "
                >
                  {item.desc}
                </p>
              </motion.div>
            )
          )}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
          className="
            mt-20
            text-center
          "
        >
          <button
            className="
              bg-gradient-to-r
              from-yellow-400
              via-yellow-500
              to-yellow-600
              text-black
              px-8
              py-4
              rounded-full
              font-semibold
              shadow-[0_15px_40px_rgba(234,179,8,.3)]
              hover:scale-105
              duration-300
            "
          >
            Explore More Facilities
          </button>
        </motion.div>
      </div>
    </section>
  );
}
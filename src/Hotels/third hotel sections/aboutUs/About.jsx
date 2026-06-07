import { motion } from "framer-motion";
import {
  FaBed,
  FaUsers,
  FaAward,
  FaStar,
} from "react-icons/fa";

import about1 from "../../../assets/images/aboutSec/about1.jpeg";
import about2 from "../../../assets/images/aboutSec/about2.jpeg";
import about3 from "../../../assets/images/aboutSec/about3.jpeg";

const stats = [
  {
    icon: <FaBed />,
    value: "50+",
    label: "Luxury Rooms",
  },
  {
    icon: <FaUsers />,
    value: "10K+",
    label: "Happy Guests",
  },
  {
    icon: <FaAward />,
    value: "15+",
    label: "Years Experience",
  },
  {
    icon: <FaStar />,
    value: "4.9",
    label: "Guest Rating",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="
        py-[64px]
        px-[30px]
        lg:px-6
        bg-[#08111f]
        overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Images */}
          <motion.div
            initial={{
              opacity: 0,
              x: -100,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src={about1}
                alt=""
                className="
                  rounded-[24px]
                  h-[220px]
                  md:h-[300px]
                  object-cover
                  w-full
                  hover:scale-105
                  duration-500
                "
              />

              <img
                src={about2}
                alt=""
                className="
                  rounded-[24px]
                  h-[280px]
                  md:h-[380px]
                  object-cover
                  w-full
                  mt-12
                  hover:scale-105
                  duration-500
                "
              />

              <img
                src={about3}
                alt=""
                className="
                  col-span-2
                  h-[250px]
                  md:h-[320px]
                  object-cover
                  rounded-[24px]
                  hover:scale-105
                  duration-500
                "
              />
            </div>

            {/* Floating Card */}
            <div
              className="
                absolute
                bottom-6
                left-6
                bg-yellow-500
                text-black
                px-6
                py-4
                rounded-2xl
                shadow-xl
              "
            >
              <h4 className="text-2xl font-bold">
                15+
              </h4>
              <p>Years of Excellence</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: 100,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
            }}
          >
            <span
              className="
                uppercase
                tracking-[4px]
                text-yellow-500
                text-sm
              "
            >
              About Our Hotel
            </span>

            <h2
              className="
                text-white
                text-4xl
                md:text-5xl
                font-bold
                mt-4
                leading-tight
              "
            >
              Luxury, Comfort &
              Unforgettable Experiences
            </h2>

            <p
              className="
                text-gray-400
                mt-6
                leading-relaxed
                text-lg
              "
            >
              Experience world-class
              hospitality in a destination
              designed for relaxation,
              elegance, and unforgettable
              memories. From luxurious
              accommodations to exceptional
              service, every moment is crafted
              to exceed expectations.
            </p>

            <p
              className="
                text-gray-400
                mt-4
                leading-relaxed
              "
            >
              Whether you're traveling for
              business, leisure, or a special
              occasion, our hotel offers
              premium amenities and a warm,
              welcoming atmosphere.
            </p>

            <button
              className="
                mt-8
                bg-yellow-500
                text-black
                px-8
                py-4
                rounded-full
                font-semibold
                hover:scale-105
                duration-300
              "
            >
              Discover More
            </button>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
          className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-5
            mt-20
          "
        >
          {stats.map((item, index) => (
            <div
              key={index}
              className="
                bg-white/5
                border
                border-white/10
                rounded-3xl
                p-6
                text-center
                backdrop-blur-md
                hover:-translate-y-2
                duration-300
              "
            >
              <div
                className="
                  text-yellow-500
                  text-3xl
                  flex
                  justify-center
                  mb-3
                "
              >
                {item.icon}
              </div>

              <h3
                className="
                  text-white
                  text-3xl
                  font-bold
                "
              >
                {item.value}
              </h3>

              <p className="text-gray-400 mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
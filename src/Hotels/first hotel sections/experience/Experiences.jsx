import { motion } from "framer-motion";
import experienceImg from "../../../assets/images/rooms/room.jpeg";

const stats = [
  {
    number: "15+",
    label: "Years Experience",
  },
  {
    number: "500+",
    label: "Happy Guests",
  },
  {
    number: "50+",
    label: "Luxury Rooms",
  },
  {
    number: "24/7",
    label: "Guest Support",
  },
];

export default function ExperienceSection() {
  return (
    <section
      className="
        py-[80px]
        md:py-[100px]
        lg:py-[120px]
        px-[30px]
        bg-[#0d1728]
        overflow-hidden
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          grid
          lg:grid-cols-2
          gap-16
          items-center
        "
      >
        {/* Image */}
        <motion.div
          initial={{
            opacity: 0,
            x: -80,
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
          <img
            src={experienceImg}
            alt="Luxury Hotel"
            className="
              rounded-[30px]
              w-full
              h-[600px]
              object-cover
            "
          />

          {/* Floating Badge */}
          <div
            className="
              absolute
              bottom-6
              left-6
              bg-white/10
              backdrop-blur-xl
              border
              border-white/10
              p-5
              rounded-2xl
            "
          >
            <h4
              className="
                text-yellow-500
                text-3xl
                font-bold
              "
            >
              4.9★
            </h4>

            <p className="text-white">
              Guest Rating
            </p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{
            opacity: 0,
            x: 80,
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
              text-yellow-500
              uppercase
              tracking-[4px]
              text-sm
            "
          >
            Luxury Experience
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
            Experience
            Exceptional Comfort
            & Hospitality
          </h2>

          <p
            className="
              text-gray-400
              mt-6
              leading-relaxed
            "
          >
            We combine luxury,
            comfort and world-class
            hospitality to create
            unforgettable experiences
            for every guest.
          </p>

          <p
            className="
              text-gray-400
              mt-4
              leading-relaxed
            "
          >
            From elegant suites to
            premium dining and
            personalized services,
            every detail is designed
            to exceed expectations.
          </p>

          {/* Stats */}
          <div
            className="
              grid
              grid-cols-2
              gap-8
              mt-12
            "
          >
            {stats.map((item) => (
              <div key={item.label}>
                <h3
                  className="
                    text-yellow-500
                    text-4xl
                    font-bold
                  "
                >
                  {item.number}
                </h3>

                <p
                  className="
                    text-gray-400
                    mt-2
                  "
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <button
            className="
              mt-12
              bg-gradient-to-r
              from-yellow-400
              via-yellow-500
              to-yellow-600
              text-black
              px-8
              py-4
              rounded-full
              font-semibold
              shadow-[0_15px_40px_rgba(234,179,8,.35)]
              hover:scale-105
              duration-300
            "
          >
            Discover More
          </button>
        </motion.div>
      </div>
    </section>
  );
}
import { motion } from "framer-motion";

const ExperienceRow = ({ item, reverse }) => {
  return (
    <div 
      className={`
      grid
      lg:grid-cols-2
      gap-12
      lg:gap-20
      items-center
      ${
        reverse
          ? "lg:[&>*:first-child]:order-2"
          : ""
      }
      `}
    >
      {/* Image */}

      <motion.div
        initial={{ opacity: 0, x: reverse ? 100 : -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-3xl"
      >
        <img
          src={item.image}
          alt={item.title}
          className="
          w-full
          h-[300px]
          md:h-[450px]
          object-cover
          transition
          duration-700
          hover:scale-105"
        />
      </motion.div>

      {/* Content */}

      <motion.div
        initial={{ opacity: 0, x: reverse ? -100 : 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span className="uppercase tracking-[4px] text-[#D4AF37] text-sm">
          Experience
        </span>

        <h3
          className="
          text-white
          text-3xl
          md:text-5xl
          font-bold
          mt-4"
        >
          {item.title}
        </h3>

        <p className="text-[#D4AF37] mt-4 text-lg">
          {item.subtitle}
        </p>

        <p className="text-gray-400 mt-6 leading-relaxed">
          {item.description}
        </p>

        <button
          className="
          mt-8
          bg-[#D4AF37]
          text-black
          px-8
          py-4
          rounded-full
          font-medium
          hover:scale-105
          transition"
        >
          Explore More
        </button>
      </motion.div>
    </div>
  );
};

export default ExperienceRow;
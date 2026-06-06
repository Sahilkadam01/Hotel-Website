import { motion } from "framer-motion";

const WhyChooseCard = ({ item }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="
      bg-white/5
      backdrop-blur-lg
      border
      border-white/10
      rounded-3xl
      p-8
      transition
      duration-300
      hover:border-[#D4AF37]"
    >
      <div className="text-5xl">{item.icon}</div>

      <h3 className="text-white text-2xl font-semibold mt-6">
        {item.title}
      </h3>

      <p className="text-gray-400 mt-4 leading-relaxed">
        {item.description}
      </p>
    </motion.div>
  );
};

export default WhyChooseCard;
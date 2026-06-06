import CountUp from "react-countup";

const CounterCard = ({
  end,
  suffix,
  title,
}) => {
  return (
    <div
      className="
      text-center
      bg-white/5
      backdrop-blur-lg
      border
      border-white/10
      rounded-3xl
      p-8"
    >
      <h3 className="text-[#D4AF37] text-5xl font-bold">
        <CountUp
          end={end}
          duration={3}
          enableScrollSpy
        />
        {suffix}
      </h3>

      <p className="text-gray-300 mt-4">
        {title}
      </p>
    </div>
  );
};

export default CounterCard;
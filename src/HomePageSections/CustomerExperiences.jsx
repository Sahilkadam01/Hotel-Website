import experiences from "../data/experiences/Experiences";
import ExperienceRow from "../HomePageSections/ExperienceRow";

const CustomerExperiences = () => {
  return (
    <section id="exper" className="py-16 md:py-24 lg:py-32 bg-[#111827] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center mb-20">
          <span className="uppercase tracking-[4px] text-[#D4AF37] text-sm">
            Luxury Lifestyle
          </span>

          <h2
            className="
            mt-4
            text-white
            font-bold
            text-4xl
            md:text-5xl
            lg:text-6xl"
          >
            Extraordinary Experiences
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-400">
            Beyond luxury stays, discover unforgettable moments
            crafted to inspire relaxation, indulgence, and adventure.
          </p>
        </div>

        {/* Experience Rows */}

        <div className="space-y-32">
          {experiences.map((item, index) => (
            <ExperienceRow
              key={index}
              item={item}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerExperiences;
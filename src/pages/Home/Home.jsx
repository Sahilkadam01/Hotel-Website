import Hero from "../../HomePageSections/Hero";
import FeaturedHotels from "../../HomePageSections/FeaturedHotels";
import CustomerExperiences from "../../HomePageSections/CustomerExperiences";
// import WhyChooseMain from "../../HomePageSections/WhyChooseMain";


function Home() {
  return (
    <>
      <Hero/>
      <FeaturedHotels/>
      <CustomerExperiences/>
      {/* <WhyChooseMain/> */}
    </>
  );
}

export default Home;
import React from "react";
import Navbar from "./component/navbar/Navbar";
import Hero from "./sections/heroBanner/Hero";
import Booking from "./sections/Booking/Booking";
import About from "./sections/aboutUs/About";
import Rooms from "./sections/rooms/Rooms";
import Gallery from "./sections/gallery/Gallery";
import Reviews from "./sections/reviews/Reviews";
import Offers from "./sections/offers/Offers";
import ExperienceSection from "./sections/experience/Experiences";
import Contact from "./sections/contact/Contact";




const App = () => {
  return (

    <>
    <Navbar/>
    
    <main>
      <section className="hero sec"> <Hero/></section>
      <section className="booking sec"><Booking/></section>
      <section className="about sec"><About/></section>
      <section className="rooms sec"><Rooms/></section>
      <section className="gallery sec"><Gallery/></section>
      <section className="reviews sec"><Reviews/></section>
      <section className="offers sec"><Offers/></section>
      <section className="experience sec"><ExperienceSection/></section>
    
      <section className="contact sec"><Contact/></section>


      


    </main>
    </>
  );
};

export default App;
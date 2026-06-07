import React from "react";
import Hero from "../../Hotels/third-hotel-sections/heroBanner/Hero";
import Contact from "../../Hotels/third-hotel-sections/contact/Contact";
import Booking from "../../Hotels/third-hotel-sections/Booking/Booking";
import About from "../../Hotels/third-hotel-sections/aboutUs/About";
import Rooms from "../../Hotels/third-hotel-sections/rooms/Rooms";
import Gallery from "../../Hotels/third-hotel-sections/gallery/Gallery";
import Reviews from "../../Hotels/third-hotel-sections/reviews/Reviews";
import Offers from "../../Hotels/third-hotel-sections/offers/Offers";
import ExperienceSection from "../../Hotels/third-hotel-sections/experience/Experiences";


const ThirdHotel = () => {
  return (

    <>
      <section className="third-hotel ">
      <div className="hero sec"> <Hero/></div>
      <div className="booking sec"><Booking/></div>
      <div className="about sec"><About/></div>
      <div className="rooms sec"><Rooms/></div>
      <div className="gallery sec"><Gallery/></div>
      <div className="reviews sec"><Reviews/></div>
      <div className="offers sec"><Offers/></div>
      <div className="experience sec"><ExperienceSection/></div>
      <div className="contact sec"><Contact/></div>
      </section>
    </>
  );
};

export default ThirdHotel;
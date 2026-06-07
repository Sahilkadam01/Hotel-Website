import React from "react";
import Hero from "../../Hotels/first-hotel-sections/heroBanner/Hero";
import Contact from "../../Hotels/first-hotel-sections/contact/Contact";
import Booking from "../../Hotels/first-hotel-sections/Booking/Booking";
import About from "../../Hotels/first-hotel-sections/aboutUs/About";
import Rooms from "../../Hotels/first-hotel-sections/rooms/Rooms";
import Gallery from "../../Hotels/first-hotel-sections/gallery/Gallery";
import Reviews from "../../Hotels/first-hotel-sections/reviews/Reviews";
import Offers from "../../Hotels/first-hotel-sections/offers/Offers";
import ExperienceSection from "../../Hotels/first-hotel-sections/experience/Experiences";


const FirstHotel = () => {
  return (

    <>
   <section className="first-hotel ">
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

export default FirstHotel;
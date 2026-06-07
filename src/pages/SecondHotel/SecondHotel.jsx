import React from "react";
import Hero from "../../Hotels/second-hotel-sections/heroBanner/Hero";
import Contact from "../../Hotels/second-hotel-sections/contact/Contact";
import Booking from "../../Hotels/second-hotel-sections/Booking/Booking";
import About from "../../Hotels/second-hotel-sections/aboutUs/About";
import Rooms from "../../Hotels/second-hotel-sections/rooms/Rooms";
import Gallery from "../../Hotels/second-hotel-sections/gallery/Gallery";
import Reviews from "../../Hotels/second-hotel-sections/reviews/Reviews";
import Offers from "../../Hotels/second-hotel-sections/offers/Offers";
import ExperienceSection from "../../Hotels/second-hotel-sections/experience/Experiences";


const secondHotel = () => {
  return (

    <>
    <section className="second-hotel ">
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

export default secondHotel;
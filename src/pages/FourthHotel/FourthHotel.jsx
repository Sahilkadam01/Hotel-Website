import React from "react";
import Hero from "../../Hotels/fourth-hotel-sections/heroBanner/Hero";
import Contact from "../../Hotels/fourth-hotel-sections/contact/Contact";
import Booking from "../../Hotels/fourth-hotel-sections/Booking/Booking";
import About from "../../Hotels/fourth-hotel-sections/aboutUs/About";
import Rooms from "../../Hotels/fourth-hotel-sections/rooms/Rooms";
import Gallery from "../../Hotels/fourth-hotel-sections/gallery/Gallery";
import Reviews from "../../Hotels/fourth-hotel-sections/reviews/Reviews";
import Offers from "../../Hotels/fourth-hotel-sections/offers/Offers";
import ExperienceSection from "../../Hotels/fourth-hotel-sections/experience/Experiences";


const FourthHotel = () => {
  return ( 

    <>
      <section className="fourth-hotel ">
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

export default FourthHotel;
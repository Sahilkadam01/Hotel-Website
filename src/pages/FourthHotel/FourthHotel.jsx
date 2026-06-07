import React from "react";
import Hero from "../../Hotels/second hotel sections/heroBanner/Hero";
import Contact from "../../Hotels/second hotel sections/contact/Contact";
import Booking from "../../Hotels/second hotel sections/Booking/Booking";
import About from "../../Hotels/second hotel sections/aboutUs/About";
import Rooms from "../../Hotels/second hotel sections/rooms/Rooms";
import Gallery from "../../Hotels/second hotel sections/gallery/Gallery";
import Reviews from "../../Hotels/second hotel sections/reviews/Reviews";
import Offers from "../../Hotels/second hotel sections/offers/Offers";
import ExperienceSection from "../../Hotels/second hotel sections/experience/Experiences";


const FourthHotel = () => {
  return ( 

    <>
      <section className="hero sec"> <Home/></section>
      <section className="booking sec"><Booking/></section>
      <section className="about sec"><About/></section>
      <section className="rooms sec"><Rooms/></section>
      <section className="gallery sec"><Gallery/></section>
      <section className="reviews sec"><Reviews/></section>
      <section className="offers sec"><Offers/></section>
      <section className="experience sec"><ExperienceSection/></section>
      <section className="contact sec"><Contact/></section>
    </>
  );
};

export default FourthHotel;
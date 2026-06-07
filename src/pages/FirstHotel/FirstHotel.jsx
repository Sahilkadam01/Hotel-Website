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
      <section className="hero sec"> <Hero/></section>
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

export default FirstHotel;
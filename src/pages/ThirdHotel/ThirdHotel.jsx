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

export default ThirdHotel;
import React, { useState, useEffect, useRef } from 'react';
import Header from '../Component/Header';
import Footer from '../Component/Footer';
import AboutSlider from '../Component/AboutSlider';


import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-page">
      <Header />
      
      {/* ================= ABOUT SECTION ================= */}
      <section className="about-wrapper">
        {/* TOP LEFT */}
        <div className="about-title">
          <h1>SPORTS BAR & GRILL</h1>
        </div>

        {/* TOP RIGHT SLIDER */}
        <AboutSlider />

        {/* BOTTOM LEFT IMAGE */}
        <div className="about-image"></div>

        {/* BOTTOM RIGHT TEXT */}
        <div className="about-text">
          <h2>ABOUT US</h2>
          <p>
            At Divine Wolf, dining is more than a meal — it's an experience crafted with purpose, passion, and
            creativity. Rooted in tradition yet driven by innovation, our kitchen brings together time-honored
            techniques and modern flavors to create dishes that are bold, memorable, and deeply satisfying.
          </p>
          <p>
            We carefully source high-quality ingredients and transform them into chef-driven creations that
            celebrate freshness, balance, and flavor. From our signature entrées to thoughtfully curated seasonal
            specials, every plate is designed to tell a story and awaken your senses.
          </p>
          <p>
            Whether you're joining us for a relaxed lunch, an energetic dinner, or a special celebration with family
            and friends, Divine Wolf offers an inviting atmosphere paired with warm hospitality and exceptional
            service. We believe great food has the power to bring people together, create lasting memories, and turn
            ordinary moments into something extraordinary.
          </p>
          <p>
            At Divine Wolf, we don't just serve food — we craft experiences, ignite cravings, and leave impressions
            that keep you coming back for more.
          </p>
        </div>
      </section>

      {/* ================= MAP SECTION ================= */}
      {/* <AboutMap /> */}
      
      <Footer />
    </div>
  );
};

export default AboutPage;
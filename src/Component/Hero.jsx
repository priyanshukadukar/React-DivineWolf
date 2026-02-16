import React, { useEffect, useRef } from "react";
import "./Hero.css";
import heroVideo from "../assets/hero.mp4";

const Hero = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Autoplay blocked:", error);
      });
    }
  }, []);

  return (
    <section className="hero">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        loop
        src={heroVideo}
      />
    </section>
  );
};

export default Hero;

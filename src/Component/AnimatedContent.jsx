import React, { useEffect, useRef } from "react";
import "./AnimatedContent.css";
import foodImage from "../assets/food.jpg"; // ✅ FIXED PATH

/* ================= HERO CONTENT COMPONENT ================= */
const HeroContent = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="hero-container">
      <div className="content-wrapper">
        <h1 className="main-title">UNLEASH THE EXPERIENCE</h1>
        <p className="tagline">
          Where bold flavors meet unforgettable moments.
        </p>
        <p className="description">
          At Divine Wolf, we blend culinary artistry with a fierce passion for
          great food, crafted experiences, and community connection.
        </p>
        <button className="cta-button">READ MORE</button>
      </div>
    </div>
  );
};

/* ================= FUSION SECTION COMPONENT ================= */
const FusionSection = () => {
  const leftElementsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.3 }
    );

    leftElementsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      leftElementsRef.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !leftElementsRef.current.includes(el)) {
      leftElementsRef.current.push(el);
    }
  };

  return (
    <section className="fusion-section">
      <div className="fusion-content">
        <h1 ref={addToRefs} className="animate-left">
          SAVOR THE FLAVOR
        </h1>

        <h3
          ref={addToRefs}
          className="animate-left"
          style={{ transitionDelay: ".15s" }}
        >
          Unleash Taste Like Never Before
        </h3>

        <p
          ref={addToRefs}
          className="animate-left"
          style={{ transitionDelay: ".3s" }}
        >
          From chef-crafted signature dishes to a bold and diverse menu, Divine Wolf delivers something for every
                craving. Whether you're in the mood for savory starters, perfectly grilled entrées, handcrafted
                specialties, or indulgent favorites, our menu is designed to excite your palate. Explore our daily
                selections and discover why Divine Wolf is becoming the go-to destination for unforgettable dining
                experiences.
        </p>

        <a
          href="/menu"
          className="btn animate-left"
          ref={addToRefs}
          style={{ transitionDelay: ".45s" }}
        >
          MENU
        </a>
      </div>

      <div className="fusion-image">
        <img
          src={foodImage}
          alt="Divine Wolf Burger"
          loading="lazy"
        />
      </div>
    </section>
  );
};

/* ================= MAIN COMPONENT ================= */
const AnimatedContent = () => {
  return (
    <>
      <HeroContent />
      <FusionSection />
    </>
  );
};

export default AnimatedContent;

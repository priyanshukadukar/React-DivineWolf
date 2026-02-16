import React, { useState, useEffect, useCallback, useRef } from 'react';
import './AboutSlider.css';

const AboutSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const timerRef = useRef(null);
  const sliderRef = useRef(null);

  const slides = [
    {
      id: 1,
      url: 'https://static.spotapps.co/website_images/ab_websites/523381_website_v1/about1.jpg',
      alt: 'Divine Wolf restaurant interior'
    },
    {
      id: 2,
      url: 'https://static.spotapps.co/website_images/ab_websites/523381_website_v1/about2.jpg',
      alt: 'Divine Wolf food presentation'
    },
    {
      id: 3,
      url: 'https://static.spotapps.co/website_images/ab_websites/523381_website_v1/about3.jpg',
      alt: 'Divine Wolf dining experience'
    }
  ];

  const totalSlides = slides.length;

  // Show slide function
  const showSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  // Next slide
  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  }, [totalSlides]);

  // Previous slide
  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Auto slide functionality
  const startAutoSlide = useCallback(() => {
    if (!isHovering) {
      timerRef.current = setInterval(nextSlide, 5000);
    }
  }, [nextSlide, isHovering]);

  const stopAutoSlide = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const resetAutoSlide = useCallback(() => {
    stopAutoSlide();
    startAutoSlide();
  }, [stopAutoSlide, startAutoSlide]);

  // Handle dot click
  const handleDotClick = (index) => {
    showSlide(index);
    resetAutoSlide();
  };

  // Handle arrow click
  const handlePrevClick = () => {
    prevSlide();
    resetAutoSlide();
  };

  const handleNextClick = () => {
    nextSlide();
    resetAutoSlide();
  };

  // Start auto slide on mount
  useEffect(() => {
    startAutoSlide();
    
    // Cleanup on unmount
    return () => {
      stopAutoSlide();
    };
  }, [startAutoSlide, stopAutoSlide]);

  return (
    <div 
      className="about-slider"
      ref={sliderRef}
      onMouseEnter={() => {
        setIsHovering(true);
        stopAutoSlide();
      }}
      onMouseLeave={() => {
        setIsHovering(false);
        startAutoSlide();
      }}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.url})` }}
          role="img"
          aria-label={slide.alt}
        />
      ))}

      <div className="arrow left" onClick={handlePrevClick}>
        &#10094;
      </div>
      <div className="arrow right" onClick={handleNextClick}>
        &#10095;
      </div>

      <div className="dots">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => handleDotClick(index)}
            role="button"
            tabIndex={0}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default AboutSlider;
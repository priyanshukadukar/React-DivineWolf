import React, { useState, useEffect, useRef, useCallback } from 'react';
import './CateringReviews.css';

// ================= CATERING SECTION COMPONENT =================
const CateringSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('[class*="catering-scroll"]');
            elements.forEach((el) => el.classList.add('catering-scroll-show'));
          }
        });
      },
      { threshold: 0.4 }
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
    <>
      <section ref={sectionRef} className="catering-scroll-section">
        <div className="catering-scroll-content">
          <h1 className="catering-scroll-title">CATERING</h1>
          <h3 className="catering-scroll-subtitle">
            Elevate Every Occasion with Divine Wolf Catering
          </h3>
          <p className="catering-scroll-text">
            Bring bold flavors and exceptional quality to your next event with Divine Wolf Catering. From intimate
            gatherings to large-scale celebrations, our chef-driven menus are crafted with fresh, premium
            ingredients to impress every guest. Let us create a customized dining experience that turns your event
            into something truly unforgettable.
          </p>
          <a href="/catering" className="catering-scroll-btn">
            CATERING
          </a>
        </div>
      </section>
      <div className="top-red"></div>
    </>
  );
};

// ================= REVIEW SLIDER COMPONENT =================
const ReviewSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);
  const timerRef = useRef(null);
  const reviewsSectionRef = useRef(null);
  const slidesRef = useRef(null);

  // Reviews data
  const reviews = [
    {
      id: 1,
      source: 'Google',
      reviewer: 'Chris B',
      stars: 5,
      text: 'Truly delicious quality of food. Very fresh cooked very well. The staff is very friendly and educational. The attention to detail in the kitchen is unmatched in the region.'
    },
    {
      id: 2,
      source: 'Google',
      reviewer: 'Jenn R',
      stars: 5,
      text: 'Cannot say enough great things about this establishment. The food was AMAZING. Oysters were fresh and delicious. We will 100% be back and recommend.'
    },
    {
      id: 3,
      source: 'Google',
      reviewer: 'Ashley',
      stars: 5,
      text: 'Got the oysters Rockefeller for the appetizer and they were amazing as always. Shrimp and scallop Cajun pasta was very yummy. Solid restaurant.'
    }
  ];

  const totalSlides = reviews.length;

  // Generate stars
  const renderStars = (count) => {
    return '★'.repeat(count);
  };

  // Update slide position
  useEffect(() => {
    if (slidesRef.current) {
      slidesRef.current.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
  }, [currentIndex]);

  // Next slide
  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
  }, [totalSlides]);

  // Previous slide
  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Go to specific slide
  const goToSlide = (index) => {
    setCurrentIndex(index);
    if (autoPlayEnabled) resetTimer();
  };

  // Timer functions
  const startAutoPlay = useCallback(() => {
    if (autoPlayEnabled && !isPlaying) {
      setIsPlaying(true);
      timerRef.current = setInterval(nextSlide, 5000);
    }
  }, [autoPlayEnabled, isPlaying, nextSlide]);

  const stopAutoPlay = useCallback(() => {
    if (isPlaying) {
      setIsPlaying(false);
      clearInterval(timerRef.current);
    }
  }, [isPlaying]);

  const resetTimer = useCallback(() => {
    if (autoPlayEnabled && isPlaying) {
      clearInterval(timerRef.current);
      timerRef.current = setInterval(nextSlide, 5000);
    }
  }, [autoPlayEnabled, isPlaying, nextSlide]);

  const toggleAutoPlay = () => {
    if (autoPlayEnabled) {
      if (isPlaying) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    }
  };

  // Intersection Observer for auto-play based on visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (autoPlayEnabled) startAutoPlay();
          } else {
            stopAutoPlay();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (reviewsSectionRef.current) {
      observer.observe(reviewsSectionRef.current);
    }

    return () => {
      if (reviewsSectionRef.current) {
        observer.unobserve(reviewsSectionRef.current);
      }
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [autoPlayEnabled, startAutoPlay, stopAutoPlay]);

  // Handle manual navigation
  const handleNext = () => {
    nextSlide();
    if (autoPlayEnabled) resetTimer();
  };

  const handlePrev = () => {
    prevSlide();
    if (autoPlayEnabled) resetTimer();
  };

  return (
    <section ref={reviewsSectionRef} className="reviews">
      <h1>REVIEWS</h1>
      <div className="slider-wrapper">
        <button className="arrow" onClick={handlePrev} aria-label="Previous review">
          <i className="fas fa-chevron-left"></i>
        </button>
        
        <div className="slider">
          <div className="quote-icon quote-left">"</div>
          <div className="slides" id="slides" ref={slidesRef}>
            {reviews.map((review) => (
              <div key={review.id} className="slide">
                <div className="source">Review by - {review.source}</div>
                <div className="reviewer">
                  {review.reviewer}: <span className="stars">{renderStars(review.stars)}</span>
                </div>
                <div className="review-text">{review.text}</div>
              </div>
            ))}
          </div>
          <div className="quote-icon quote-right">"</div>
        </div>
        
        <button className="arrow" onClick={handleNext} aria-label="Next review">
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      {/* Dots Navigation */}
      <div className="dots">
        {reviews.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(i)}
            role="button"
            tabIndex={0}
            aria-label={`Go to review ${i + 1}`}
          />
        ))}
      </div>

      {/* Controls */}
      <div className="controls">
        <button 
          className="pause" 
          onClick={toggleAutoPlay}
          aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
      </div>
    </section>
  );
};

// ================= MAIN COMPONENT =================
const CateringReviews = () => {
  return (
    <>
      <CateringSection />
      <ReviewSlider />
    </>
  );
};

export default CateringReviews;
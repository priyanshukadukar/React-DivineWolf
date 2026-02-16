import React, { useEffect, useRef } from 'react';
import './HookahMenu.css'; // Create this CSS file with the styles
import Header from '../Component/Header';

const HookahMenu = () => {
  const sectionRefs = useRef([]);
  const flavorItemsRef = useRef([]);
  const hookahImagesRef = useRef([]);

  // Add to refs arrays
  const addToSectionRefs = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const addToFlavorItemsRef = (el) => {
    if (el && !flavorItemsRef.current.includes(el)) {
      flavorItemsRef.current.push(el);
    }
  };

  const addToHookahImagesRef = (el) => {
    if (el && !hookahImagesRef.current.includes(el)) {
      hookahImagesRef.current.push(el);
    }
  };

  // Handle reservation
  const makeReservation = () => {
    alert("Reservation system coming soon! Please call (555) 123-4567 to book your hookah lounge experience.");
  };

  // Handle flavor click
  const handleFlavorClick = (flavorName, isPremium) => {
    const price = isPremium ? '$18.99' : '$14.99';
    alert(`You selected: ${flavorName}\nPrice: ${price}`);
  };

  // Handle navigation
  const navigateTo = (path) => {
    window.location.href = path;
  };

  useEffect(() => {
    // ================= SCROLL ANIMATIONS =================
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
        }
      });
    }, observerOptions);

    // Observe all menu sections and allergy notice
    sectionRefs.current.forEach(section => {
      observer.observe(section);
    });

    // ================= HOVER EFFECTS =================
    const handleMouseEnter = (e) => {
      const item = e.currentTarget;
      item.style.backgroundColor = 'rgba(192, 0, 0, 0.05)';
      item.style.borderRadius = '5px';
      item.style.padding = '12px 10px';
      item.style.transform = 'translateX(5px)';
      item.style.transition = 'all 0.3s ease';
    };

    const handleMouseLeave = (e) => {
      const item = e.currentTarget;
      item.style.backgroundColor = '';
      item.style.borderRadius = '';
      item.style.padding = '12px 0';
      item.style.transform = '';
    };

    flavorItemsRef.current.forEach(item => {
      item.addEventListener('mouseenter', handleMouseEnter);
      item.addEventListener('mouseleave', handleMouseLeave);
    });

    // ================= IMAGE ERROR HANDLING =================
    const handleImageError = (e) => {
      e.target.src = 'https://images.unsplash.com/photo-1590070034460-4c7b3a8b1c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
    };

    hookahImagesRef.current.forEach(img => {
      img.addEventListener('error', handleImageError);
    });

    // Cleanup
    return () => {
      observer.disconnect();
      
      flavorItemsRef.current.forEach(item => {
        item.removeEventListener('mouseenter', handleMouseEnter);
        item.removeEventListener('mouseleave', handleMouseLeave);
      });

      hookahImagesRef.current.forEach(img => {
        img.removeEventListener('error', handleImageError);
      });
    };
  }, []);

  // Data arrays for flavors
  const regularFlavors = [
    'Watermelon Mint', 'Gum With Cinnamon', 'Blueberry Mint', 'Grape Mint',
    'Mint', 'Kiwi', 'Strawberry', 'Mango', 'Blueberry', 'Orange'
  ];

  const premiumFlavors = [
    'Astro Toy', 'Queen Bee', 'Magic Love', 'Dream Scape', 'Harley Quinn',
    'One-Man Punch', 'Diamond Dust', 'Watermelon Mist', 'Grape', 'Blueberry',
    'Watermelon', 'Dream Scape', 'Magic Love', 'Blueberry Mint', 'Mango', 'Orange'
  ];

  const addOns = [
    { name: 'House Bourbon', icon: 'fa-whiskey-glass' },
    { name: 'Ice Tip', icon: 'fa-snowflake' },
    { name: 'House Tequila', icon: 'fa-martini-glass-citrus' },
    { name: 'Soda', icon: 'fa-glass-water' },
    { name: 'Red-Bull', icon: 'fa-bolt' },
    { name: 'Fruit Juice', icon: 'fa-apple-whole' }
  ];

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1590070034460-4c7b3a8b1c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      alt: 'Hookah Setup',
      caption: 'Premium Hookah Setups'
    },
    {
      src: 'https://images.unsplash.com/photo-1590070034415-7c5e7c51616a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      alt: 'Hookah Flavors',
      caption: 'Exquisite Flavors'
    },
    {
      src: 'https://images.unsplash.com/photo-1587502536575-6dfba0a6e017?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      alt: 'Lounge Atmosphere',
      caption: 'Lounge Atmosphere'
    }
  ];

  return (
    <>
      {/* ================= HERO ================= */}
      
      <section className="menu-hero">
           <Header />
        <div>
          <h1>DIVINE WOLF</h1>
          <div className="subtitle">LOUNGE</div>
          <div className="hookah-subtitle">HOOKAH MENU</div>
        </div>
      </section>

      {/* ================= MENU GRID CONTENT ================= */}
      <div className="menu-grid-container">
        {/* LEFT COLUMN - HOOKAH FLAVORS */}
        <section 
          className="menu-section" 
          ref={addToSectionRefs}
        >
          <h2 className="section-title">HOOKAH FLAVORS</h2>
          <p className="section-description">Experience premium shisha in a luxurious lounge setting</p>

          {/* Hookah Image Gallery */}
          <div className="hookah-gallery">
            {galleryImages.map((image, index) => (
              <div className="hookah-image" key={index}>
                <img 
                  src={image.src} 
                  alt={image.alt}
                  ref={addToHookahImagesRef}
                />
                <div className="hookah-caption">{image.caption}</div>
              </div>
            ))}
          </div>

          {/* Price Header */}
          <div className="price-header">
            <div className="price-label">Regular Flavor</div>
            <div className="price-tag">$14.99</div>
          </div>

          <div className="price-header">
            <div className="price-label">Premium Flavor</div>
            <div className="price-tag premium">$18.99</div>
          </div>

          {/* Flavor Columns */}
          <div className="flavor-columns">
            {/* Regular Flavors Column */}
            <div className="flavor-column">
              <h3 className="column-title">Regular Flavors</h3>
              <ul className="flavor-list">
                {regularFlavors.map((flavor, index) => (
                  <li 
                    className="flavor-item" 
                    key={index}
                    ref={addToFlavorItemsRef}
                    onClick={() => handleFlavorClick(flavor, false)}
                  >
                    <i className="fas fa-smoking"></i>
                    <span className="flavor-name">{flavor}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium Flavors Column */}
            <div className="flavor-column">
              <h3 className="column-title">Premium Flavors</h3>
              <ul className="flavor-list">
                {premiumFlavors.map((flavor, index) => (
                  <li 
                    className="flavor-item" 
                    key={index}
                    ref={addToFlavorItemsRef}
                    onClick={() => handleFlavorClick(flavor, true)}
                  >
                    <i className="fas fa-crown"></i>
                    <span className="flavor-name">{flavor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN - ADD-ONS & INFO */}
        <section 
          className="menu-section" 
          ref={addToSectionRefs}
        >
          <h2 className="section-title">ADD-ONS & EXTRAS</h2>
          <p className="section-description">Enhance your hookah experience with premium add-ons</p>

          {/* Adds On Section */}
          <div className="addons-section">
            <h3 className="addons-title">Adds On</h3>
            <div className="addons-grid">
              {addOns.map((addon, index) => (
                <div className="addon-item" key={index}>
                  <div className="addon-icon">
                    <i className={`fas ${addon.icon}`}></i>
                  </div>
                  <div className="addon-name">{addon.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hookah Info Box */}
          <div className="info-box">
            <h3 className="info-title">Premium Hookah Experience</h3>
            <p className="info-text">
              Enjoy our carefully curated selection of hookah flavors in our luxurious lounge setting. 
              Each hookah is prepared by our expert staff using premium shisha and the finest quality coals 
              for the perfect smoking experience.
            </p>
          </div>

          {/* Hookah Packages */}
          <div style={{ marginTop: '40px' }}>
            <h3 style={{ color: '#000', marginBottom: '15px', textAlign: 'center' }}>Hookah Packages</h3>
            <div style={{ background: '#f0f7ff', padding: '25px', borderRadius: '10px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                <div style={{ background: '#fff', padding: '15px', borderRadius: '8px', textAlign: 'center', border: '2px solid #c00000' }}>
                  <h4 style={{ color: '#c00000', marginBottom: '10px' }}>Double Flavor</h4>
                  <p style={{ color: '#666', marginBottom: '10px', fontSize: '0.9rem' }}>Mix two regular flavors of your choice</p>
                  <div style={{ fontWeight: 'bold', color: '#000', fontSize: '1.3rem' }}>$24.99</div>
                </div>

                <div style={{ background: '#fff', padding: '15px', borderRadius: '8px', textAlign: 'center', border: '2px solid #f9cd2f' }}>
                  <h4 style={{ color: '#000', marginBottom: '10px' }}>Premium Combo</h4>
                  <p style={{ color: '#666', marginBottom: '10px', fontSize: '0.9rem' }}>One premium flavor with ice tip</p>
                  <div style={{ fontWeight: 'bold', color: '#000', fontSize: '1.3rem' }}>$22.99</div>
                </div>
              </div>
            </div>
          </div>

          {/* Lounge Hours */}
          <div style={{ marginTop: '40px', background: '#000', color: '#fff', padding: '25px', borderRadius: '10px' }}>
            <h3 style={{ color: '#f9cd2f', marginBottom: '15px', textAlign: 'center' }}>Lounge Hours</h3>
            <div style={{ textAlign: 'center', lineHeight: '1.8' }}>
              <div>Monday - Thursday: 5:00 PM - 12:00 AM</div>
              <div>Friday - Saturday: 4:00 PM - 2:00 AM</div>
              <div>Sunday: 6:00 PM - 11:00 PM</div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '15px', color: '#f9cd2f' }}>
              <i className="fas fa-exclamation-circle"></i> 21+ only after 9:00 PM
            </div>
          </div>

          <div className="allergy-notice" style={{ marginTop: '40px' }}>
            <p><strong>Age Restriction:</strong> Hookah service is available to guests 18 years and older. Valid ID required.</p>
          </div>
        </section>
      </div>

      {/* ================= ALLERGY NOTICE ================= */}
      <div className="allergy-notice" ref={addToSectionRefs}>
        <p><strong>Important Notice:</strong> An 18% gratuity is applied to groups of 6 or more. Hookah setup requires a minimum purchase of one beverage per person.</p>
      </div>

      {/* ================= ORDER BUTTONS ================= */}
      <div className="order-buttons">
        <button 
          className="order-btn secondary" 
          onClick={() => navigateTo('drink.html')}
        >
          <i className="fas fa-glass-martini-alt"></i> VIEW DRINK MENU
        </button>
        <button 
          className="order-btn primary" 
          onClick={makeReservation}
        >
          <i className="fas fa-calendar-check"></i> MAKE RESERVATION
        </button>
      </div>
    </>
  );
};

export default HookahMenu;
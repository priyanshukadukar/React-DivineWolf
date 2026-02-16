import React, { useState, useEffect, useRef } from 'react';
import Header from '../Component/Header';
import Footer from '../Component/Footer';
import './DrinkPage.css';

const DrinkPage = () => {
  const [fadeInElements, setFadeInElements] = useState([]);
  const sectionRefs = useRef([]);
  const menuItemRefs = useRef([]);
  const specialItemRefs = useRef([]);

  // Drink data
  const specialtyShots = [
    { name: "Black Russian", description: "A classic coffee liqueur and vodka combination", price: "$6.99", icon: "fa-glass-whiskey" },
    { name: "Black Velvet", description: "Guinness and champagne - a smooth and elegant shot", price: "$7.99", image: "https://images.unsplash.com/photo-1568992447640-7c85c9b9015a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" },
    { name: "Blue Kamikaze", description: "Vodka, blue curaçao, and lime juice - bright and citrusy", price: "$6.99" },
    { name: "Buttery Nipple", description: "Butterscotch schnapps and Irish cream - smooth and sweet", price: "$6.99" },
    { name: "Classic Lemon Drop", description: "Vodka, lemon juice, and sugar - tart and refreshing", price: "$6.99" },
    { name: "Cranberry Cookie", description: "A festive blend of cranberry and cookie flavors", price: "$7.99" },
    { name: "LOVE IN BEEVILLE", description: "Our signature romantic shot - a Beeville favorite", price: "$8.99" },
    { name: "Divine Rose", description: "Elegant floral notes with a hint of sweetness", price: "$7.99" },
    { name: "Green Tea", description: "Jameson, peach schnapps, and sour mix - not actually tea!", price: "$7.99" },
    { name: "Jagerbomb", description: "Jägermeister dropped into Red Bull - an energy boost", price: "$8.99" },
    { name: "Liquid Marijuana", description: "A green tropical blend of rum, melon liqueur, and pineapple", price: "$7.99" },
    { name: "Scooby Snack", description: "Melon liqueur, coconut rum, and pineapple - fun and tropical", price: "$7.99" },
    { name: "Sweet Tart", description: "Just like the candy - sweet, tangy, and fruity", price: "$6.99" },
    { name: "Texas Boilermaker shot", description: "Whiskey dropped into beer - a Texas-sized shot", price: "$8.99" },
    { name: "Vegas Bomb", description: "Crown Royal, peach schnapps, and cranberry - a Vegas favorite", price: "$8.99" },
    { name: "White Gummy Bear", description: "Tastes just like the candy - sweet and fruity", price: "$7.99" },
    { name: "Blue Balls", description: "Our most popular signature shot - a Beeville legend", price: "$9.99", signature: true }
  ];

  const beerWine = [
    { name: "Domestic Beers", description: "Budweiser, Coors Light, Miller Lite, Bud Light", price: "$4.99" },
    { name: "Craft & Import Beers", description: "Selection varies seasonally - ask your server", price: "$6.99" },
    { name: "House Wines", description: "Red, White, and Rosé selections by the glass", price: "$7.99" }
  ];

  const nonAlcoholic = [
    { name: "Soft Drinks", description: "Coke, Diet Coke, Sprite, Dr Pepper, Iced Tea", price: "$2.99" },
    { name: "Lemonade", description: "Freshly squeezed lemonade, sweet or tart", price: "$3.99" },
    { name: "Coffee & Tea", description: "Fresh brewed coffee, assorted teas", price: "$2.99" }
  ];

  const shotSpecials = [
    { name: "3 SHOTS", description: "Pick any 3 shots from our specialty selection", price: "$18.99" },
    { name: "5 SHOTS", description: "Pick any 5 shots - perfect for sharing", price: "$28.99" },
    { name: "SHOT WHEEL", description: "Spin the wheel for a surprise shot!", price: "$7.99" },
    { name: "BEEVILLE SAMPLER", description: "LOVE IN BEEVILLE, Blue Balls, and one random shot", price: "$22.99" }
  ];

  const happyHourSpecials = [
    { name: "Domestic Drafts", price: "$3.50" },
    { name: "House Wines", price: "$5.50" },
    { name: "Selected Shots", price: "$5.99" }
  ];

  const galleryImages = [
    { url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", caption: "Signature Cocktails" },
    { url: "https://images.unsplash.com/photo-1586942352429-5a7a31e5fd2e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", caption: "Craft Beer" },
    { url: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", caption: "Specialty Shots" }
  ];

  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          setFadeInElements(prev => [...prev, entry.target]);
        }
      });
    }, observerOptions);

    // Observe all sections
    sectionRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Add hover effects to menu items
  useEffect(() => {
    const handleMouseEnter = (e) => {
      const item = e.currentTarget;
      item.style.backgroundColor = '#f9f9f9';
      item.style.paddingLeft = '15px';
      item.style.paddingRight = '15px';
      item.style.marginLeft = '-15px';
      item.style.marginRight = '-15px';
    };

    const handleMouseLeave = (e) => {
      const item = e.currentTarget;
      item.style.backgroundColor = '';
      item.style.paddingLeft = '';
      item.style.paddingRight = '';
      item.style.marginLeft = '';
      item.style.marginRight = '';
    };

    menuItemRefs.current.forEach(ref => {
      if (ref) {
        ref.addEventListener('mouseenter', handleMouseEnter);
        ref.addEventListener('mouseleave', handleMouseLeave);
      }
    });

    return () => {
      menuItemRefs.current.forEach(ref => {
        if (ref) {
          ref.removeEventListener('mouseenter', handleMouseEnter);
          ref.removeEventListener('mouseleave', handleMouseLeave);
        }
      });
    };
  }, []);

  // Add hover effects to special items
  useEffect(() => {
    const handleMouseEnter = (e) => {
      const item = e.currentTarget;
      item.style.transform = 'translateY(-5px)';
      item.style.boxShadow = '0 5px 15px rgba(192, 0, 0, 0.1)';
      item.style.borderColor = '#c00000';
    };

    const handleMouseLeave = (e) => {
      const item = e.currentTarget;
      item.style.transform = '';
      item.style.boxShadow = '';
      item.style.borderColor = '';
    };

    specialItemRefs.current.forEach(ref => {
      if (ref) {
        ref.addEventListener('mouseenter', handleMouseEnter);
        ref.addEventListener('mouseleave', handleMouseLeave);
      }
    });

    return () => {
      specialItemRefs.current.forEach(ref => {
        if (ref) {
          ref.removeEventListener('mouseenter', handleMouseEnter);
          ref.removeEventListener('mouseleave', handleMouseLeave);
        }
      });
    };
  }, []);

  // Functions
  const orderOnline = () => {
    alert("Order Online feature coming soon! You'll be redirected to our online ordering system.");
  };

  const downloadMenu = () => {
    alert("Menu PDF download starting...");
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Divine-Wolf-Drink-Menu.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Add refs to arrays
  const addToSectionRefs = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  const addToMenuItemRefs = (el) => {
    if (el && !menuItemRefs.current.includes(el)) {
      menuItemRefs.current.push(el);
    }
  };

  const addToSpecialItemRefs = (el) => {
    if (el && !specialItemRefs.current.includes(el)) {
      specialItemRefs.current.push(el);
    }
  };

  return (
    <div className="drink-page">
      <Header />

      {/* Hero Section */}
      <section className="menu-hero">
        <div>
          <h1>SPORTS BAR & GRILL</h1>
          <div className="subtitle">- DRINK -</div>
        </div>
      </section>

      {/* Menu Grid Container */}
      <div className="menu-grid-container">
        {/* DRINKS & COCKTAILS SECTION - LEFT COLUMN */}
        <section 
          className="menu-section" 
          ref={addToSectionRefs}
        >
          <h2 className="section-title">DRINKS & COCKTAILS</h2>
          <p className="section-description">Best dam shots in Beeville</p>
          
          {/* Drink Image Gallery */}
          <div className="drink-gallery">
            {galleryImages.map((image, index) => (
              <div key={index} className="drink-image">
                <img 
                  src={image.url} 
                  alt={image.caption}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1541557435984-1c79685a082b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
                  }}
                />
                <div className="drink-caption">{image.caption}</div>
              </div>
            ))}
          </div>
          
          {/* Specialty Shots Category */}
          <div className="menu-category">
            <h3 className="category-title">Specialty Shots</h3>
            
            {specialtyShots.map((shot, index) => (
              <div 
                key={index} 
                className="menu-item"
                ref={addToMenuItemRefs}
              >
                {shot.icon && (
                  <div className="item-icon">
                    <i className={`fas ${shot.icon}`}></i>
                  </div>
                )}
                {shot.image && (
                  <div className="item-image">
                    <img src={shot.image} alt={`${shot.name} Shot`} className="shot-img" />
                  </div>
                )}
                <div className="item-info">
                  <div className="item-name">
                    {shot.name}
                    {shot.signature && <span className="hot-badge">SIGNATURE</span>}
                  </div>
                  <div className="item-description">{shot.description}</div>
                </div>
                <div className="item-price">{shot.price}</div>
              </div>
            ))}
          </div>
          
          {/* BEER & WINE SECTION */}
          <div className="menu-category">
            <h3 className="category-title">Beer & Wine</h3>
            
            {beerWine.map((item, index) => (
              <div 
                key={index} 
                className="menu-item"
                ref={addToMenuItemRefs}
              >
                <div className="item-info">
                  <div className="item-name">{item.name}</div>
                  <div className="item-description">{item.description}</div>
                </div>
                <div className="item-price">{item.price}</div>
              </div>
            ))}
          </div>
          
          {/* NON-ALCOHOLIC SECTION */}
          <div className="menu-category">
            <h3 className="category-title">Non-Alcoholic Beverages</h3>
            
            {nonAlcoholic.map((item, index) => (
              <div 
                key={index} 
                className="menu-item"
                ref={addToMenuItemRefs}
              >
                <div className="item-info">
                  <div className="item-name">{item.name}</div>
                  <div className="item-description">{item.description}</div>
                </div>
                <div className="item-price">{item.price}</div>
              </div>
            ))}
          </div>
        </section>
        
        {/* SHOT DEALS - RIGHT COLUMN */}
        <section 
          className="menu-section" 
          ref={addToSectionRefs}
        >
          <h2 className="section-title">SHOT SPECIALS</h2>
          <p className="section-description">Perfect for groups and celebrations</p>
          
          <div className="specials-grid">
            {shotSpecials.map((special, index) => (
              <div 
                key={index} 
                className="special-item"
                ref={addToSpecialItemRefs}
              >
                <div className="special-name">{special.name}</div>
                <div className="special-desc">{special.description}</div>
                <div className="special-price">{special.price}</div>
              </div>
            ))}
          </div>
          
          {/* Drink of the Month */}
          <div className="drink-of-month">
            <h3>Drink of the Month</h3>
            <div className="drink-of-month-content">
              <h4>Texas Sunrise</h4>
              <p>Tequila, orange juice, and grenadine - a Texas twist on a classic</p>
              <div className="price">$8.99</div>
            </div>
          </div>
          
          {/* Happy Hour Specials */}
          <div className="happy-hour">
            <h3>Happy Hour Specials</h3>
            <p className="happy-hour-time">Monday-Friday: 4pm-7pm</p>
            
            <div className="specials-grid">
              {happyHourSpecials.map((special, index) => (
                <div key={index} className="special-item">
                  <div className="special-name">{special.name}</div>
                  <div className="special-price">{special.price}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Responsible Drinking Notice */}
          <div className="responsible-notice">
            <p><strong>Please Drink Responsibly:</strong> We reserve the right to refuse service to anyone who appears intoxicated. Always designate a sober driver.</p>
          </div>
        </section>
      </div>
      
      {/* Allergy Notice */}
      <div className="allergy-notice" ref={addToSectionRefs}>
        <p><strong>Important Notice:</strong> An 18% gratuity is applied to groups of 6 or more. Kindly notify your server of any food allergies or dietary restrictions.</p>
      </div>
      
      {/* Order Buttons */}
      <div className="order-buttons">
        <button className="order-btn primary" onClick={orderOnline}>
          <i className="fas fa-phone"></i> ORDER ONLINE
        </button>
        <button className="order-btn secondary" onClick={downloadMenu}>
          <i className="fas fa-download"></i> DOWNLOAD MENU
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default DrinkPage;
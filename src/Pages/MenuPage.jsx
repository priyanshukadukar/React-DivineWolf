import React, { useState, useEffect, useRef, useCallback } from 'react';
import Header from '../Component/Header';
import Footer from '../Component/Footer';
import './MenuPage.css';

const MenuPage = () => {
  const [fadeInElements, setFadeInElements] = useState([]);
  const sectionRefs = useRef([]);
  const menuItemRefs = useRef([]);
  const specialItemRefs = useRef([]);

  // Menu data
  const appetizers = [
    { name: "French Fries", description: "Golden, crispy fries that whisper \"it's okay, you got this.\" Cajun or Parmesan Truffle available for an extra kick.", price: 5.99 },
    { name: "Chips & Salsa", description: "Golden corn tortilla chips paired with fresh, house-made salsa roja — light, bold, and perfect for sharing.", price: 5.99 },
    { name: "Onion Rings", description: "A golden-battered whole onion, deep-fried to crispy perfection and served with our house-made spicy cilantro ranch.", price: 7.99 },
    { name: "Fried Pickle", description: "Texas-style pickles fried until they forget they were cucumbers — crispy, tangy, and addictive.", price: 8.65 },
    { name: "Mozzarella Sticks", description: "Breaded mozzarella sticks coated in seasoned breadcrumbs with garlic, herbs, and a touch of spice. Served with warm marinara or ranch.", price: 8.99 },
    { name: "Veg Loaded Fries", description: "Crispy seasoned fries topped with cheese, fresh toppings, and bold flavors.", price: 8.99 },
    { name: "Indian Veg Samosa", description: "Crispy pastry filled with a spiced blend of potatoes, peas, and traditional Indian seasonings.", price: 8.99 },
    { name: "Blooming Onion", description: "A hand-battered whole onion, fried golden brown and served with house-made spicy cilantro ranch.", price: 9.99 },
    { name: "Bacon Wrapped Jalapeños", description: "Jalapeños stuffed with cream cheese, wrapped in crispy bacon, and finished with a sweet-hot honey glaze. Brisket or no flavor.", price: 9.99 },
    { name: "Fried Calamari", description: "Lightly fried rings of calamari — fancy, crispy, and still fun.", price: 10.65 },
    { name: "Fresh Raw Oysters (Half Shell)", description: "Salty, fresh oysters straight from the Gulf — mermaid approved.", price: 12.99 },
    { name: "Nachos", description: "Yellow corn tortilla chips topped with queso blanco, ground beef, fresh lettuce, pico de gallo, sour cream, and jalapeños.", price: 13.65 },
    { name: "Divine Wolf Sampler", description: "A delicious assortment featuring crispy mozzarella sticks, golden onion rings, seasoned fries, spicy jalapeño poppers, and crunchy fried pickles — perfect for sharing.", price: 15.00 }
  ];

  const wings = {
    traditional: [
      { name: "6 Wings", price: 10.99 },
      { name: "12 Wings", price: 15.99 },
      { name: "18 Wings", price: 22.99 }
    ],
    boneless: [
      { name: "6 Wings", price: 9.99 },
      { name: "12 Wings", price: 15.99 }
    ],
    flavors: [
      "Hot", "Medium", "Mild", "Buffalo", "Garlic Parmesan", "Lemon Pepper",
      "Mango Habanero", "BBQ", "Naked", "Spicy Cilantro", "Hot Honey"
    ]
  };

  const burgers = [
    { name: "Build Your Own Burger", description: "Your rules, your toppings, your masterpiece. Choose from classic condiments, cheeses, veggies, bacon, avocado, and fries.", price: 10.95 },
    { name: "Spicy Diablo Burger", description: "Juicy half-pound beef patty with pepper jack, roasted jalapeños, chipotle aioli, and fresh toppings.", price: 12.95 },
    { name: "Maharaja Burger", description: "Spiced potato patty with Indian-inspired flavors, fresh veggies, and melted cheese on a toasted bun.", price: 12.95 },
    { name: "Mumbai Masala Sandwich", description: "Golden grilled sandwich layered with spiced potatoes, onions, tomatoes, cucumber, pepper jack cheese, and spicy cilantro ranch.", price: 9.99 },
    { name: "BLT Sandwich", description: "Crispy bacon, fresh lettuce, ripe tomatoes, and creamy mayo on toasted bread.", price: 11.95 },
    { name: "BBQ Brisket Sandwich", description: "Slow-smoked brisket tossed in BBQ sauce, topped with fresh coleslaw and pickles on a soft bun.", price: 12.95 },
    { name: "Beeville Hot Honey Chicken", description: "Crispy hand-breaded chicken drizzled with hot honey, topped with pickles and dill mayo.", price: 12.95 },
    { name: "Spicy Grilled Chicken Sandwich", description: "Grilled chicken breast with spicy cilantro ranch, jalapeños, served on a sesame seed bun.", price: 12.95 },
    { name: "Divine Wolf Club Sandwich", description: "Triple-layer sandwich with turkey, ham, bacon, lettuce, tomato, cheese, and mayo on Texas toast. Served with fries.", price: 14.65 }
  ];

  const salads = [
    { name: "House Salad", description: "Fresh greens, simple and dependable.", price: 5.85 },
    { name: "Caesar Salad", description: "Crisp romaine, parmesan, and crunchy croutons.", price: 8.85 },
    { name: "Grilled Chicken Salad", description: "Fresh greens topped with tender grilled chicken and crisp vegetables.", price: 12.85 },
    { name: "Buffalo Chicken Salad", description: "Crispy chicken tossed in buffalo sauce over fresh greens with bold flavor.", price: 13.85 }
  ];

  const pizzas = [
    { name: "Cheese Pizza", description: "Homemade dough topped with savory pizza sauce and melted cheese.", price: 8.99 },
    { name: "Pepperoni Lovers", description: "Classic cheese pizza topped with a generous layer of pepperoni.", price: 10.99 }
  ];

  const desserts = [
    { name: "New York Cheesecake", description: "Rich and creamy cheesecake with a buttery crust, served with chocolate or strawberry drizzle.", price: 7.90 },
    { name: "Deep Fried Oreo", description: "Oreo cookies dipped in light batter, fried golden, and dusted with powdered sugar.", price: 8.90 },
    { name: "Brownie Sundae", description: "Warm fudgy brownie topped with vanilla ice cream and rich chocolate drizzle.", price: 9.90 }
  ];

  // Format price function
  const formatPrice = (price) => {
    return `$${price.toFixed(2)}`;
  };

  // Functions
  const downloadMenu = () => {
    alert("Menu PDF download starting...");
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'Divine-Wolf-Menu.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const viewSpecialOffers = () => {
    alert("Redirecting to Special Offers page...");
    window.scrollTo({
      top: document.querySelector('.menu-hero')?.offsetTop - 80 || 0,
      behavior: 'smooth'
    });
  };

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
        }
      });
    }, observerOptions);

    // Observe all sections
    sectionRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    // Hero animation
    const heroObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.2 });

    const heroSection = document.querySelector('.menu-hero');
    if (heroSection) {
      heroObserver.observe(heroSection);
    }

    return () => {
      observer.disconnect();
      heroObserver.disconnect();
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
      item.style.transition = 'all 0.3s ease';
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
      item.style.backgroundColor = '#fff';
      item.style.boxShadow = '0 5px 15px rgba(192, 0, 0, 0.1)';
      item.style.borderColor = '#c00000';
    };

    const handleMouseLeave = (e) => {
      const item = e.currentTarget;
      item.style.transform = '';
      item.style.backgroundColor = '';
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

  // Add section counters
  useEffect(() => {
    sectionRefs.current.forEach(section => {
      if (section) {
        const items = section.querySelectorAll('.menu-item');
        if (items.length > 0) {
          const title = section.querySelector('.section-title');
          if (title) {
            const existingSpan = title.querySelector('.item-count');
            if (!existingSpan) {
              const countSpan = document.createElement('span');
              countSpan.className = 'item-count';
              countSpan.textContent = `${items.length} items`;
              title.appendChild(countSpan);
            }
          }
        }
      }
    });
  }, []);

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
    <div className="menu-page">
      <Header />

      {/* ================= MENU HERO ================= */}
      <section className="menu-hero">
        <div>
          <h1>SPORTS BAR & GRILL</h1>
          <div className="subtitle">- Menu -</div>
        </div>
      </section>

      {/* ================= MENU GRID CONTENT ================= */}
      <div className="menu-grid-container">
        {/* APPETIZERS */}
        <section className="menu-section" ref={addToSectionRefs}>
          <h2 className="section-title">APPETIZERS</h2>

          {appetizers.map((item, index) => (
            <div key={`app-${index}`} className="menu-item" ref={addToMenuItemRefs}>
              <div className="item-info">
                <div className="item-name">{item.name}</div>
                <div className="item-description">{item.description}</div>
              </div>
              <div className="item-price">{formatPrice(item.price)}</div>
            </div>
          ))}
        </section>

        {/* BEST DAMN WINGS */}
        <section className="menu-section" ref={addToSectionRefs}>
          <h2 className="section-title">BEST DAMN WINGS</h2>

          {/* TRADITIONAL WINGS */}
          <div className="menu-category">
            <h3 className="category-title">TRADITIONAL WINGS</h3>

            {wings.traditional.map((item, index) => (
              <div key={`trad-${index}`} className="menu-item" ref={addToMenuItemRefs}>
                <div className="item-name">{item.name}</div>
                <div className="item-price">{formatPrice(item.price)}</div>
              </div>
            ))}
          </div>

          {/* BONELESS WINGS */}
          <div className="menu-category">
            <h3 className="category-title">BONELESS WINGS</h3>

            {wings.boneless.map((item, index) => (
              <div key={`boneless-${index}`} className="menu-item" ref={addToMenuItemRefs}>
                <div className="item-name">{item.name}</div>
                <div className="item-price">{formatPrice(item.price)}</div>
              </div>
            ))}
          </div>

          {/* FLAVORS */}
          <div className="menu-note">
            <p><strong>FLAVORS:</strong></p>
            <p className="flavors-list">
              {wings.flavors.join(' • ')}
            </p>
            <p><em>1 flavor per 6 wings • Add an extra flavor for $0.99</em></p>
            <p className="highlight"><strong>*Try our house-made Spicy Cilantro Ranch*</strong></p>
          </div>
        </section>

        {/* BURGERS / SANDWICHES */}
        <section className="menu-section" ref={addToSectionRefs}>
          <h2 className="section-title">BURGERS / SANDWICHES</h2>
          <p className="section-description"><em>All burgers made with premium Angus beef</em></p>

          {burgers.map((item, index) => (
            <div key={`burger-${index}`} className="menu-item" ref={addToMenuItemRefs}>
              <div className="item-info">
                <div className="item-name">{item.name}</div>
                <div className="item-description">{item.description}</div>
              </div>
              <div className="item-price">{formatPrice(item.price)}</div>
            </div>
          ))}
        </section>

        {/* SALADS */}
        <section className="menu-section" ref={addToSectionRefs}>
          <h2 className="section-title">SALADS</h2>

          {salads.map((item, index) => (
            <div key={`salad-${index}`} className="menu-item" ref={addToMenuItemRefs}>
              <div className="item-info">
                <div className="item-name">{item.name}</div>
                <div className="item-description">{item.description}</div>
              </div>
              <div className="item-price">{formatPrice(item.price)}</div>
            </div>
          ))}
        </section>

        {/* PIZZAS */}
        <section className="menu-section" ref={addToSectionRefs}>
          <h2 className="section-title">PIZZAS (10")</h2>

          {pizzas.map((item, index) => (
            <div key={`pizza-${index}`} className="menu-item" ref={addToMenuItemRefs}>
              <div className="item-info">
                <div className="item-name">{item.name}</div>
                <div className="item-description">{item.description}</div>
              </div>
              <div className="item-price">{formatPrice(item.price)}</div>
            </div>
          ))}
        </section>

        {/* DESSERTS */}
        <section className="menu-section" ref={addToSectionRefs}>
          <h2 className="section-title">DESSERTS</h2>

          {desserts.map((item, index) => (
            <div key={`dessert-${index}`} className="menu-item" ref={addToMenuItemRefs}>
              <div className="item-info">
                <div className="item-name">{item.name}</div>
                <div className="item-description">{item.description}</div>
              </div>
              <div className="item-price">{formatPrice(item.price)}</div>
            </div>
          ))}
        </section>

        {/* ALLERGY NOTICE */}
        <div className="allergy-notice fade-in" ref={addToSectionRefs}>
          <p><strong>Important Notice:</strong> An 18% gratuity is applied to groups of 8 or more. Kindly notify your
            server of any food allergies or dietary restrictions.</p>
        </div>

        {/* ORDER BUTTONS */}
        <div className="order-buttons">
          <button className="order-btn secondary" onClick={downloadMenu}>
            <i className="fas fa-download"></i> DOWNLOAD MENU
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MenuPage;
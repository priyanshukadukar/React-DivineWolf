import React from 'react';
import './Menu.css';

// Menu Item Component
const MenuItem = ({ name, description, price, hotBadge, customClass }) => {
  return (
    <div className={`menu-item ${customClass || ''}`}>
      <div className="item-info">
        <div className="item-name">
          {name}
          {hotBadge && <span className="hot-badge">HOT</span>}
        </div>
        {description && <div className="item-description">{description}</div>}
      </div>
      <div className="item-price">{price}</div>
    </div>
  );
};

// Menu Category Component
const MenuCategory = ({ title, children }) => {
  return (
    <div className="menu-category">
      <h3 className="category-title">{title}</h3>
      {children}
    </div>
  );
};

// Appetizers Section
const AppetizersSection = () => {
  const appetizers = [
    { name: "French Fries", description: "Golden, crispy fries that whisper \"it's okay, you got this.\" Cajun or Parmesan Truffle available for an extra kick.", price: "$5.99" },
    { name: "Chips & Salsa", description: "Golden corn tortilla chips paired with fresh, house-made salsa roja — light, bold, and perfect for sharing.", price: "$5.99" },
    { name: "Onion Rings", description: "A golden-battered whole onion, deep-fried to crispy perfection and served with our house-made spicy cilantro ranch.", price: "$7.99" },
    { name: "Fried Pickle", description: "Texas-style pickles fried until they forget they were cucumbers — crispy, tangy, and addictive.", price: "$8.65" },
    { name: "Mozzarella Sticks", description: "Breaded mozzarella sticks coated in seasoned breadcrumbs with garlic, herbs, and a touch of spice. Served with warm marinara or ranch.", price: "$8.99" },
    { name: "Veg Loaded Fries", description: "Crispy seasoned fries topped with cheese, fresh toppings, and bold flavors.", price: "$8.99" },
    { name: "Indian Veg Samosa", description: "Crispy pastry filled with a spiced blend of potatoes, peas, and traditional Indian seasonings.", price: "$8.99" },
    { name: "Blooming Onion", description: "A hand-battered whole onion, fried golden brown and served with house-made spicy cilantro ranch.", price: "$9.99" },
    { name: "Bacon Wrapped Jalapeños", description: "Jalapeños stuffed with cream cheese, wrapped in crispy bacon, and finished with a sweet-hot honey glaze. Brisket or no flavor.", price: "$9.99" },
    { name: "Fried Calamari", description: "Lightly fried rings of calamari — fancy, crispy, and still fun.", price: "$10.65" },
    { name: "Fresh Raw Oysters (Half Shell)", description: "Salty, fresh oysters straight from the Gulf — mermaid approved.", price: "$12.99" },
    { name: "Nachos", description: "Yellow corn tortilla chips topped with queso blanco, ground beef, fresh lettuce, pico de gallo, sour cream, and jalapeños.", price: "$13.65" },
    { name: "Divine Wolf Sampler", description: "A delicious assortment featuring crispy mozzarella sticks, golden onion rings, seasoned fries, spicy jalapeño poppers, and crunchy fried pickles — perfect for sharing.", price: "$15.00" }
  ];

  return (
    <section className="menu-section fade-in">
      <h2 className="section-title">APPETIZERS</h2>
      {appetizers.map((item, index) => (
        <MenuItem 
          key={`appetizer-${index}`}
          name={item.name}
          description={item.description}
          price={item.price}
        />
      ))}
    </section>
  );
};

// Wings Section
const WingsSection = () => {
  return (
    <section className="menu-section fade-in">
      <h2 className="section-title">BEST DAMN WINGS</h2>
      
      <MenuCategory title="TRADITIONAL WINGS">
        <MenuItem name="6 Wings" price="$10.99" />
        <MenuItem name="12 Wings" price="$15.99" />
        <MenuItem name="18 Wings" price="$22.99" />
      </MenuCategory>

      <MenuCategory title="BONELESS WINGS">
        <MenuItem name="6 Wings" price="$9.99" />
        <MenuItem name="12 Wings" price="$15.99" />
      </MenuCategory>

      <div className="menu-note">
        <p><strong>FLAVORS:</strong></p>
        <p className="flavors-list">
          Hot • Medium • Mild • Buffalo • Garlic Parmesan • Lemon Pepper •
          Mango Habanero • BBQ • Naked • Spicy Cilantro • Hot Honey
        </p>
        <p><em>1 flavor per 6 wings • Add an extra flavor for $0.99</em></p>
        <p className="highlight"><strong>✦ Try our house-made Spicy Cilantro Ranch ✦</strong></p>
      </div>
    </section>
  );
};

// Burgers Section
const BurgersSection = () => {
  const burgers = [
    { name: "Build Your Own Burger", description: "Your rules, your toppings, your masterpiece. Choose from classic condiments, cheeses, veggies, bacon, avocado, and fries.", price: "$10.95" },
    { name: "Spicy Diablo Burger", description: "Juicy half-pound beef patty with pepper jack, roasted jalapeños, chipotle aioli, and fresh toppings.", price: "$12.95", hotBadge: true },
    { name: "Maharaja Burger", description: "Spiced potato patty with Indian-inspired flavors, fresh veggies, and melted cheese on a toasted bun.", price: "$12.95" },
    { name: "Mumbai Masala Sandwich", description: "Golden grilled sandwich layered with spiced potatoes, onions, tomatoes, cucumber, pepper jack cheese, and spicy cilantro ranch.", price: "$9.99" },
    { name: "BLT Sandwich", description: "Crispy bacon, fresh lettuce, ripe tomatoes, and creamy mayo on toasted bread.", price: "$11.95" },
    { name: "BBQ Brisket Sandwich", description: "Slow-smoked brisket tossed in BBQ sauce, topped with fresh coleslaw and pickles on a soft bun.", price: "$12.95" },
    { name: "Beeville Hot Honey Chicken", description: "Crispy hand-breaded chicken drizzled with hot honey, topped with pickles and dill mayo.", price: "$12.95", hotBadge: true },
    { name: "Spicy Grilled Chicken Sandwich", description: "Grilled chicken breast with spicy cilantro ranch, jalapeños, served on a sesame seed bun.", price: "$12.95", hotBadge: true },
    { name: "Divine Wolf Club Sandwich", description: "Triple-layer sandwich with turkey, ham, bacon, lettuce, tomato, cheese, and mayo on Texas toast. Served with fries.", price: "$14.65" }
  ];

  return (
    <section className="menu-section fade-in">
      <h2 className="section-title">BURGERS / SANDWICHES</h2>
      <p className="section-description"><em>All burgers made with premium Angus beef</em></p>
      
      {burgers.map((item, index) => (
        <MenuItem 
          key={`burger-${index}`}
          name={item.name}
          description={item.description}
          price={item.price}
          hotBadge={item.hotBadge}
        />
      ))}
    </section>
  );
};

// Salads Section
const SaladsSection = () => {
  const salads = [
    { name: "House Salad", description: "Fresh greens, simple and dependable.", price: "$5.85" },
    { name: "Caesar Salad", description: "Crisp romaine, parmesan, and crunchy croutons.", price: "$8.85" },
    { name: "Grilled Chicken Salad", description: "Fresh greens topped with tender grilled chicken and crisp vegetables.", price: "$12.85" },
    { name: "Buffalo Chicken Salad", description: "Crispy chicken tossed in buffalo sauce over fresh greens with bold flavor.", price: "$13.85", hotBadge: true }
  ];

  return (
    <section className="menu-section fade-in">
      <h2 className="section-title">SALADS</h2>
      {salads.map((item, index) => (
        <MenuItem 
          key={`salad-${index}`}
          name={item.name}
          description={item.description}
          price={item.price}
          hotBadge={item.hotBadge}
        />
      ))}
    </section>
  );
};

// Pizzas Section
const PizzasSection = () => {
  const pizzas = [
    { name: "Cheese Pizza", description: "Homemade dough topped with savory pizza sauce and melted cheese.", price: "$8.99" },
    { name: "Pepperoni Lovers", description: "Classic cheese pizza topped with a generous layer of pepperoni.", price: "$10.99" }
  ];

  return (
    <section className="menu-section fade-in">
      <h2 className="section-title">PIZZAS (10")</h2>
      {pizzas.map((item, index) => (
        <MenuItem 
          key={`pizza-${index}`}
          name={item.name}
          description={item.description}
          price={item.price}
        />
      ))}
    </section>
  );
};

// Desserts Section
const DessertsSection = () => {
  const desserts = [
    { name: "New York Cheesecake", description: "Rich and creamy cheesecake with a buttery crust, served with chocolate or strawberry drizzle.", price: "$7.90" },
    { name: "Deep Fried Oreo", description: "Oreo cookies dipped in light batter, fried golden, and dusted with powdered sugar.", price: "$8.90" },
    { name: "Brownie Sundae", description: "Warm fudgy brownie topped with vanilla ice cream and rich chocolate drizzle.", price: "$9.90" }
  ];

  return (
    <section className="menu-section fade-in">
      <h2 className="section-title">DESSERTS</h2>
      {desserts.map((item, index) => (
        <MenuItem 
          key={`dessert-${index}`}
          name={item.name}
          description={item.description}
          price={item.price}
        />
      ))}
    </section>
  );
};

// Order Buttons Component
const OrderButtons = () => {
  return (
    <div className="order-buttons full-width-section">
      <button className="order-btn">
        <i className="fas fa-phone"></i> Call to Order
      </button>
      <button className="order-btn secondary">
        <i className="fas fa-map-marker-alt"></i> Find Us
      </button>
    </div>
  );
};

// Allergy Notice Component
const AllergyNotice = () => {
  return (
    <div className="allergy-notice full-width-section">
      <p>
        <strong>⚠️ ALLERGEN NOTICE:</strong> Please inform your server of any food allergies or dietary restrictions before ordering. 
        Cross-contact may occur in our kitchen.
      </p>
    </div>
  );
};

// Main Menu Component
const Menu = () => {
  return (
    <div className="menu-grid-container">
      <AppetizersSection />
      <WingsSection />
      <BurgersSection />
      <SaladsSection />
      <PizzasSection />
      <DessertsSection />
      <OrderButtons />
      <AllergyNotice />
    </div>
  );
};

export default Menu;
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <>
      {/* ================= FOOTER GRID ================= */}
      <section className="footer-grid">
        <div className="box">
          <h3>LOCATION</h3>
          <p>702 S Washington St, Beeville, TX 78102, United States</p>
        </div>
        
        <div className="box">
          <h3>FIND US ON</h3>
          <div className="social-icons">
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-google"></i>
          </div>
        </div>
        
        <div className="box">
          <h3>HOURS</h3>
          <p>
            Monday Closed<br />
            Tuesday-Sunday 11am-10pm
          </p>
        </div>
        
        <div className="box">
          <h3>CONTACT US</h3>
          <p className="phone">+13615422005</p>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="powered">
        <p>
          © 2024 Divine Wolf <strong><span>Sports Bar & </span>Grill.</strong>
        </p>
        <a href="#">All rights reserved. Website design by Arrastur Innovation.</a>
      </footer>

      {/* ================= CHAT ICON ================= */}
      <div className="chat-icon" role="button" tabIndex="0">
        💬
      </div>
    </>
  );
};

export default Footer;
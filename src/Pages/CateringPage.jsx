import React, { useState } from 'react';
import './Catering.css'; // Move the CSS to a separate file

const Catering = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    company: '',
    numberOfPeople: '',
    date: '',
    time: '',
    occasion: '',
    serviceType: '',
    budget: '$30',
    description: '',
    hearAbout: 'Google',
    agreeToTerms: false
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    // Reset form after submission
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      company: '',
      numberOfPeople: '',
      date: '',
      time: '',
      occasion: '',
      serviceType: '',
      budget: '$30',
      description: '',
      hearAbout: 'Google',
      agreeToTerms: false
    });
    
    // Hide success message after 5 seconds
    setTimeout(() => setShowSuccess(false), 5000);
  };

  return (
    <>
      <div className="top-bar">
        <a href="/" className="back-link">← Back</a>
      </div>
      
      <section className="catering-bg">
        <div className="catering-wrapper">
          <h1>Catering</h1>

          <p className="intro">
            Please fill out the form below and we'll do our best to accommodate your desired
            date and any requests you may have to make your party/celebration memorable.
          </p>

          <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name (required):</label>
              <input 
                type="text" 
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required 
                placeholder="e.g. Nina Simone"
              />
            </div>

            <div className="form-group">
              <label>Phone (required):</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required 
                placeholder="e.g. (123) 456-7890"
              />
            </div>

            <div className="form-group checkbox-text">
              <input 
                type="checkbox" 
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                required 
              />
              I agree to receive marketing text messages from Salt Water Grill.
              <br /><br />
              <a href="/privacy">Privacy Policy</a> &nbsp; <a href="/terms">Terms and Conditions</a>
              <ul>
                <li>Message and data rates may apply.</li>
                <li>Message frequency varies.</li>
                <li>Reply STOP to cancel, HELP for help.</li>
              </ul>
            </div>

            <div className="form-group">
              <label>Email (required):</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                required 
                placeholder="e.g. cris@example.com"
              />
            </div>

            <div className="form-group">
              <label>Company (optional):</label>
              <input 
                type="text" 
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Name of your business..."
              />
            </div>

            <div className="form-group">
              <label>Number of People (required):</label>
              <select 
                name="numberOfPeople"
                value={formData.numberOfPeople}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="10">10 People</option>
                <option value="20">20 People</option>
                <option value="30+">30+ People</option>
              </select>
            </div>

            <div className="form-group">
              <label>Select Date (required):</label>
              <input 
                type="date" 
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Select Time (required):</label>
              <select 
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="6:00 PM">6:00 PM</option>
              </select>
            </div>

            <div className="form-group">
              <label>Select Occasion (required):</label>
              <select 
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Birthday">Birthday</option>
                <option value="Corporate Event">Corporate Event</option>
                <option value="Wedding">Wedding</option>
              </select>
            </div>

            <div className="form-group">
              <label>Select Type Of Catering Service (required):</label>
              <select 
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="Drop-Off">Drop-Off</option>
                <option value="Full Service">Full Service</option>
              </select>
            </div>

            <div className="form-group">
              <label>Budget per Person:</label>
              <input 
                type="text" 
                name="budget"
                value={formData.budget}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Description / Requests (optional):</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Any Special Requests?..."
              />
            </div>

            <div className="form-group">
              <label>How did you hear about us? (optional):</label>
              <select 
                name="hearAbout"
                value={formData.hearAbout}
                onChange={handleChange}
              >
                <option value="Google">Google</option>
                <option value="Friends">Friends</option>
                <option value="Social Media">Social Media</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">Submit</button>

            {showSuccess && (
              <div className="success-msg" id="successMsg">
                ✅ Thank you! Your catering request has been submitted successfully.
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
};

export default Catering;
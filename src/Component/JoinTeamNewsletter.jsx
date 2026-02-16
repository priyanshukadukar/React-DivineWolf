import React, { useState, useEffect, useRef } from "react";
import "./JoinTeamNewsletter.css";

/* ================= JOIN OUR TEAM SECTION ================= */
const JoinTeam = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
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
    <section ref={sectionRef} className="join-team" id="joinTeam">
      <h1>JOIN OUR TEAM</h1>
      <div className="tagline">
        Be Part of Something Delicious with Divine Wolf Experience
      </div>
      <p>
        We're always looking for passionate individuals who thrive on great
        food, teamwork, and exceptional hospitality. If you're motivated,
        eager to grow, and excited to help create unforgettable dining moments,
        Divine Wolf is the place for you.
      </p>

      <a href="/jobs">
        <button className="apply-btn">APPLY</button>
      </a>
    </section>
  );
};

/* ================= GOOGLE MAP ================= */
const GoogleMap = () => {
  const mapRef = useRef(null);

  useEffect(() => {
    const API_KEY = "YOUR_GOOGLE_MAPS_API_KEY"; // 🔥 Put your real API key here

    const initMap = () => {
      if (!mapRef.current) return;

      const location = { lat: 28.3967, lng: -97.7486 };

      const map = new window.google.maps.Map(mapRef.current, {
        center: location,
        zoom: 15,
      });

      // ✅ FIXED: Store marker in variable
      const marker = new window.google.maps.Marker({
        position: location,
        map: map,
        title: "Divine Wolf Sports Bar & Grill",
        animation: window.google.maps.Animation.DROP,
      });

      const infowindow = new window.google.maps.InfoWindow({
        content: `
          <div style="padding:10px">
            <h3 style="margin:0;color:#c00000;">Divine Wolf</h3>
            <p style="margin:5px 0;">
              702 S Washington St,<br/>
              Beeville, TX 78102
            </p>
          </div>
        `,
      });

      // ✅ Modern listener
      marker.addListener("click", () => {
        infowindow.open(map, marker);
      });
    };

    if (window.google && window.google.maps) {
      initMap();
    } else {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}`;
      script.async = true;
      script.onload = initMap;
      document.body.appendChild(script);
    }
  }, []);

  return <div ref={mapRef} style={{ width: "100%", height: "400px" }} />;
};

/* ================= NEWSLETTER ================= */
const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) return;

    setStatus("success");
    setEmail("");

    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-left">
        <h1>
          STAY IN THE <br /> PACK WITH <br /> DIVINE WOLF
        </h1>

        <p>
          Sign up for our newsletter and be the first to receive exclusive
          offers and updates!
        </p>

        {status === "success" && (
          <div style={{ color: "green", marginBottom: "10px" }}>
            Thank you for subscribing 🐺
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">SUBMIT</button>
        </form>
      </div>

      <div className="newsletter-right">
        <GoogleMap />
      </div>
    </section>
  );
};

/* ================= MAIN EXPORT ================= */
const JoinTeamNewsletter = () => {
  return (
    <>
      <JoinTeam />
      <Newsletter />
    </>
  );
};

export default JoinTeamNewsletter;

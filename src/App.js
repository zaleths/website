// src/App.js
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <header className="hero">
        <div className="overlay">
          <img
            src="../public/logo.jpg"
            alt="Zaleths Logo"
            className="logo"
          />
          <h1>Zaleths</h1>
          <p>Shaping the future of games, experiences, and Web3.</p>
          <a href="#about" className="cta-btn">Learn More</a>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Us</h2>
        <p>
          At Zaleths, we specialize in creating immersive video games,
          gamifying real-world experiences, and innovating in the Web3 space.
          Our mission is to build products that start local and grow global.
        </p>
      </section>

      {/* Cover Image / Showcase */}
      <section className="cover">
        <div className="cover-text">
          <h2>Our Vision</h2>
          <p>Where culture, creativity, and technology meet.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Zaleths. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

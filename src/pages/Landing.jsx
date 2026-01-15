import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

export function Landing() {
  return (
    <div className="landing-page">
      <header className="hero">
        <h1>Ace Your Next Interview</h1>
        <p>Experience a realistic mock interview with our AI-powered 3D avatar interviewer.</p>
        <Link to="/register" className="cta-button">Start Mock Interview</Link>
      </header>
      <section className="description">
        <h2>How it Works</h2>
        <div className="steps">
          <div className="step">
            <h3>1. Register</h3>
            <p>Tell us a bit about yourself and the role you're applying for.</p>
          </div>
          <div className="step">
            <h3>2. Interview</h3>
            <p>Answer behavioral and technical questions posed by our 3D interviewer.</p>
          </div>
          <div className="step">
            <h3>3. Review</h3>
            <p>Reflect on your answers and improve your confidence.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

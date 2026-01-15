import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

export function Completed() {
  return (
    <div className="completed-page">
      <div className="completed-card">
        <h1>Interview Completed!</h1>
        <p>Thank you for taking the time to complete the mock interview.</p>
        <p>You can review your performance or start a new session.</p>
        <Link to="/" className="cta-button">Back to Home</Link>
      </div>
    </div>
  );
}

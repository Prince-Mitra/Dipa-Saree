import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center', padding: '40px 20px' }}>
      <div>
        <div style={{ fontSize: '5rem', marginBottom: '16px' }}>🥻</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--crimson-dark)', marginBottom: '12px' }}>404</h1>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--charcoal)', marginBottom: '12px' }}>Page Not Found</h2>
        <p style={{ color: 'var(--charcoal-light)', fontFamily: 'var(--font-body)', fontStyle: 'italic', marginBottom: '32px' }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-primary">Go to Homepage</Link>
      </div>
    </div>
  );
}

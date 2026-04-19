import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const WHATSAPP = process.env.REACT_APP_WHATSAPP || "919999999999";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Ornamental border */}
      <div className="footer-border-top">
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
      </div>

      <div className="footer-main">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">❋</div>
              <div>
                <h3>Dipa Saree &amp; Blouse Museum</h3>
                <p>Popularly known as Dipa Saree Design</p>
              </div>
            </div>
            <p className="footer-tagline">
              Celebrating the timeless beauty of Indian sarees. Every thread
              tells a story of tradition, craftsmanship, and elegance.
            </p>
            <div className="social-links">
              <a
                href={`https://wa.me/${WHATSAPP}`}
                target="_blank"
                rel="noreferrer"
                className="social-btn whatsapp"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1DQ9ugggTj/"
                target="_blank"
                rel="noreferrer"
                className="social-btn facebook"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@dipasaree?si=l4eKxTyFyyptGl8x"
                target="_blank"
                rel="noreferrer"
                className="social-btn instagram"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="800px" height="800px" viewBox="0 0 16 16"  fill="currentColor"xmlns="http://www.w3.org/2000/svg" fill="none"><path fill="red" d="M14.712 4.633a1.754 1.754 0 00-1.234-1.234C12.382 3.11 8 3.11 8 3.11s-4.382 0-5.478.289c-.6.161-1.072.634-1.234 1.234C1 5.728 1 8 1 8s0 2.283.288 3.367c.162.6.635 1.073 1.234 1.234C3.618 12.89 8 12.89 8 12.89s4.382 0 5.478-.289a1.754 1.754 0 001.234-1.234C15 10.272 15 8 15 8s0-2.272-.288-3.367z"/><path fill="#ffffff" d="M6.593 10.11l3.644-2.098-3.644-2.11v4.208z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/sarees">Latest Sarees</Link>
              </li>
              <li>
                <Link to="/sarees?category=Kanjivaram">Kanjivaram Silks</Link>
              </li>
              <li>
                <Link to="/sarees?category=Banarasi">Banarasi Sarees</Link>
              </li>
              <li>
                <Link to="/sarees?occasion=Bridal">Bridal Collection</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="ci-icon">📍</span>
                <span>
                  Chakdaha Bongoan road Chakdaha, Purba Bishnupur, West Bengal
                  <br />
                  741223
                </span>
              </div>
              <div className="contact-item">
                <span className="ci-icon">📞</span>
                <a href="tel:+919547239909">+91 9547239909</a>
              </div>
              <div className="contact-item">
                <span className="ci-icon">⏰</span>
                <span>Sunday–Saturday: 8AM – 10PM</span>
              </div>
              <div className="contact-item">
                <span className="ci-icon">💌</span>
                <a href="mailto:dipasareeandblousemuseum@gmail.com">
                  dipasareeandblousemuseum@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="footer-section">
            <h4>Find Us</h4>
            <div className="map-embed">
              <iframe
                title="Shop Location"
                src="https://www.google.com/maps?q=Dipa+Saree+%26+Blouse+Museum&output=embed"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: "8px" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            © {new Date().getFullYear()} Dipa Saree &amp; Blouse Museum. All
            rights reserved.
          </p>
          <p className="footer-craft">
            Handcrafted with <span style={{ color: "var(--crimson)" }}>♥</span>{" "}
            for saree lovers
          </p>
        </div>
      </div>
    </footer>
  );
}

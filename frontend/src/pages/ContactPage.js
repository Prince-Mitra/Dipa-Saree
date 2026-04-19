import React from 'react';
import './ContactPage.css';

const WHATSAPP = process.env.REACT_APP_WHATSAPP || '919999999999';

export default function ContactPage() {
  const handleWhatsApp = (msg) => {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="contact-page page-wrapper">
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <div className="divider" style={{display:'flex',alignItems:'center',gap:'12px',margin:'12px auto',justifyContent:'center'}}>
          <span style={{display:'block',width:'60px',height:'1px',background:'var(--gold)'}}></span>
          <span style={{display:'block',width:'8px',height:'8px',background:'var(--gold)',transform:'rotate(45deg)'}}></span>
          <span style={{display:'block',width:'60px',height:'1px',background:'var(--gold)'}}></span>
        </div>
        <p>We'd love to hear from you. Reach out for enquiries, consultations or orders.</p>
      </div>

      <div className="container">
        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info-col">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Visit Our Store</h3>
              <p> Chakdaha Bongoan road Chakdaha, Purba Bishnupur, West Bengal<br />741223</p>
            </div>
            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Call / WhatsApp</h3>
              <a href="tel:+919547239909">+91 9547239909</a>
              <p>Sun–Sat: 8AM – 10PM</p>
            </div>
            <div className="info-card">
              <div className="info-icon">💌</div>
              <h3>Email Us</h3>
              <a href="mailto:dipasareeandblousemuseum@gmail.com">dipasareeandblousemuseum@gmail.com</a>
            </div>
            <div className="social-row">
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="social-contact-btn whatsapp">
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-contact-btn instagram">📸 Instagram</a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-contact-btn facebook">👍 Facebook</a>
            </div>
          </div>

          {/* Quick enquiry buttons */}
          <div className="enquiry-col">
            <h2>Quick Enquiry</h2>
            <p>Click any button to start a WhatsApp chat</p>
            <div className="enquiry-btns">
              {[
                { label: '💒 Bridal Saree Enquiry', msg: 'Hello! I am looking for a bridal saree. Please guide me.' },
                { label: '🎉 Wedding Collection', msg: 'Hello! I want to see your wedding saree collection.' },
                { label: '🎋 Festival Special', msg: 'Hello! Please show me your festival saree collection.' },
                { label: '✂️ Blouse Stitching', msg: 'Hello! I need custom blouse stitching for my saree.' },
                { label: '📦 Order Status', msg: 'Hello! I want to check my order status.' },
                { label: '🙋 General Enquiry', msg: 'Hello! I have a general enquiry about your sarees.' },
              ].map(({ label, msg }) => (
                <button key={label} className="enquiry-btn" onClick={() => handleWhatsApp(msg)}>
                  {label}
                </button>
              ))}
            </div>

            <div className="map-section">
              <h3>Find Us on Map</h3>
              <iframe
                title="Store Location"
                src="https://www.google.com/maps?q=Dipa+Saree+%26+Blouse+Museum&output=embed"
                width="100%" height="280"
                style={{ border: 0, borderRadius: '8px', display: 'block' }}
                allowFullScreen="" loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

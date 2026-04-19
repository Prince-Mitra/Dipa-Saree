import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../utils/api";
import "./HomePage.css";

/* ── Carousel ── */
function HeroCarousel({ slides }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const next = () => setCurrent((c) => (c + 1) % slides.length);
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [slides.length]);

  if (!slides.length)
    return (
      <div className="hero-placeholder">
        <div className="hero-placeholder-inner">
          <span className="ornament" style={{ fontSize: "4rem" }}>
            ❋
          </span>
          <h1>Dipa Saree &amp; Blouse Museum</h1>
          <p>Where tradition meets elegance</p>
          <Link to="/sarees" className="btn-primary">
            Explore Collection
          </Link>
        </div>
      </div>
    );

  return (
    <div className="carousel">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`carousel-slide ${idx === current ? "active" : ""}`}
        >
          <img
            src={slide.image?.url || slide.image}
            alt={slide.title || "Saree"}
            className="carousel-img"
          />
          <div className="carousel-overlay">
            <div className="carousel-content">
              {slide.title && <h1 className="carousel-title">{slide.title}</h1>}
              {slide.subtitle && (
                <p className="carousel-subtitle">{slide.subtitle}</p>
              )}
              <div className="carousel-divider">
                <span></span>
                <span className="diamond"></span>
                <span></span>
              </div>
              <div className="carousel-actions">
                <Link to="/sarees" className="btn-primary">
                  Explore Collection
                </Link>
                <a
                  href={`https://wa.me/${process.env.REACT_APP_WHATSAPP || "919547239909"}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp-hero"
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
      {slides.length > 1 && (
        <>
          <button
            className="carousel-btn prev"
            onClick={prev}
            aria-label="Previous"
          >
            ❮
          </button>
          <button
            className="carousel-btn next"
            onClick={next}
            aria-label="Next"
          >
            ❯
          </button>
          <div className="carousel-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === current ? "active" : ""}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ── Product Card ── */
function ProductCard({ product, delay = 0 }) {
  const navigate = useNavigate();
  return (
    <div
      className="product-card"
      style={{ animationDelay: `${delay}ms` }}
      onClick={() => navigate(`/sarees/${product._id}`)}
    >
      <div className="product-card-img-wrap">
        <img
          src={
            product.images?.[0]?.url ||
            "https://via.placeholder.com/400x500?text=Saree"
          }
          alt={product.name}
          className="product-card-img"
          loading="lazy"
        />
        <div className="product-card-overlay">
          <button className="btn-view-details">View Details</button>
        </div>
        {product.isFeatured && <span className="featured-badge">Featured</span>}
        <span
          className={`occasion-badge occ-${product.occasion?.toLowerCase().replace(" ", "")}`}
        >
          {product.occasion}
        </span>
      </div>
      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-desc">
          {product.shortDescription ||
            product.description?.slice(0, 90) + "..."}
        </p>
        <div className="product-card-meta">
          <span className="meta-tag">{product.fabric}</span>
          <span className="meta-tag">{product.category}</span>
        </div>
      </div>
    </div>
  );
}

/* ── Feature Pillars ── */
const FEATURES = [
  {
    icon: "🧵",
    title: "Authentic Sarees",
    desc: "Handpicked traditional and designer sarees sourced directly from trusted weavers and manufacturers.",
  },
  {
    icon: "👗",
    title: "Men & Women Clothing",
    desc: "A complete collection of ethnic and modern wear for men and women for every occasion.",
  },
  {
    icon: "🚚",
    title: "Safe & Fast Delivery",
    desc: "Secure packaging and reliable doorstep delivery for all your orders.",
  },
  {
    icon: "💬",
    title: "Personal Style Support",
    desc: "Get instant WhatsApp assistance for styling, sizing, and product recommendations.",
  },
];

/* ── Main Page ── */
export default function HomePage() {
  const [carouselSlides, setCarouselSlides] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [carRes, featRes, latRes] = await Promise.all([
          API.get("/carousel"),
          API.get("/products?featured=true"),
          API.get("/products"),
        ]);
        setCarouselSlides(carRes.data.items || []);
        setFeaturedProducts(featRes.data.products?.slice(0, 4) || []);
        setLatestProducts(latRes.data.products?.slice(0, 8) || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero-section">
        {loading ? (
          <div className="hero-skeleton skeleton" style={{ height: "600px" }} />
        ) : (
          <HeroCarousel slides={carouselSlides} />
        )}
      </section>

      {/* Features strip */}
      <section className="features-strip">
        <div className="container">
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-item">
                <span className="feature-icon">{f.icon}</span>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      {featuredProducts.length > 0 && (
        <section className="section featured-section">
          <div className="container">
            <div className="section-title">
              <h2>Featured Collection</h2>
              <div className="divider">
                <span className="divider-line"></span>
                <span className="divider-diamond"></span>
                <span className="divider-line right"></span>
              </div>
              <p>Handpicked masterpieces for the discerning connoisseur</p>
            </div>
            <div className="products-grid">
              {featuredProducts.map((p, i) => (
                <ProductCard key={p._id} product={p} delay={i * 100} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Banner CTA */}
      <section className="cta-banner">
        <div className="cta-banner-content">
          <span
            className="ornament"
            style={{
              fontSize: "2.5rem",
              display: "block",
              marginBottom: "12px",
            }}
          >
            ❋
          </span>
          <h2>Looking for a Bridal Saree?</h2>
          <p>
            Let us help you find the perfect saree for your special day. Reach
            out on WhatsApp for a personal consultation.
          </p>
          <a
            href={`https://wa.me/${process.env.REACT_APP_WHATSAPP || "919999999999"}?text=${encodeURIComponent("Hello! I am looking for a bridal saree. Please help me find the perfect one.")}`}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp-large"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat with Us on WhatsApp
          </a>
        </div>
      </section>

      {/* Latest */}
      <section className="section latest-section">
        <div className="container">
          <div className="section-title">
            <h2>Latest Arrivals</h2>
            <div className="divider">
              <span className="divider-line"></span>
              <span className="divider-diamond"></span>
              <span className="divider-line right"></span>
            </div>
            <p>Fresh additions to our exclusive collection</p>
          </div>
          {loading ? (
            <div className="products-grid">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="product-card-skeleton">
                  <div
                    className="skeleton"
                    style={{ height: "300px", borderRadius: "8px 8px 0 0" }}
                  />
                  <div
                    style={{
                      padding: "16px",
                      background: "white",
                      borderRadius: "0 0 8px 8px",
                    }}
                  >
                    <div
                      className="skeleton"
                      style={{ height: "18px", marginBottom: "10px" }}
                    />
                    <div
                      className="skeleton"
                      style={{ height: "14px", width: "70%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="products-grid">
              {latestProducts.map((p, i) => (
                <ProductCard key={p._id} product={p} delay={i * 80} />
              ))}
            </div>
          )}
          <div className="view-all-wrap">
            <Link to="/sarees" className="btn-outline">
              View All Sarees
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

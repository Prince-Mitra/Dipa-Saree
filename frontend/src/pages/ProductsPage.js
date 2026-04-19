import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import API from '../utils/api';
import './ProductsPage.css';

const CATEGORIES = ['All', 'Silk', 'Cotton', 'Georgette', 'Chiffon', 'Linen', 'Banarasi', 'Kanjivaram', 'Designer', 'Others'];
const OCCASIONS = ['All', 'Wedding', 'Festival', 'Casual', 'Party', 'Office', 'Daily Wear', 'Bridal'];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [occasion, setOccasion] = useState(searchParams.get('occasion') || 'All');
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (search) params.search = search;
        if (category !== 'All') params.category = category;
        if (occasion !== 'All') params.occasion = occasion;
        const { data } = await API.get('/products', { params });
        setProducts(data.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, category, occasion]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = e.target.q.value;
    setSearch(q);
  };

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setOccasion('All');
    setFilterOpen(false);
  };

  // close filter when clicking outside overlay
  const handleOverlayClick = () => {
    setFilterOpen(false);
  };

  return (
    <div className="products-page page-wrapper">
      {/* Page header */}
      <div className="products-hero">
        <div className="products-hero-content">
          <h1>Our Saree Collection</h1>
          <div className="divider" style={{justifyContent:'center',display:'flex',alignItems:'center',gap:'12px',margin:'12px 0'}}>
            <span style={{display:'block',width:'60px',height:'1px',background:'var(--gold)'}}></span>
            <span style={{display:'block',width:'8px',height:'8px',background:'var(--gold)',transform:'rotate(45deg)'}}></span>
            <span style={{display:'block',width:'60px',height:'1px',background:'var(--gold)'}}></span>
          </div>
          <p>Handpicked sarees from across India — for every occasion</p>
        </div>
      </div>

      {/* Dark overlay behind filter on mobile */}
      {filterOpen && (
        <div
          className="filter-overlay"
          onClick={handleOverlayClick}
        />
      )}

      <div className="products-layout container">

        {/* Filters sidebar */}
        <aside className={`filters-sidebar ${filterOpen ? 'open' : ''}`}>

          {/* Close button inside filter panel */}
          <div className="filters-header">
            <h3>Filters</h3>
            <div style={{display:'flex', gap:'8px'}}>
              <button onClick={resetFilters} className="reset-filters">Reset</button>
              <button
                onClick={() => setFilterOpen(false)}
                className="close-filter-btn"
              >✕ Close</button>
            </div>
          </div>

          <div className="filter-group">
            <label>Category</label>
            <div className="filter-pills">
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  className={`filter-pill ${category === c ? 'active' : ''}`}
                  onClick={() => {
                    setCategory(c);
                    setFilterOpen(false);
                  }}
                >{c}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Occasion</label>
            <div className="filter-pills">
              {OCCASIONS.map(o => (
                <button
                  key={o}
                  className={`filter-pill ${occasion === o ? 'active' : ''}`}
                  onClick={() => {
                    setOccasion(o);
                    setFilterOpen(false);
                  }}
                >{o}</button>
              ))}
            </div>
          </div>

        </aside>

        {/* Main content */}
        <main className="products-main">
          {/* Search + mobile filter toggle */}
          <div className="products-toolbar">
            <form className="search-form" onSubmit={handleSearch}>
              <input
                name="q"
                defaultValue={search}
                placeholder="Search sarees, fabrics..."
                className="search-input"
              />
              <button type="submit" className="search-btn">🔍</button>
            </form>
            <button
              className="filter-toggle-btn"
              onClick={() => setFilterOpen(!filterOpen)}
            >
              ⚙ Filters
            </button>
            <span className="results-count">{products.length} sarees</span>
          </div>

          {loading ? (
            <div className="products-grid-page">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="product-skeleton">
                  <div className="skeleton" style={{height: '300px'}} />
                  <div style={{padding: '14px'}}>
                    <div className="skeleton" style={{height: '16px', marginBottom: '8px'}} />
                    <div className="skeleton" style={{height: '12px', width: '60%'}} />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <span style={{fontSize: '3rem'}}>🥻</span>
              <h3>No sarees found</h3>
              <p>Try adjusting your filters or search term</p>
              <button onClick={resetFilters} className="btn-primary">Clear Filters</button>
            </div>
          ) : (
            <div className="products-grid-page">
              {products.map((p, i) => (
                <div
                  key={p._id}
                  className="product-card-page"
                  onClick={() => navigate(`/sarees/${p._id}`)}
                  style={{animationDelay: `${i * 60}ms`}}
                >
                  <div className="pcp-img-wrap">
                    <img
                      src={p.images?.[0]?.url || 'https://via.placeholder.com/400x500?text=Saree'}
                      alt={p.name} className="pcp-img" loading="lazy"
                    />
                    <div className="pcp-hover-overlay"><span>View Details →</span></div>
                    {p.isFeatured && <span className="featured-badge">Featured</span>}
                  </div>
                  <div className="pcp-body">
                    <h3>{p.name}</h3>
                    <p>{p.shortDescription || p.description?.slice(0, 80) + '...'}</p>
                    <div className="pcp-tags">
                      <span>{p.fabric}</span>
                      <span>{p.occasion}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
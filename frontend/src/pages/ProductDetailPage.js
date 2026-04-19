import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data.product);
      } catch {
        toast.error('Product not found');
        navigate('/sarees');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add to cart');
      navigate('/login');
      return;
    }
    setAddingToCart(true);
    await addToCart(product._id);
    setAddingToCart(false);
  };

  const handleBookNow = () => {
    const msg = encodeURIComponent(
      `Hello! I am interested in *${product.name}*.\n\nFabric: ${product.fabric}\nDesign: ${product.design || 'N/A'}\nOccasion: ${product.occasion}\n\nPlease provide more details and availability.`
    );
    const wpNumber = product.whatsappNumber || process.env.REACT_APP_WHATSAPP || '919999999999';
    window.open(`https://wa.me/${wpNumber}?text=${msg}`, '_blank');
  };

  if (loading) return (
    <div className="product-detail-page page-wrapper">
      <div className="container">
        <div className="pd-skeleton">
          <div className="skeleton" style={{height: '500px', borderRadius: '8px'}} />
          <div style={{padding: '20px', flex: 1}}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton" style={{height: '20px', marginBottom: '16px', width: i % 2 === 0 ? '80%' : '60%'}} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (!product) return null;

  const images = product.images?.length > 0
    ? product.images
    : [{ url: 'https://via.placeholder.com/600x700?text=Saree' }];

  return (
    <div className="product-detail-page page-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <span onClick={() => navigate('/')} className="bc-link">Home</span>
          <span className="bc-sep">›</span>
          <span onClick={() => navigate('/sarees')} className="bc-link">Sarees</span>
          <span className="bc-sep">›</span>
          <span>{product.name}</span>
        </nav>

        <div className="pd-layout">
          {/* Image Gallery */}
          <div className="pd-gallery">
            <div className="pd-main-img-wrap">
              <img
                src={images[activeImg]?.url}
                alt={product.name}
                className="pd-main-img"
              />
              {product.isFeatured && <span className="featured-badge">Featured</span>}
            </div>
            <div className="pd-thumbnails">
              {images.map((img, i) => (
                <div
                  key={i}
                  className={`pd-thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img.url} alt={`View ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="pd-info">
            <div className="pd-badges">
              <span className="badge badge-crimson">{product.category}</span>
              <span className="badge badge-gold">{product.occasion}</span>
              {product.isAvailable
                ? <span className="badge badge-green">In Stock</span>
                : <span className="badge" style={{background:'#999',color:'white'}}>Unavailable</span>
              }
            </div>

            <h1 className="pd-name">{product.name}</h1>

            <div className="pd-divider">
              <span></span><span className="pd-diamond"></span><span></span>
            </div>

            <p className="pd-description">{product.description}</p>

            {/* Specs table */}
            <div className="pd-specs">
              <h3>Product Details</h3>
              <table className="specs-table">
                <tbody>
                  {product.fabric && <tr><td>Fabric</td><td>{product.fabric}</td></tr>}
                  {product.design && <tr><td>Design</td><td>{product.design}</td></tr>}
                  {product.color && <tr><td>Color</td><td>{product.color}</td></tr>}
                  {product.occasion && <tr><td>Occasion</td><td>{product.occasion}</td></tr>}
                  {product.category && <tr><td>Category</td><td>{product.category}</td></tr>}
                </tbody>
              </table>
            </div>

            {/* Notice */}
            <div className="pd-notice">
              <span>ℹ️</span>
              <p>No pricing is listed. Please contact us via WhatsApp for pricing and availability. Payment is handled offline.</p>
            </div>

            {/* Actions */}
            <div className="pd-actions">
              <button className="btn-whatsapp" onClick={handleBookNow}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Book Now on WhatsApp
              </button>
              <button
                className="btn-primary"
                onClick={handleAddToCart}
                disabled={addingToCart || !product.isAvailable}
              >
                {addingToCart ? 'Adding...' : '🛒 Add to Cart'}
              </button>
            </div>

            {!user && (
              <p className="login-notice">
                <span onClick={() => navigate('/login')} className="login-link">Login</span> to add to cart and place orders
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';
import './CartPage.css';

export default function CartPage() {
  const { cart, removeFromCart, loading } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [address, setAddress] = useState({ name: user?.name || '', phone: user?.phone || '', address: '', city: '', state: '', pincode: '' });

  const items = cart?.items || [];

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address.address || !address.city || !address.pincode) {
      toast.error('Please fill in delivery address');
      return;
    }
    setPlacing(true);
    try {
      const { data } = await API.post('/orders', { shippingAddress: address });
      toast.success('Order placed successfully! 🎉');
      navigate(`/orders/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (loading) return (
    <div className="cart-page page-wrapper">
      <div className="container">
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <div className="skeleton" style={{ height: '300px', borderRadius: '8px' }} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="cart-page page-wrapper">
      <div className="container">
        <div className="page-heading">
          <h1>My Cart</h1>
          <p>{items.length} {items.length === 1 ? 'item' : 'items'}</p>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <span className="empty-cart-icon">🛒</span>
            <h2>Your cart is empty</h2>
            <p>Browse our saree collection and add items to your cart</p>
            <Link to="/sarees" className="btn-primary">Explore Sarees</Link>
          </div>
        ) : (
          <div className="cart-layout">
            {/* Cart items */}
            <div className="cart-items">
              {items.map((item) => {
                const p = item.product;
                if (!p) return null;
                return (
                  <div key={item._id || p._id} className="cart-item">
                    <div className="ci-img-wrap">
                      <img
                        src={p.images?.[0]?.url || 'https://via.placeholder.com/100x120'}
                        alt={p.name}
                        className="ci-img"
                        onClick={() => navigate(`/sarees/${p._id}`)}
                      />
                    </div>
                    <div className="ci-details">
                      <h3 onClick={() => navigate(`/sarees/${p._id}`)}>{p.name}</h3>
                      <p className="ci-meta">{p.fabric} · {p.occasion}</p>
                      <p className="ci-desc">{p.shortDescription || p.description?.slice(0, 80) + '...'}</p>
                      <div className="ci-actions">
                        <span className="ci-qty">Qty: {item.quantity}</span>
                        <button
                          className="ci-remove"
                          onClick={() => removeFromCart(p._id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order summary / form */}
            <div className="cart-sidebar">
              <div className="order-summary">
                <h3>Order Summary</h3>
                <div className="summary-row">
                  <span>Items</span>
                  <span>{items.length}</span>
                </div>
                <div className="summary-notice">
                  <span>💡</span>
                  <p>Payment is handled offline. Our team will contact you via WhatsApp to confirm pricing and payment details.</p>
                </div>

                {!showOrderForm ? (
                  <button className="btn-primary place-order-btn" onClick={() => setShowOrderForm(true)}>
                    Proceed to Place Order
                  </button>
                ) : (
                  <form onSubmit={handlePlaceOrder} className="order-form">
                    <h4>Delivery Address</h4>
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input value={address.name} onChange={e => setAddress({...address, name: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <label>Phone *</label>
                      <input value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} required />
                    </div>
                    <div className="form-group">
                      <label>Street Address *</label>
                      <textarea rows={2} value={address.address} onChange={e => setAddress({...address, address: e.target.value})} required />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>City *</label>
                        <input value={address.city} onChange={e => setAddress({...address, city: e.target.value})} required />
                      </div>
                      <div className="form-group">
                        <label>State</label>
                        <input value={address.state} onChange={e => setAddress({...address, state: e.target.value})} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Pincode *</label>
                      <input maxLength={6} value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} required />
                    </div>
                    <div className="order-rules">
                      <p>⚠️ <strong>Please Note:</strong> Once placed, orders cannot be edited or cancelled.</p>
                    </div>
                    <button type="submit" className="btn-primary place-order-btn" disabled={placing}>
                      {placing ? 'Placing Order...' : 'Place Order'}
                    </button>
                    <button type="button" className="btn-outline cancel-btn" onClick={() => setShowOrderForm(false)}>
                      Cancel
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

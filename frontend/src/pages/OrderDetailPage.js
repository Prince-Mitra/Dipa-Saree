import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../utils/api';
import './OrdersPage.css';

const STATUS_STEPS = ['Pending', 'Booking Confirmed', 'Payment Done', 'On the Way', 'Delivered'];
const STATUS_ICONS = { 'Pending': '⏳', 'Booking Confirmed': '✅', 'Payment Done': '💳', 'On the Way': '🚚', 'Delivered': '🎁' };

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await API.get(`/orders/${id}`);
        setOrder(data.order);
      } catch { navigate('/orders'); }
      finally { setLoading(false); }
    };
    fetch();
  }, [id]);

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  const currentStepIdx = STATUS_STEPS.indexOf(order?.status);

  if (loading) return (
    <div className="orders-page page-wrapper">
      <div className="container">
        <div className="skeleton" style={{ height: '500px', borderRadius: '8px', marginTop: '40px' }} />
      </div>
    </div>
  );

  if (!order) return null;

  return (
    <div className="orders-page page-wrapper">
      <div className="container">
        <button className="back-btn" onClick={() => navigate('/orders')}>← Back to Orders</button>

        <div className="order-detail-layout">
          {/* Left */}
          <div className="order-detail-main">
            <div className="order-detail-header">
              <div>
                <h2>Order #{order.orderNumber}</h2>
                <p>Placed on {formatDate(order.placedAt)}</p>
              </div>
              <span className="order-status-badge lg" style={{ fontSize: '15px', padding: '8px 18px' }}>
                {STATUS_ICONS[order.status]} {order.status}
              </span>
            </div>

            {/* Status tracker */}
            <div className="status-tracker">
              <h3>Order Status</h3>
              <div className="tracker-steps">
                {STATUS_STEPS.map((step, idx) => (
                  <div key={step} className={`tracker-step ${idx <= currentStepIdx ? 'done' : ''} ${idx === currentStepIdx ? 'current' : ''}`}>
                    <div className="step-circle">
                      {idx <= currentStepIdx ? '✓' : idx + 1}
                    </div>
                    <span className="step-label">{step}</span>
                    {idx < STATUS_STEPS.length - 1 && <div className={`step-line ${idx < currentStepIdx ? 'done' : ''}`}></div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Admin message */}
            {order.adminMessage && (
              <div className="admin-message">
                <span>💬</span>
                <div>
                  <strong>Message from Shop</strong>
                  <p>{order.adminMessage}</p>
                </div>
              </div>
            )}

            {/* No edit notice */}
            <div className="no-edit-notice">
              <span>🔒</span>
              <p>Orders cannot be edited or cancelled once placed. For queries, please contact us on WhatsApp.</p>
            </div>

            {/* Items */}
            <div className="order-items-section">
              <h3>Ordered Items</h3>
              {order.items?.map((item, i) => (
                <div key={i} className="order-item-row">
                  <img src={item.productImage || 'https://via.placeholder.com/70'} alt={item.productName} className="oir-img" />
                  <div>
                    <h4>{item.productName}</h4>
                    <p>Quantity: {item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="order-detail-side">
            <div className="side-card">
              <h3>Delivery Address</h3>
              {order.shippingAddress ? (
                <div className="address-block">
                  <strong>{order.shippingAddress.name}</strong>
                  <p>{order.shippingAddress.phone}</p>
                  <p>{order.shippingAddress.address}</p>
                  <p>{order.shippingAddress.city}{order.shippingAddress.state ? `, ${order.shippingAddress.state}` : ''}</p>
                  <p>{order.shippingAddress.pincode}</p>
                </div>
              ) : <p>No address provided</p>}
            </div>

            <div className="side-card">
              <h3>Payment Info</h3>
              <div className="payment-info">
                <p>💡 Payment is handled <strong>offline</strong>.</p>
                <p>Our team will contact you via WhatsApp to confirm pricing and payment details.</p>
              </div>
              <a
                href={`https://wa.me/${process.env.REACT_APP_WHATSAPP || '919999999999'}?text=${encodeURIComponent(`Hi! I have a query about my order #${order.orderNumber}`)}`}
                target="_blank" rel="noreferrer"
                className="btn-whatsapp"
                style={{ width: '100%', justifyContent: 'center', marginTop: '16px', textDecoration: 'none', display: 'flex' }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Contact Us
              </a>
            </div>

            {/* Status history */}
            {order.statusHistory?.length > 0 && (
              <div className="side-card">
                <h3>Status History</h3>
                <div className="history-list">
                  {[...order.statusHistory].reverse().map((h, i) => (
                    <div key={i} className="history-item">
                      <span className="history-dot"></span>
                      <div>
                        <strong>{h.status}</strong>
                        {h.message && <p>{h.message}</p>}
                        <small>{new Date(h.updatedAt).toLocaleString('en-IN')}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

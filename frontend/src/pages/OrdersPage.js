import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import './OrdersPage.css';

const STATUS_STEPS = ['Pending', 'Booking Confirmed', 'Payment Done', 'On the Way', 'Delivered'];

const statusColor = {
  'Pending': '#e67e22',
  'Booking Confirmed': '#2980b9',
  'Payment Done': '#8e44ad',
  'On the Way': '#27ae60',
  'Delivered': '#1abc9c',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await API.get('/orders/my-orders');
        setOrders(data.orders || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="orders-page page-wrapper">
      <div className="container">
        <div className="page-heading">
          <h1>My Orders</h1>
          <p>{orders.length} order{orders.length !== 1 ? 's' : ''} placed</p>
        </div>

        {loading ? (
          <div>{[...Array(3)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: '120px', borderRadius: '8px', marginBottom: '16px' }} />
          ))}</div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '16px' }}>📦</span>
            <h2>No orders yet</h2>
            <p>Browse our collection and place your first order!</p>
            <button className="btn-primary" onClick={() => navigate('/sarees')}>Explore Sarees</button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card" onClick={() => navigate(`/orders/${order._id}`)}>
                <div className="order-card-header">
                  <div>
                    <span className="order-number">Order #{order.orderNumber}</span>
                    <span className="order-date">{formatDate(order.placedAt)}</span>
                  </div>
                  <span className="order-status-badge" style={{ background: statusColor[order.status] + '22', color: statusColor[order.status], border: `1px solid ${statusColor[order.status]}44` }}>
                    {order.status}
                  </span>
                </div>
                <div className="order-items-preview">
                  {order.items?.slice(0, 3).map((item, i) => (
                    <div key={i} className="oip-item">
                      <img src={item.productImage || (item.product?.images?.[0]?.url) || 'https://via.placeholder.com/60'} alt={item.productName} className="oip-img" />
                    </div>
                  ))}
                  {order.items?.length > 3 && <div className="oip-more">+{order.items.length - 3}</div>}
                  <div className="oip-names">
                    <span>{order.items?.map(i => i.productName).join(', ')}</span>
                  </div>
                </div>
                <div className="order-card-footer">
                  <span className="items-count">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</span>
                  <span className="view-details-link">View Details →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

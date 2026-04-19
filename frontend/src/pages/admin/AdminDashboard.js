import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../utils/api';
import './Admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await API.get('/admin/dashboard');
        setStats(data.stats);
        setRecentOrders(data.recentOrders || []);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchDashboard();
  }, []);

  const STATUS_COLOR = { 'Pending': '#e67e22', 'Booking Confirmed': '#2980b9', 'Payment Done': '#8e44ad', 'On the Way': '#27ae60', 'Delivered': '#1abc9c' };

  return (
    <div className="admin-page page-wrapper">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Dipa Saree &amp; Blouse Museum — Control Panel</p>
          </div>
          <div className="admin-quick-links">
            <Link to="/admin/products" className="admin-quick-btn">+ Add Product</Link>
            <Link to="/admin/orders" className="admin-quick-btn secondary">View Orders</Link>
          </div>
        </div>

        {loading ? (
          <div className="stats-grid">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton" style={{ height: '100px', borderRadius: '8px' }} />
            ))}
          </div>
        ) : stats && (
          <div className="stats-grid">
            {[
              { label: 'Total Products', value: stats.totalProducts, icon: '🥻', color: '#8B0000', link: '/admin/products' },
              { label: 'Total Orders', value: stats.totalOrders, icon: '📦', color: '#2980b9', link: '/admin/orders' },
              { label: 'Total Customers', value: stats.totalUsers, icon: '👥', color: '#8e44ad', link: '/admin/orders' },
              { label: 'Pending Orders', value: stats.pendingOrders, icon: '⏳', color: '#e67e22', link: '/admin/orders?status=Pending' },
            ].map(({ label, value, icon, color, link }) => (
              <Link key={label} to={link} className="stat-card" style={{ borderTopColor: color }}>
                <span className="stat-icon">{icon}</span>
                <div>
                  <div className="stat-value" style={{ color }}>{value}</div>
                  <div className="stat-label">{label}</div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="admin-grid-2">
          {/* Recent Orders */}
          <div className="admin-card">
            <div className="admin-card-header">
              <h3>Recent Orders</h3>
              <Link to="/admin/orders">View All</Link>
            </div>
            {recentOrders.length === 0 ? (
              <p className="no-data">No orders yet</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr><th>Order #</th><th>Customer</th><th>Items</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order._id} onClick={() => window.location.href = `/admin/orders`} style={{ cursor: 'pointer' }}>
                      <td><Link to="/admin/orders" className="order-link">{order.orderNumber}</Link></td>
                      <td>{order.user?.name}<br /><small>{order.user?.phone}</small></td>
                      <td>{order.items?.length}</td>
                      <td>
                        <span className="status-pill" style={{ background: (STATUS_COLOR[order.status] || '#999') + '22', color: STATUS_COLOR[order.status] || '#999' }}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Quick nav */}
          <div className="admin-card">
            <div className="admin-card-header"><h3>Quick Navigation</h3></div>
            <div className="quick-nav-grid">
              {[
                { icon: '🥻', label: 'Manage Products', desc: 'Add, edit, delete sarees', link: '/admin/products' },
                { icon: '📦', label: 'Manage Orders', desc: 'View & update order status', link: '/admin/orders' },
                { icon: '🖼️', label: 'Carousel Images', desc: 'Update homepage slideshow', link: '/admin/carousel' },
              ].map(({ icon, label, desc, link }) => (
                <Link key={label} to={link} className="qn-item">
                  <span className="qn-icon">{icon}</span>
                  <div>
                    <strong>{label}</strong>
                    <p>{desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

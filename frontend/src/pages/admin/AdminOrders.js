import React, { useState, useEffect } from 'react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';

const STATUS_STEPS = ['Pending', 'Booking Confirmed', 'Payment Done', 'On the Way', 'Delivered'];
const STATUS_COLOR = { 'Pending': '#e67e22', 'Booking Confirmed': '#2980b9', 'Payment Done': '#8e44ad', 'On the Way': '#27ae60', 'Delivered': '#1abc9c' };

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [adminMsg, setAdminMsg] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const params = filter !== 'All' ? { status: filter } : {};
      const { data } = await API.get('/orders', { params });
      setOrders(data.orders || []);
    } catch { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchOrders(); }, [filter]);

  const openOrder = (order) => {
    setSelected(order);
    setNewStatus(order.status);
    setAdminMsg(order.adminMessage || '');
  };

  const handleUpdateStatus = async () => {
    if (!newStatus) return;
    setUpdating(true);
    try {
      await API.put(`/orders/${selected._id}/status`, { status: newStatus, message: adminMsg });
      toast.success('Order status updated!');
      setSelected(null);
      fetchOrders();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setUpdating(false); }
  };

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="admin-page page-wrapper">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <h1>Manage Orders</h1>
            <p>{orders.length} orders</p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="filter-tabs">
          {['All', ...STATUS_STEPS].map(s => (
            <button key={s} className={`filter-tab ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>{s}</button>
          ))}
        </div>

        {loading ? (
          <div>{[...Array(4)].map((_, i) => <div key={i} className="skeleton" style={{ height: '80px', marginBottom: '12px', borderRadius: '8px' }} />)}</div>
        ) : orders.length === 0 ? (
          <div className="no-data" style={{ textAlign: 'center', padding: '60px 0' }}>No orders found for this filter.</div>
        ) : (
          <div className="orders-admin-table">
            <table className="admin-table full">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order._id}>
                    <td><strong>{order.orderNumber}</strong></td>
                    <td>
                      <div>{order.user?.name}</div>
                      <small>{order.user?.phone}</small>
                    </td>
                    <td>{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</td>
                    <td><small>{formatDate(order.placedAt)}</small></td>
                    <td>
                      <span className="status-pill" style={{ background: (STATUS_COLOR[order.status] || '#999') + '22', color: STATUS_COLOR[order.status] || '#999' }}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <button className="apc-btn edit" onClick={() => openOrder(order)}>Manage</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Order detail modal */}
        {selected && (
          <div className="modal-overlay" onClick={() => setSelected(null)}>
            <div className="modal-box large" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Order #{selected.orderNumber}</h2>
                <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
              </div>

              <div className="order-modal-content">
                {/* Customer info */}
                <div className="om-section">
                  <h4>Customer Details</h4>
                  <p><strong>Name:</strong> {selected.user?.name}</p>
                  <p><strong>Phone:</strong> {selected.user?.phone}</p>
                  {selected.user?.email && <p><strong>Email:</strong> {selected.user.email}</p>}
                </div>

                {/* Items */}
                <div className="om-section">
                  <h4>Ordered Items</h4>
                  {selected.items?.map((item, i) => (
                    <div key={i} className="om-item">
                      <img src={item.productImage || 'https://via.placeholder.com/50'} alt={item.productName} />
                      <span>{item.productName} × {item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Delivery address */}
                {selected.shippingAddress && (
                  <div className="om-section">
                    <h4>Delivery Address</h4>
                    <p>{selected.shippingAddress.name}, {selected.shippingAddress.phone}</p>
                    <p>{selected.shippingAddress.address}, {selected.shippingAddress.city} {selected.shippingAddress.pincode}</p>
                  </div>
                )}

                {/* Update status */}
                <div className="om-section">
                  <h4>Update Status</h4>
                  <div className="form-group">
                    <label>New Status</label>
                    <select value={newStatus} onChange={e => setNewStatus(e.target.value)}>
                      {STATUS_STEPS.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message to Customer (optional)</label>
                    <textarea rows={2} value={adminMsg} onChange={e => setAdminMsg(e.target.value)} placeholder="E.g. Your saree has been dispatched via Blue Dart. Tracking: XXXX" />
                  </div>
                  <div className="modal-actions">
                    <button className="btn-primary" onClick={handleUpdateStatus} disabled={updating}>
                      {updating ? 'Updating...' : 'Update Status'}
                    </button>
                    <a
                      href={`https://wa.me/${selected.user?.phone?.startsWith('91') ? selected.user.phone : '91' + selected.user?.phone}?text=${encodeURIComponent(`Hi ${selected.user?.name}! Your order #${selected.orderNumber} status is now: ${newStatus}. ${adminMsg}`)}`}
                      target="_blank" rel="noreferrer"
                      className="btn-whatsapp" style={{ textDecoration: 'none' }}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      Notify Customer
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

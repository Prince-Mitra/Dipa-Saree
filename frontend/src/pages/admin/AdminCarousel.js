import React, { useState, useEffect } from 'react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminCarousel() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', subtitle: '', imageUrl: '', order: 0 });
  const [saving, setSaving] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/carousel');
      setItems(data.items || []);
    } catch { toast.error('Failed to load carousel'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchItems(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!form.imageUrl) { toast.error('Image URL is required'); return; }
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('subtitle', form.subtitle);
      formData.append('imageUrl', form.imageUrl);
      formData.append('order', form.order);
      await API.post('/carousel', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Carousel item added!');
      setShowForm(false);
      setForm({ title: '', subtitle: '', imageUrl: '', order: 0 });
      fetchItems();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add');
    } finally { setSaving(false); }
  };

  const handleToggle = async (item) => {
    try {
      await API.put(`/carousel/${item._id}`, { isActive: !item.isActive });
      toast.success(item.isActive ? 'Hidden from carousel' : 'Shown in carousel');
      fetchItems();
    } catch { toast.error('Update failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this carousel item?')) return;
    try {
      await API.delete(`/carousel/${id}`);
      toast.success('Deleted');
      fetchItems();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="admin-page page-wrapper">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <h1>Carousel / Slideshow</h1>
            <p>Manage homepage hero images</p>
          </div>
          <button className="admin-quick-btn" onClick={() => setShowForm(true)}>+ Add Slide</button>
        </div>

        {loading ? (
          <div className="carousel-admin-grid">
            {[...Array(3)].map((_, i) => <div key={i} className="skeleton" style={{ height: '200px', borderRadius: '8px' }} />)}
          </div>
        ) : items.length === 0 ? (
          <div className="no-data" style={{ textAlign: 'center', padding: '60px 0' }}>
            <p>No carousel items yet. Add your first slide!</p>
          </div>
        ) : (
          <div className="carousel-admin-grid">
            {items.map(item => (
              <div key={item._id} className={`carousel-admin-card ${!item.isActive ? 'inactive' : ''}`}>
                <div className="cac-img-wrap">
                  <img src={item.image?.url} alt={item.title || 'Slide'} />
                  {!item.isActive && <div className="cac-inactive-overlay">Hidden</div>}
                </div>
                <div className="cac-body">
                  <h3>{item.title || '(No title)'}</h3>
                  <p>{item.subtitle || '(No subtitle)'}</p>
                  <div className="cac-actions">
                    <button className={`apc-btn ${item.isActive ? 'feat' : 'edit'}`} onClick={() => handleToggle(item)}>
                      {item.isActive ? 'Hide' : 'Show'}
                    </button>
                    <button className="apc-btn del" onClick={() => handleDelete(item._id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showForm && (
          <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Add Carousel Slide</h2>
                <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
              </div>
              <form onSubmit={handleAdd} className="admin-form">
                <div className="form-group">
                  <label>Image URL *</label>
                  <input value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} placeholder="https://example.com/banner.jpg" required />
                </div>
                {form.imageUrl && (
                  <div style={{ marginBottom: '16px' }}>
                    <img src={form.imageUrl} alt="Preview" style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '6px' }} onError={e => e.target.style.display='none'} />
                  </div>
                )}
                <div className="form-group">
                  <label>Title (optional)</label>
                  <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="e.g. New Arrivals" />
                </div>
                <div className="form-group">
                  <label>Subtitle (optional)</label>
                  <input value={form.subtitle} onChange={e => setForm({...form, subtitle: e.target.value})} placeholder="e.g. Exclusive Kanjivaram Collection" />
                </div>
                <div className="form-group">
                  <label>Display Order</label>
                  <input type="number" value={form.order} onChange={e => setForm({...form, order: e.target.value})} />
                </div>
                <div className="modal-actions">
                  <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Adding...' : 'Add Slide'}</button>
                  <button type="button" className="btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

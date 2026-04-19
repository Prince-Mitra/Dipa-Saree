import React, { useState, useEffect } from 'react';
import API from '../../utils/api';
import toast from 'react-hot-toast';
import './Admin.css';

const EMPTY_FORM = { name: '', description: '', shortDescription: '', fabric: '', design: '', occasion: 'Wedding', color: '', category: 'Silk', isAvailable: true, isFeatured: false, imageUrls: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await API.get('/products');
      setProducts(data.products || []);
    } catch { toast.error('Failed to load products'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProducts(); }, []);

  const openAdd = () => { setForm(EMPTY_FORM); setEditProduct(null); setShowForm(true); };
  const openEdit = (p) => {
    setForm({ ...p, imageUrls: p.images?.map(i => i.url).join('\n') || '' });
    setEditProduct(p);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (k !== 'imageUrls' && k !== 'images') formData.append(k, v);
      });
      if (form.imageUrls) {
        form.imageUrls.split('\n').filter(u => u.trim()).forEach(url => formData.append('imageUrls', url.trim()));
      }
      if (editProduct) {
        await API.put(`/products/${editProduct._id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Product updated!');
      } else {
        await API.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Product added!');
      }
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/products/${id}`);
      toast.success('Product deleted');
      setDeleteConfirm(null);
      fetchProducts();
    } catch { toast.error('Delete failed'); }
  };

  const toggleFeatured = async (p) => {
    try {
      await API.put(`/products/${p._id}`, { isFeatured: !p.isFeatured });
      toast.success(p.isFeatured ? 'Removed from featured' : 'Added to featured');
      fetchProducts();
    } catch { toast.error('Update failed'); }
  };

  return (
    <div className="admin-page page-wrapper">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <h1>Manage Products</h1>
            <p>{products.length} sarees in collection</p>
          </div>
          <button className="admin-quick-btn" onClick={openAdd}>+ Add New Saree</button>
        </div>

        {loading ? (
          <div className="products-admin-grid">
            {[...Array(6)].map((_, i) => <div key={i} className="skeleton" style={{ height: '200px', borderRadius: '8px' }} />)}
          </div>
        ) : (
          <div className="products-admin-grid">
            {products.map(p => (
              <div key={p._id} className="admin-product-card">
                <div className="apc-img-wrap">
                  <img src={p.images?.[0]?.url || 'https://via.placeholder.com/200'} alt={p.name} />
                  {p.isFeatured && <span className="featured-badge">Featured</span>}
                  {!p.isAvailable && <span className="unavail-badge">Unavailable</span>}
                </div>
                <div className="apc-body">
                  <h3>{p.name}</h3>
                  <p>{p.fabric} · {p.occasion}</p>
                  <div className="apc-actions">
                    <button className="apc-btn edit" onClick={() => openEdit(p)}>Edit</button>
                    <button className="apc-btn feat" onClick={() => toggleFeatured(p)}>{p.isFeatured ? 'Unfeature' : 'Feature'}</button>
                    <button className="apc-btn del" onClick={() => setDeleteConfirm(p._id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add / Edit Form Modal */}
        {showForm && (
          <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <div className="modal-box large" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editProduct ? 'Edit Saree' : 'Add New Saree'}</h2>
                <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
              </div>
              <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Saree Name *</label>
                    <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                  </div>
                  <div className="form-group">
                    <label>Fabric *</label>
                    <input value={form.fabric} onChange={e => setForm({...form, fabric: e.target.value})} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description *</label>
                  <textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label>Short Description (max 150 chars)</label>
                  <input value={form.shortDescription} maxLength={150} onChange={e => setForm({...form, shortDescription: e.target.value})} />
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Design</label>
                    <input value={form.design} onChange={e => setForm({...form, design: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Color</label>
                    <input value={form.color} onChange={e => setForm({...form, color: e.target.value})} />
                  </div>
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label>Occasion</label>
                    <select value={form.occasion} onChange={e => setForm({...form, occasion: e.target.value})}>
                      {['Wedding','Festival','Casual','Party','Office','Daily Wear','Bridal'].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                      {['Silk','Cotton','Georgette','Chiffon','Linen','Banarasi','Kanjivaram','Designer','Others'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Image URLs (one per line — at least 5 recommended)</label>
                  <textarea rows={5} value={form.imageUrls} onChange={e => setForm({...form, imageUrls: e.target.value})} placeholder="https://example.com/saree1.jpg&#10;https://example.com/saree2.jpg&#10;..." />
                </div>
                <div className="form-checkboxes">
                  <label className="checkbox-label">
                    <input type="checkbox" checked={form.isAvailable} onChange={e => setForm({...form, isAvailable: e.target.checked})} />
                    Available for Order
                  </label>
                  <label className="checkbox-label">
                    <input type="checkbox" checked={form.isFeatured} onChange={e => setForm({...form, isFeatured: e.target.checked})} />
                    Feature on Homepage
                  </label>
                </div>
                <div className="modal-actions">
                  <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : (editProduct ? 'Save Changes' : 'Add Saree')}</button>
                  <button type="button" className="btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirm Modal */}
        {deleteConfirm && (
          <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
              <h3>Delete Product?</h3>
              <p>This action cannot be undone.</p>
              <div className="modal-actions">
                <button className="btn-primary" style={{background:'#e74c3c'}} onClick={() => handleDelete(deleteConfirm)}>Yes, Delete</button>
                <button className="btn-outline" onClick={() => setDeleteConfirm(null)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

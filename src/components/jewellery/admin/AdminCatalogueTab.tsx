import React, { useState, useMemo, useRef } from 'react';
import { useAarhaJewels } from '../../../context/AarhaJewelsContext';
import { useFocusTrap } from '../../../hooks/useFocusTrap';
import { JewelleryProduct, ProductCategory } from '../../../types/jewellery';
import {
  Plus,
  Search,
  Edit3,
  Archive,
  RotateCcw,
  Trash2,
  X,
  Upload,
} from 'lucide-react';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

const CATEGORIES: { value: ProductCategory; label: string }[] = [
  { value: 'necklaces', label: 'Necklaces' },
  { value: 'bracelets', label: 'Bracelets' },
  { value: 'earrings', label: 'Earrings' },
  { value: 'rings', label: 'Rings' },
  { value: 'craft-accessories', label: 'Craft Accessories' },
];

export const AdminCatalogueTab: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    archiveProduct,
    restoreProduct,
    deleteProductIfUnordered,
    adjustProductStock,
  } = useAarhaJewels();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'archived'>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<JewelleryProduct | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  useFocusTrap(modalRef, isModalOpen);

  // Form fields
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [primaryImage, setPrimaryImage] = useState('/images/craft/necklace.jpg');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ProductCategory>('necklaces');
  const [subcategory, setSubcategory] = useState('');
  const [quantity, setQuantity] = useState('5');
  const [price, setPrice] = useState('1200');
  const [size, setSize] = useState('');
  const [material, setMaterial] = useState('');
  const [stoneDetail, setStoneDetail] = useState('');
  const [craftFinish, setCraftFinish] = useState('');
  const [variantsCsv, setVariantsCsv] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [isDemonstration, setIsDemonstration] = useState(true);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      const active = p.isActive !== false;
      if (statusFilter === 'active' && !active) return false;
      if (statusFilter === 'archived' && active) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.sku || '').toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q)
      );
    });
  }, [products, search, catFilter, statusFilter]);

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setSku('');
    setPrimaryImage('/images/craft/necklace.jpg');
    setDescription('');
    setCategory('necklaces');
    setSubcategory('');
    setQuantity('5');
    setPrice('1200');
    setSize('');
    setMaterial('Natural Stone Beads & Braided Thread');
    setStoneDetail('');
    setCraftFinish('Handmade Workshop Piece');
    setVariantsCsv('');
    setIsActive(true);
    setFeatured(false);
    setIsDemonstration(false);
    setIsModalOpen(true);
  };

  const openEditModal = (prod: JewelleryProduct) => {
    setEditingProduct(prod);
    setName(prod.name);
    setSku(prod.sku || '');
    setPrimaryImage(prod.primaryImage);
    setDescription(prod.description);
    setCategory(prod.category);
    setSubcategory(prod.subcategory);
    setQuantity(String(prod.quantity));
    setPrice(String(prod.price));
    setSize(prod.size);
    setMaterial(prod.material || '');
    setStoneDetail(prod.stoneDetail || prod.gemstone || '');
    setCraftFinish(prod.craftFinish || prod.karatage || '');
    setVariantsCsv((prod.availableSizes || []).join(', '));
    setIsActive(prod.isActive !== false);
    setFeatured(Boolean(prod.featured));
    setIsDemonstration(Boolean(prod.isDemonstration));
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 1.5 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPrimaryImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedVariants = variantsCsv
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Omit<JewelleryProduct, 'id'> = {
      name: name.trim(),
      sku: sku.trim() || undefined,
      primaryImage: primaryImage.trim() || '/images/craft/necklace.jpg',
      description: description.trim(),
      category,
      subcategory: subcategory.trim() || 'Handmade Craft',
      quantity: Math.max(0, Math.floor(Number(quantity) || 0)),
      price: Math.max(0, Math.round(Number(price) || 0)),
      size: size.trim() || 'Standard craft dimension',
      material: material.trim() || undefined,
      stoneDetail: stoneDetail.trim() || undefined,
      craftFinish: craftFinish.trim() || undefined,
      availableSizes: parsedVariants.length > 0 ? parsedVariants : undefined,
      isActive,
      featured,
      isDemonstration,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
    } else {
      addProduct(payload);
    }
    setIsModalOpen(false);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.62rem 0.8rem',
    backgroundColor: 'var(--color-ivory)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-charcoal)',
    fontSize: '0.875rem',
    minHeight: '42px',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.6875rem',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--color-charcoal-light)',
    marginBottom: '0.3rem',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Filter Toolbar */}
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem 1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.85rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
          <div style={{ position: 'relative', flex: '1 1 220px', maxWidth: '320px' }}>
            <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
            <input
              type="search"
              aria-label="Search products by name, SKU, or subcategory"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, SKU, or subcategory..."
              style={{ ...inputStyle, paddingLeft: '2.2rem' }}
            />
          </div>

          <select
            aria-label="Filter by category"
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            style={{ ...inputStyle, width: 'auto', minWidth: '160px' }}
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>

          <select
            aria-label="Filter by active status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'archived')}
            style={{ ...inputStyle, width: 'auto', minWidth: '145px' }}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active Only</option>
            <option value="archived">Archived Only</option>
          </select>
        </div>

        <button type="button" className="btn-primary" onClick={openAddModal}>
          <Plus size={16} />
          <span>Add Creation</span>
        </button>
      </div>

      {/* Product Table */}
      <div
        className="table-scroll-wrapper"
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', minWidth: '780px' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--color-ivory)', borderBottom: '1px solid var(--color-border)', textAlign: 'left' }}>
              <th style={{ padding: '0.85rem 1rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-light)' }}>Product</th>
              <th style={{ padding: '0.85rem 0.75rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-light)' }}>Category</th>
              <th style={{ padding: '0.85rem 0.75rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-light)' }}>Price</th>
              <th style={{ padding: '0.85rem 0.75rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-light)' }}>Stock</th>
              <th style={{ padding: '0.85rem 0.75rem', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-light)' }}>Visibility</th>
              <th style={{ padding: '0.85rem 1rem', textAlign: 'right', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-light)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '2.5rem 1rem', textAlign: 'center', color: 'var(--color-muted)' }}>
                  No products match the current filter.
                </td>
              </tr>
            ) : (
              filteredProducts.map((prod) => {
                const active = prod.isActive !== false;
                return (
                  <tr key={prod.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '0.85rem 1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <img
                          src={prod.primaryImage}
                          alt={prod.name}
                          style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', flexShrink: 0 }}
                        />
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--color-charcoal)' }}>{prod.name}</div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--color-muted)' }}>
                            {prod.sku ? `SKU: ${prod.sku} · ` : ''}{prod.size}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '0.85rem 0.75rem', color: 'var(--color-charcoal-light)' }}>
                      <div style={{ textTransform: 'capitalize', fontWeight: 500 }}>{prod.category}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-muted)' }}>{prod.subcategory}</div>
                    </td>
                    <td className="tabular-nums" style={{ padding: '0.85rem 0.75rem', fontWeight: 600, color: 'var(--color-charcoal)' }}>
                      {formatINR(prod.price)}
                    </td>
                    <td style={{ padding: '0.85rem 0.75rem' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                        <button
                          type="button"
                          aria-label={`Decrease stock for ${prod.name}`}
                          onClick={() => adjustProductStock(prod.id, -1)}
                          style={{ width: '28px', height: '28px', borderRadius: '4px', border: '1px solid var(--color-border-strong)', backgroundColor: 'var(--color-ivory)', cursor: 'pointer' }}
                        >
                          -
                        </button>
                        <span className="tabular-nums" style={{ minWidth: '28px', textAlign: 'center', fontWeight: 600, color: prod.quantity === 0 ? '#9E2A2B' : 'var(--color-charcoal)' }}>
                          {prod.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase stock for ${prod.name}`}
                          onClick={() => adjustProductStock(prod.id, 1)}
                          style={{ width: '28px', height: '28px', borderRadius: '4px', border: '1px solid var(--color-border-strong)', backgroundColor: 'var(--color-ivory)', cursor: 'pointer' }}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td style={{ padding: '0.85rem 0.75rem' }}>
                      <span
                        style={{
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '9999px',
                          backgroundColor: active ? 'rgba(29, 107, 74, 0.12)' : 'rgba(52, 52, 52, 0.1)',
                          color: active ? '#145339' : '#343434',
                        }}
                      >
                        {active ? 'Active' : 'Archived'}
                      </span>
                    </td>
                    <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                        <button
                          type="button"
                          aria-label={`Edit ${prod.name}`}
                          onClick={() => openEditModal(prod)}
                          style={{ padding: '0.4rem 0.6rem', border: '1px solid var(--color-border-strong)', borderRadius: '4px', backgroundColor: 'var(--color-white)', cursor: 'pointer', color: 'var(--color-teal-dark)' }}
                        >
                          <Edit3 size={14} />
                        </button>
                        {active ? (
                          <button
                            type="button"
                            aria-label={`Archive ${prod.name}`}
                            onClick={() => archiveProduct(prod.id)}
                            title="Archive product (keeps order history intact)"
                            style={{ padding: '0.4rem 0.6rem', border: '1px solid var(--color-border-strong)', borderRadius: '4px', backgroundColor: 'var(--color-white)', cursor: 'pointer', color: 'var(--color-gold-dark)' }}
                          >
                            <Archive size={14} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Restore ${prod.name}`}
                            onClick={() => restoreProduct(prod.id)}
                            title="Restore product to storefront"
                            style={{ padding: '0.4rem 0.6rem', border: '1px solid var(--color-border-strong)', borderRadius: '4px', backgroundColor: 'var(--color-white)', cursor: 'pointer', color: 'var(--color-teal)' }}
                          >
                            <RotateCcw size={14} />
                          </button>
                        )}
                        <button
                          type="button"
                          aria-label={`Delete ${prod.name}`}
                          onClick={() => deleteProductIfUnordered(prod.id)}
                          title="Delete if never ordered (archives automatically if referenced by orders)"
                          style={{ padding: '0.4rem 0.6rem', border: '1px solid var(--color-border-strong)', borderRadius: '4px', backgroundColor: 'var(--color-white)', cursor: 'pointer', color: '#9E2A2B' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div role="dialog" aria-modal="true" aria-labelledby="adm-prod-modal-title" className="modal-overlay" style={{ padding: '1rem' }}>
          <div className="modal-backdrop" onClick={() => setIsModalOpen(false)} aria-hidden="true" />
          <div
            ref={modalRef}
            tabIndex={-1}
            className="modal-card animate-scale-up"
            style={{
              maxWidth: '680px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              backgroundColor: 'var(--color-white)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border-gold)',
              boxShadow: 'var(--shadow-xl)',
              position: 'relative',
              zIndex: 1,
            }}
          >
            <div style={{ backgroundColor: 'var(--color-teal)', color: 'var(--color-white)', padding: '1.15rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 id="adm-prod-modal-title" className="font-serif" style={{ fontSize: '1.35rem', color: 'var(--color-white)' }}>
                {editingProduct ? `Edit: ${editingProduct.name}` : 'Add Catalogue Piece'}
              </h3>
              <button type="button" onClick={() => setIsModalOpen(false)} aria-label="Close product form" style={{ background: 'none', border: 'none', color: 'var(--color-white)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="grid-2-col" style={{ gap: '1rem' }}>
                <div>
                  <label htmlFor="prod-name" style={labelStyle}>Product Name *</label>
                  <input id="prod-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="prod-sku" style={labelStyle}>SKU Code (Optional)</label>
                  <input id="prod-sku" type="text" value={sku} onChange={(e) => setSku(e.target.value)} placeholder="e.g. AJ-NCK-01" style={inputStyle} />
                </div>
              </div>

              <div className="grid-2-col" style={{ gap: '1rem' }}>
                <div>
                  <label htmlFor="prod-cat" style={labelStyle}>Category *</label>
                  <select id="prod-cat" value={category} onChange={(e) => setCategory(e.target.value as ProductCategory)} style={inputStyle}>
                    {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="prod-subcat" style={labelStyle}>Subcategory *</label>
                  <input id="prod-subcat" type="text" required value={subcategory} onChange={(e) => setSubcategory(e.target.value)} placeholder="e.g. Stone-Bead Strand" style={inputStyle} />
                </div>
              </div>

              <div className="grid-3-col" style={{ gap: '1rem' }}>
                <div>
                  <label htmlFor="prod-price" style={labelStyle}>Price (INR) *</label>
                  <input id="prod-price" type="number" min={0} required value={price} onChange={(e) => setPrice(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="prod-qty" style={labelStyle}>Stock Quantity *</label>
                  <input id="prod-qty" type="number" min={0} required value={quantity} onChange={(e) => setQuantity(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="prod-size" style={labelStyle}>Dimensions / Spec *</label>
                  <input id="prod-size" type="text" required value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 18 in strand" style={inputStyle} />
                </div>
              </div>

              <div>
                <label htmlFor="prod-desc" style={labelStyle}>Description *</label>
                <textarea id="prod-desc" required rows={3} value={description} onChange={(e) => setDescription(e.target.value)} style={{ ...inputStyle, minHeight: '84px', resize: 'vertical' }} />
              </div>

              <div>
                <label htmlFor="prod-img" style={labelStyle}>Product Image Path / Data URL *</label>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input id="prod-img" type="text" required value={primaryImage} onChange={(e) => setPrimaryImage(e.target.value)} style={{ ...inputStyle, flex: 1, minWidth: '200px' }} />
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.6rem 0.9rem', border: '1px solid var(--color-border-strong)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600, backgroundColor: 'var(--color-ivory)' }}>
                    <Upload size={14} />
                    <span>Upload Image</span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                </div>
              </div>

              <div className="grid-2-col" style={{ gap: '1rem' }}>
                <div>
                  <label htmlFor="prod-material" style={labelStyle}>Materials (Optional)</label>
                  <input id="prod-material" type="text" value={material} onChange={(e) => setMaterial(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label htmlFor="prod-variants" style={labelStyle}>Sizes / Variants (Comma-separated, ONLY if supplied)</label>
                  <input id="prod-variants" type="text" value={variantsCsv} onChange={(e) => setVariantsCsv(e.target.value)} placeholder="Leave blank if single piece" style={inputStyle} />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.84rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
                  <span>Active on Storefront</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={featured} onChange={(e) => setFeatured(e.target.checked)} />
                  <span>Featured Piece</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={isDemonstration} onChange={(e) => setIsDemonstration(e.target.checked)} />
                  <span>Mark as Sample/Demonstration Item</span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
                <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

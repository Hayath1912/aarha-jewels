import React, { useState, useMemo, useRef } from 'react';
import { useAarhaJewels } from '../../../context/AarhaJewelsContext';
import {
  JewelleryProduct,
  ProductCategory,
  DemoOrder,
  DemoOrderStatus,
  CatalogueImportRowResult,
} from '../../../types/jewellery';
import {
  Package,
  Plus,
  Search,
  Upload,
  Download,
  Edit2,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Eye,
  ArrowLeft,
  RefreshCw,
  SlidersHorizontal,
  DollarSign,
  TrendingUp,
  Clock,
  Truck,
  ShieldCheck,
  Check,
  X,
  FileSpreadsheet,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';

export const AtelierAdminPortal: React.FC = () => {
  const {
    setCurrentView,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    adjustProductStock,
    bulkImportProducts,
    demoOrders,
    updateDemoOrderStatus,
    resetAllDemonstrationData,
    addToast,
  } = useAarhaJewels();

  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'import' | 'orders'>('overview');

  // Search & Filters for Products
  const [productSearch, setProductSearch] = useState('');
  const [productCatFilter, setProductCatFilter] = useState<string>('all');
  const [productStockFilter, setProductStockFilter] = useState<'all' | 'in_stock' | 'low_stock' | 'out_of_stock'>('all');

  // Add / Edit Product Modal State
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productFormData, setProductFormData] = useState<Omit<JewelleryProduct, 'id'>>({
    name: '',
    primaryImage: '/images/craft/ring.jpg',
    secondaryImage: '',
    description: '',
    category: 'rings',
    subcategory: 'Stone Rings',
    quantity: 5,
    price: 3500,
    size: 'Size 6 (US)',
    subtitle: 'Handmade Stone Creation',
    material: 'Handcrafted craft setting',
    gemstone: 'Natural stone element',
    karatage: 'Handmade artisan finish',
    dimensions: '',
    isDemonstration: true,
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Order Detail Drawer State
  const [selectedOrder, setSelectedOrder] = useState<DemoOrder | null>(null);
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Catalogue Import State
  const [importResults, setImportResults] = useState<CatalogueImportRowResult[] | null>(null);
  const [importFileName, setImportFileName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Platform KPIs
  const totalStockUnits = useMemo(() => {
    return products.reduce((acc: number, p: JewelleryProduct) => acc + p.quantity, 0);
  }, [products]);

  const outOfStockCount = useMemo(() => {
    return products.filter((p: JewelleryProduct) => p.quantity <= 0).length;
  }, [products]);

  const lowStockCount = useMemo(() => {
    return products.filter((p: JewelleryProduct) => p.quantity > 0 && p.quantity <= 3).length;
  }, [products]);

  const demoGmv = useMemo(() => {
    return demoOrders.reduce((acc: number, o: DemoOrder) => acc + o.grandTotal, 0);
  }, [demoOrders]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return products.filter((p: JewelleryProduct) => {
      if (productCatFilter !== 'all' && p.category !== productCatFilter) return false;
      if (productStockFilter === 'in_stock' && p.quantity <= 0) return false;
      if (productStockFilter === 'low_stock' && (p.quantity <= 0 || p.quantity > 3)) return false;
      if (productStockFilter === 'out_of_stock' && p.quantity > 0) return false;

      if (productSearch.trim()) {
        const q = productSearch.toLowerCase();
        const mName = p.name.toLowerCase().includes(q);
        const mSub = p.subcategory.toLowerCase().includes(q);
        const mSku = (p.sku || '').toLowerCase().includes(q);
        if (!mName && !mSub && !mSku) return false;
      }
      return true;
    });
  }, [products, productCatFilter, productStockFilter, productSearch]);

  // Filtered Orders
  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return demoOrders;
    return demoOrders.filter((o: DemoOrder) => o.status === orderStatusFilter);
  }, [demoOrders, orderStatusFilter]);

  // Open Form for Adding New Product
  const handleOpenAddProduct = () => {
    setEditingProductId(null);
    setProductFormData({
      name: '',
      primaryImage: '/images/craft/ring.jpg',
      secondaryImage: '',
      description: '',
      category: 'rings',
      subcategory: 'Stone Rings',
      quantity: 5,
      price: 3500,
      size: 'Size 6 (US)',
      subtitle: 'Handmade Stone Creation',
      material: 'Handcrafted craft setting',
      gemstone: 'Natural stone element',
      karatage: 'Handmade artisan finish',
      dimensions: 'Band width 3.0mm',
      isDemonstration: true,
    });
    setFormErrors({});
    setIsProductFormOpen(true);
  };

  // Open Form for Editing Existing Product
  const handleOpenEditProduct = (product: JewelleryProduct) => {
    setEditingProductId(product.id);
    setProductFormData({
      name: product.name,
      primaryImage: product.primaryImage,
      secondaryImage: product.secondaryImage || '',
      description: product.description,
      category: product.category,
      subcategory: product.subcategory,
      quantity: product.quantity,
      price: product.price,
      size: product.size,
      subtitle: product.subtitle || '',
      material: product.material || '',
      gemstone: product.gemstone || '',
      karatage: product.karatage || 'Handmade finish',
      dimensions: product.dimensions || '',
      isDemonstration: true,
    });
    setFormErrors({});
    setIsProductFormOpen(true);
  };

  const validateProductForm = (): boolean => {
    const errs: Record<string, string> = {};
    if (!productFormData.name.trim()) errs.name = 'Product name is required.';
    if (!productFormData.primaryImage.trim()) errs.primaryImage = 'Image URL is required.';
    if (!productFormData.description.trim()) errs.description = 'Description is required.';
    if (productFormData.price <= 0) errs.price = 'Price must be greater than 0.';
    if (productFormData.quantity < 0) errs.quantity = 'Quantity cannot be negative.';
    if (!productFormData.size.trim()) errs.size = 'Size is required.';
    if (!productFormData.subcategory.trim()) errs.subcategory = 'Subcategory is required.';

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateProductForm()) return;

    if (editingProductId) {
      updateProduct(editingProductId, productFormData);
    } else {
      addProduct(productFormData);
    }
    setIsProductFormOpen(false);
  };

  const handleDeleteProduct = (product: JewelleryProduct) => {
    if (window.confirm(`Are you sure you want to remove "${product.name}" from the initiative catalogue?`)) {
      deleteProduct(product.id);
    }
  };

  // Catalogue Import Handlers
  const handleDownloadTemplate = () => {
    const csvContent = [
      'name,primaryImage,description,category,subcategory,quantity,price,size,material,gemstone,karatage',
      '"Handcrafted Sunburst Stone Ring","/images/craft/ring.jpg","Individually shaped stone ring crafted in our community workshops.","rings","Stone Rings",6,3500,"Size 6 (US)","Handcrafted metal setting","Polished natural stone","Handmade artisan finish"',
      '"Handmade Earth & Stone Strand Necklace","/images/craft/necklace.jpg","Earth-toned stone beads hand-threaded during creative craft sessions.","necklaces","Stone Necklaces",4,4800,"18 Inch","Hand-knotted cord","Selected stone beads","Hand-assembled"',
      '"Forest Green Stone Drop Earrings","/images/craft/earrings.jpg","Selected green stone pieces set into handcrafted drop mounts.","earrings","Drop Earrings",5,3200,"Drop 28mm","Handcrafted earwire","Green stone element","Hand-finished"',
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'aarha-jewels-catalogue-template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Template Downloaded', 'Aarha Jewels CSV catalogue template downloaded.', 'success');
  };

  const parseCsvLine = (line: string): string[] => {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current.trim());
    return result;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImportFileName(file.name);
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        if (!text) return;

        const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
        if (lines.length <= 1) {
          addToast('Empty File', 'The uploaded CSV file contains no data rows.', 'error');
          return;
        }

        // Header parse
        const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
        const rowResults: CatalogueImportRowResult[] = [];

        for (let i = 1; i < lines.length; i++) {
          const values = parseCsvLine(lines[i]);
          const errors: string[] = [];
          const warnings: string[] = [];

          const rowData: Record<string, any> = {};
          headers.forEach((h, idx) => {
            rowData[h] = values[idx] || '';
          });

          // Validation
          const name = rowData['name'] || '';
          const primaryImage = rowData['primaryimage'] || rowData['image'] || '';
          const description = rowData['description'] || '';
          const rawCat = (rowData['category'] || '').toLowerCase();
          const subcategory = rowData['subcategory'] || 'Handmade Stone Jewellery';
          const quantity = parseInt(rowData['quantity'] || '0', 10);
          const price = parseFloat(rowData['price'] || '0');
          const size = rowData['size'] || 'Standard';

          if (!name) errors.push('Missing product name.');
          if (!primaryImage) errors.push('Missing image URL.');
          if (!description) errors.push('Missing description.');

          const validCategories: ProductCategory[] = ['rings', 'necklaces', 'earrings', 'bracelets'];
          let category: ProductCategory = 'rings';
          if (validCategories.includes(rawCat as any)) {
            category = rawCat as ProductCategory;
          } else {
            errors.push(`Invalid category "${rawCat}". Must be rings, necklaces, earrings, or bracelets.`);
          }

          if (isNaN(price) || price <= 0) errors.push('Price must be a valid positive number.');
          if (isNaN(quantity) || quantity < 0) errors.push('Quantity must be 0 or greater.');

          // Duplicate detection
          const isDuplicate = products.some((p: JewelleryProduct) => p.name.toLowerCase() === name.toLowerCase());
          if (isDuplicate) {
            warnings.push('A creation with this name already exists in the catalogue.');
          }

          rowResults.push({
            rowNumber: i + 1,
            data: {
              name,
              primaryImage,
              description,
              category,
              subcategory,
              quantity: isNaN(quantity) ? 0 : quantity,
              price: isNaN(price) ? 0 : price,
              size,
              material: rowData['material'] || 'Craft Setting',
              gemstone: rowData['gemstone'] || 'Selected natural stone',
              karatage: rowData['karatage'] || 'Handmade finish',
            },
            isValid: errors.length === 0,
            isDuplicate,
            errors,
            warnings,
          });
        }

        setImportResults(rowResults);
        addToast('File Analyzed', `Parsed ${rowResults.length} rows. Please review preview below.`, 'info');
      } catch (err) {
        console.error('Failed to parse CSV', err);
        addToast('Parse Error', 'Could not parse the CSV file. Please use the official template.', 'error');
      }
    };

    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    if (!importResults) return;

    const validRows = importResults.filter((r) => r.isValid);
    if (validRows.length === 0) {
      addToast('No Valid Rows', 'There are no valid rows to import.', 'error');
      return;
    }

    const itemsToImport = validRows.map((r) => ({
      name: r.data.name!,
      primaryImage: r.data.primaryImage!,
      description: r.data.description!,
      category: r.data.category as ProductCategory,
      subcategory: r.data.subcategory || 'Handmade Selection',
      quantity: r.data.quantity ?? 1,
      price: r.data.price ?? 3500,
      size: r.data.size || 'Standard',
      material: r.data.material,
      gemstone: r.data.gemstone,
      karatage: r.data.karatage,
      isDemonstration: true,
    }));

    bulkImportProducts(itemsToImport);
    setImportResults(null);
    setImportFileName('');
    setActiveTab('products');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--color-ivory)',
        color: 'var(--color-charcoal)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Admin Header Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: 'var(--color-burgundy-dark)',
          color: 'var(--color-ivory)',
          borderBottom: '1px solid rgba(197, 168, 128, 0.3)',
          padding: '14px 24px',
        }}
      >
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          {/* Brand & Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              onClick={() => setCurrentView('home')}
              aria-label="Return to Storefront"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(250, 248, 245, 0.1)',
                color: 'var(--color-ivory)',
                border: '1px solid rgba(250, 248, 245, 0.2)',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.04em',
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(250, 248, 245, 0.2)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(250, 248, 245, 0.1)')}
            >
              <ArrowLeft size={13} />
              <span>Storefront</span>
            </button>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '19px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-ivory)',
                  }}
                >
                  AARHA JEWELS
                </span>
                <span
                  style={{
                    fontSize: '9px',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    backgroundColor: 'var(--color-gold)',
                    color: 'var(--color-burgundy-dark)',
                  }}
                >
                  Initiative Admin
                </span>
              </div>
              <span style={{ fontSize: '11px', color: 'var(--color-gold-light)', opacity: 0.85 }}>
                Local Catalogue & Demonstration Orders Management
              </span>
            </div>
          </div>

          {/* Quick Utility Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => {
                if (window.confirm('Reset local catalogue and demonstration orders back to initial seed data?')) {
                  resetAllDemonstrationData();
                }
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '9999px',
                backgroundColor: 'transparent',
                color: 'var(--color-gold-light)',
                border: '1px solid rgba(197, 168, 128, 0.4)',
                fontSize: '11px',
                fontWeight: 600,
              }}
              title="Reset browser demonstration data"
            >
              <RefreshCw size={12} />
              <span>Reset Demo State</span>
            </button>

            <button
              onClick={handleOpenAddProduct}
              className="btn-primary"
              style={{
                padding: '8px 18px',
                fontSize: '11px',
                backgroundColor: 'var(--color-gold)',
                color: 'var(--color-burgundy-dark)',
                borderColor: 'var(--color-gold)',
              }}
            >
              <Plus size={14} />
              <span>New Creation</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ maxWidth: '1440px', margin: '14px auto 0', display: 'flex', gap: '8px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '10px' }}>
          {[
            { id: 'overview', label: 'Dashboard & Metrics', icon: TrendingUp },
            { id: 'products', label: `Catalogue (${products.length})`, icon: Package },
            { id: 'import', label: 'Catalogue Import (CSV)', icon: FileSpreadsheet },
            { id: 'orders', label: `Demonstration Orders (${demoOrders.length})`, icon: Clock },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '12px',
                  fontWeight: 600,
                  backgroundColor: isActive ? 'rgba(250, 248, 245, 0.15)' : 'transparent',
                  color: isActive ? 'var(--color-gold-light)' : 'var(--color-ivory)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <tab.icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Container */}
      <main style={{ flex: 1, maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '32px 24px' }}>
        {/* TAB 1: OVERVIEW & KPIS */}
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* KPI Cards Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '20px',
              }}
            >
              {/* Card 1: Total Products */}
              <div
                style={{
                  backgroundColor: 'var(--color-ivory-pure)',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                  padding: '22px',
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)' }}>
                    Active Catalogue
                  </span>
                  <Package size={18} style={{ color: 'var(--color-burgundy)' }} />
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                  {products.length}
                </div>
                <span style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>
                  High jewellery silhouettes active
                </span>
              </div>

              {/* Card 2: Total Stock Units */}
              <div
                style={{
                  backgroundColor: 'var(--color-ivory-pure)',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                  padding: '22px',
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)' }}>
                    Total Stock Available
                  </span>
                  <ShieldCheck size={18} style={{ color: 'var(--color-gold-dark)' }} />
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                  {totalStockUnits}
                </div>
                <span style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>
                  Handcrafted units currently in atelier
                </span>
              </div>

              {/* Card 3: Stock Alerts */}
              <div
                style={{
                  backgroundColor: 'var(--color-ivory-pure)',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                  padding: '22px',
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)' }}>
                    Allocation Alerts
                  </span>
                  <AlertTriangle size={18} style={{ color: '#d97706' }} />
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '32px', fontWeight: 700, color: '#d97706' }}>
                  {lowStockCount + outOfStockCount}
                </div>
                <span style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>
                  {lowStockCount} low stock • {outOfStockCount} allocated
                </span>
              </div>

              {/* Card 4: Demo GMV */}
              <div
                style={{
                  backgroundColor: 'var(--color-ivory-pure)',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                  padding: '22px',
                  boxShadow: 'var(--shadow-subtle)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-charcoal-subtle)' }}>
                    Demonstration Value
                  </span>
                  <TrendingUp size={18} style={{ color: '#15803d' }} />
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '30px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                  ₹{demoGmv.toLocaleString('en-IN')}
                </div>
                <span style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>
                  From {demoOrders.length} test order inquiry(s)
                </span>
              </div>
            </div>

            {/* Quick Actions Bar */}
            <div
              style={{
                backgroundColor: 'var(--color-beige)',
                borderRadius: '14px',
                padding: '20px 24px',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--color-burgundy-dark)', margin: '0 0 2px' }}>
                  Quick Atelier Actions
                </h4>
                <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: 0 }}>
                  Manage jewellery inventory, import client catalogues, and simulate concierge fulfillment.
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <button
                  onClick={handleOpenAddProduct}
                  className="btn-primary"
                  style={{ padding: '9px 16px', fontSize: '11px' }}
                >
                  <Plus size={13} />
                  <span>Add Product</span>
                </button>
                <button
                  onClick={() => setActiveTab('import')}
                  className="btn-secondary"
                  style={{ padding: '9px 16px', fontSize: '11px', backgroundColor: 'var(--color-ivory-pure)' }}
                >
                  <Upload size={13} />
                  <span>Import Catalogue</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="btn-secondary"
                  style={{ padding: '9px 16px', fontSize: '11px', backgroundColor: 'var(--color-ivory-pure)' }}
                >
                  <Clock size={13} />
                  <span>View Orders</span>
                </button>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--color-burgundy-dark)', margin: 0 }}>
                  Recent Demonstration Orders
                </h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  style={{ fontSize: '12px', color: 'var(--color-burgundy)', fontWeight: 600 }}
                >
                  View All Orders →
                </button>
              </div>

              <div style={{ backgroundColor: 'var(--color-ivory-pure)', border: '1px solid var(--color-border)', borderRadius: '12px', overflow: 'hidden' }}>
                {demoOrders.slice(0, 5).map((order: DemoOrder, idx: number) => (
                  <div
                    key={order.id}
                    onClick={() => {
                      setSelectedOrder(order);
                      setActiveTab('orders');
                    }}
                    style={{
                      padding: '14px 20px',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      borderBottom: idx < Math.min(demoOrders.length, 5) - 1 ? '1px solid var(--color-border)' : 'none',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-beige)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <div>
                      <span style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', fontWeight: 700, color: 'var(--color-burgundy-dark)', marginRight: '10px' }}>
                        {order.orderNumber}
                      </span>
                      <span style={{ fontSize: '12px', color: 'var(--color-charcoal)' }}>
                        {order.shippingAddress.fullName} ({order.shippingAddress.city})
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)' }}>
                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                        ₹{order.grandTotal.toLocaleString('en-IN')}
                      </span>
                      <span
                        style={{
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '3px 8px',
                          borderRadius: '9999px',
                          backgroundColor: 'var(--color-beige)',
                          color: 'var(--color-burgundy-dark)',
                        }}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCT CATALOGUE MANAGEMENT */}
        {activeTab === 'products' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Filter and Search Bar */}
            <div
              style={{
                backgroundColor: 'var(--color-ivory-pure)',
                border: '1px solid var(--color-border)',
                borderRadius: '14px',
                padding: '16px 20px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '14px',
              }}
            >
              {/* Search */}
              <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '380px' }}>
                <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-charcoal-subtle)' }} />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search catalogue by name, SKU, or subcategory..."
                  style={{
                    width: '100%',
                    padding: '8px 12px 8px 34px',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory)',
                    fontSize: '12px',
                  }}
                />
              </div>

              {/* Filters */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                {/* Category Dropdown */}
                <select
                  value={productCatFilter}
                  onChange={(e) => setProductCatFilter(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory)',
                    fontSize: '12px',
                  }}
                >
                  <option value="all">All Categories</option>
                  <option value="rings">Rings</option>
                  <option value="necklaces">Necklaces</option>
                  <option value="earrings">Earrings</option>
                  <option value="bracelets">Bracelets</option>
                </select>

                {/* Stock Level Dropdown */}
                <select
                  value={productStockFilter}
                  onChange={(e) => setProductStockFilter(e.target.value as any)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory)',
                    fontSize: '12px',
                  }}
                >
                  <option value="all">All Stock Statuses</option>
                  <option value="in_stock">In Stock (Positive)</option>
                  <option value="low_stock">Low Stock (≤ 3)</option>
                  <option value="out_of_stock">Out of Stock (0)</option>
                </select>

                <button
                  onClick={handleOpenAddProduct}
                  className="btn-primary"
                  style={{ padding: '8px 16px', fontSize: '11px' }}
                >
                  <Plus size={13} />
                  <span>Add Product</span>
                </button>
              </div>
            </div>

            {/* Products Table */}
            <div style={{ backgroundColor: 'var(--color-ivory-pure)', border: '1px solid var(--color-border)', borderRadius: '14px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px' }}>
                <thead>
                  <tr style={{ backgroundColor: 'var(--color-beige)', borderBottom: '1px solid var(--color-border)', color: 'var(--color-charcoal-muted)' }}>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Product</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Category / Subcategory</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Size</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Price</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Stock Qty</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ padding: '48px', textAlign: 'center', color: 'var(--color-charcoal-muted)' }}>
                        No products match your current search or filters.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((p: JewelleryProduct) => {
                      const isOutOfStock = p.quantity <= 0;
                      const isLowStock = p.quantity > 0 && p.quantity <= 3;

                      return (
                        <tr
                          key={p.id}
                          style={{
                            borderBottom: '1px solid var(--color-border)',
                            transition: 'background-color 0.15s ease',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-ivory)')}
                          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                        >
                          {/* Product Image & Name */}
                          <td style={{ padding: '12px 16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <img
                                src={p.primaryImage}
                                alt={p.name}
                                style={{ width: '44px', height: '44px', borderRadius: '6px', objectFit: 'cover', flexShrink: 0 }}
                              />
                              <div>
                                <div style={{ fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 600, color: 'var(--color-burgundy-dark)' }}>
                                  {p.name}
                                </div>
                                <span style={{ fontSize: '10px', color: 'var(--color-charcoal-subtle)' }}>
                                  SKU: {p.sku || 'N/A'}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Category */}
                          <td style={{ padding: '12px 16px' }}>
                            <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{p.category}</span>
                            <div style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)' }}>{p.subcategory}</div>
                          </td>

                          {/* Size */}
                          <td style={{ padding: '12px 16px', color: 'var(--color-charcoal-muted)' }}>
                            {p.size}
                          </td>

                          {/* Price */}
                          <td style={{ padding: '12px 16px', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                            ₹{p.price.toLocaleString('en-IN')}
                          </td>

                          {/* Stock Quantity & Controls */}
                          <td style={{ padding: '12px 16px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <button
                                onClick={() => adjustProductStock(p.id, -1)}
                                disabled={p.quantity <= 0}
                                style={{ width: '22px', height: '22px', borderRadius: '4px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-beige)' }}
                              >
                                -
                              </button>
                              <span
                                style={{
                                  fontWeight: 700,
                                  minWidth: '24px',
                                  textAlign: 'center',
                                  color: isOutOfStock ? '#dc2626' : isLowStock ? '#d97706' : 'var(--color-charcoal)',
                                }}
                              >
                                {p.quantity}
                              </span>
                              <button
                                onClick={() => adjustProductStock(p.id, 1)}
                                style={{ width: '22px', height: '22px', borderRadius: '4px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-beige)' }}
                              >
                                +
                              </button>

                              {isOutOfStock ? (
                                <span style={{ fontSize: '9px', fontWeight: 700, color: '#dc2626', textTransform: 'uppercase' }}>Out</span>
                              ) : isLowStock ? (
                                <span style={{ fontSize: '9px', fontWeight: 700, color: '#d97706', textTransform: 'uppercase' }}>Low</span>
                              ) : null}
                            </div>
                          </td>

                          {/* Actions */}
                          <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                            <div style={{ display: 'inline-flex', gap: '6px' }}>
                              <button
                                onClick={() => handleOpenEditProduct(p)}
                                aria-label={`Edit ${p.name}`}
                                style={{
                                  padding: '6px',
                                  borderRadius: '6px',
                                  border: '1px solid var(--color-border)',
                                  color: 'var(--color-burgundy)',
                                  backgroundColor: 'transparent',
                                }}
                              >
                                <Edit2 size={13} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p)}
                                aria-label={`Delete ${p.name}`}
                                style={{
                                  padding: '6px',
                                  borderRadius: '6px',
                                  border: '1px solid var(--color-border)',
                                  color: '#dc2626',
                                  backgroundColor: 'transparent',
                                }}
                              >
                                <Trash2 size={13} />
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
          </div>
        )}

        {/* TAB 3: CATALOGUE IMPORT INTERFACE */}
        {activeTab === 'import' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', maxWidth: '960px', margin: '0 auto' }}>
            {/* Header info */}
            <div style={{ backgroundColor: 'var(--color-ivory-pure)', border: '1px solid var(--color-border)', borderRadius: '14px', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', color: 'var(--color-burgundy-dark)', margin: '0 0 6px' }}>
                    Catalogue File Import Engine
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--color-charcoal-muted)', margin: 0, lineHeight: 1.5 }}>
                    Import new high jewellery inventory in bulk using our verified CSV template matching all 8 agreed product fields.
                  </p>
                </div>

                <button
                  onClick={handleDownloadTemplate}
                  className="btn-primary"
                  style={{ padding: '10px 20px', fontSize: '11px', backgroundColor: 'var(--color-burgundy)' }}
                >
                  <Download size={14} />
                  <span>Download Sample CSV Template</span>
                </button>
              </div>

              {/* Agreed 8 Fields Reference Pill */}
              <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-gold-dark)', display: 'block', marginBottom: '8px' }}>
                  Required Agreed Schema:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', fontSize: '11px' }}>
                  {['1. Product Name', '2. Product Image', '3. Description', '4. Category', '5. Subcategory', '6. Quantity', '7. Price', '8. Size'].map((field) => (
                    <span key={field} style={{ padding: '3px 10px', borderRadius: '9999px', backgroundColor: 'var(--color-beige)', color: 'var(--color-burgundy-dark)', fontWeight: 600 }}>
                      {field}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Upload Area */}
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                backgroundColor: 'var(--color-ivory-pure)',
                border: '2px dashed var(--color-gold)',
                borderRadius: '16px',
                padding: '48px 24px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-beige)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-ivory-pure)')}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                style={{ display: 'none' }}
                onChange={handleFileUpload}
              />
              <Upload size={38} style={{ color: 'var(--color-gold-dark)', margin: '0 auto 12px' }} />
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '19px', color: 'var(--color-burgundy-dark)', marginBottom: '4px' }}>
                {importFileName ? `Selected: ${importFileName}` : 'Select or Drop CSV Catalogue File'}
              </h4>
              <p style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)', margin: '0 0 16px' }}>
                Supports standard comma-separated values (.csv) with headers.
              </p>
              <span
                style={{
                  display: 'inline-block',
                  padding: '8px 18px',
                  borderRadius: '9999px',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-ivory)',
                  fontSize: '11px',
                  fontWeight: 600,
                }}
              >
                Browse Local File
              </span>
            </div>

            {/* Preview & Validation Report */}
            {importResults && (
              <div style={{ backgroundColor: 'var(--color-ivory-pure)', border: '1px solid var(--color-border)', borderRadius: '14px', padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--color-burgundy-dark)', margin: 0 }}>
                      Validation & Import Preview
                    </h4>
                    <span style={{ fontSize: '12px', color: 'var(--color-charcoal-muted)' }}>
                      {importResults.filter((r) => r.isValid).length} valid rows • {importResults.filter((r) => !r.isValid).length} errors • {importResults.filter((r) => r.isDuplicate).length} duplicate warnings
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      onClick={() => setImportResults(null)}
                      className="btn-secondary"
                      style={{ padding: '8px 16px', fontSize: '11px' }}
                    >
                      Clear
                    </button>
                    <button
                      onClick={handleConfirmImport}
                      disabled={importResults.filter((r) => r.isValid).length === 0}
                      className="btn-primary"
                      style={{ padding: '8px 20px', fontSize: '11px' }}
                    >
                      Confirm & Import ({importResults.filter((r) => r.isValid).length} Valid)
                    </button>
                  </div>
                </div>

                {/* Table of Parsed Rows */}
                <div style={{ maxHeight: '360px', overflowY: 'auto', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                    <thead style={{ backgroundColor: 'var(--color-beige)', position: 'sticky', top: 0 }}>
                      <tr>
                        <th style={{ padding: '8px 12px', textAlign: 'left' }}>Row</th>
                        <th style={{ padding: '8px 12px', textAlign: 'left' }}>Status</th>
                        <th style={{ padding: '8px 12px', textAlign: 'left' }}>Product Name</th>
                        <th style={{ padding: '8px 12px', textAlign: 'left' }}>Category</th>
                        <th style={{ padding: '8px 12px', textAlign: 'left' }}>Price</th>
                        <th style={{ padding: '8px 12px', textAlign: 'left' }}>Stock</th>
                        <th style={{ padding: '8px 12px', textAlign: 'left' }}>Issues / Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {importResults.map((res) => (
                        <tr
                          key={res.rowNumber}
                          style={{
                            borderBottom: '1px solid var(--color-border)',
                            backgroundColor: !res.isValid ? 'rgba(220, 38, 38, 0.04)' : res.isDuplicate ? 'rgba(217, 119, 6, 0.04)' : 'transparent',
                          }}
                        >
                          <td style={{ padding: '8px 12px', fontWeight: 600 }}>#{res.rowNumber}</td>
                          <td style={{ padding: '8px 12px' }}>
                            {res.isValid ? (
                              <span style={{ color: '#15803d', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                <Check size={12} /> Valid
                              </span>
                            ) : (
                              <span style={{ color: '#dc2626', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                <X size={12} /> Error
                              </span>
                            )}
                          </td>
                          <td style={{ padding: '8px 12px', fontWeight: 600 }}>{res.data.name || '—'}</td>
                          <td style={{ padding: '8px 12px', textTransform: 'capitalize' }}>{res.data.category || '—'}</td>
                          <td style={{ padding: '8px 12px' }}>₹{res.data.price?.toLocaleString('en-IN') || 0}</td>
                          <td style={{ padding: '8px 12px' }}>{res.data.quantity ?? 0}</td>
                          <td style={{ padding: '8px 12px' }}>
                            {res.errors.length > 0 && (
                              <span style={{ color: '#dc2626' }}>{res.errors.join(' ')}</span>
                            )}
                            {res.warnings.length > 0 && (
                              <span style={{ color: '#d97706' }}>{res.warnings.join(' ')}</span>
                            )}
                            {res.errors.length === 0 && res.warnings.length === 0 && (
                              <span style={{ color: 'var(--color-charcoal-muted)' }}>Ready for import</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: DEMONSTRATION ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Filter Bar */}
            <div
              style={{
                backgroundColor: 'var(--color-ivory-pure)',
                border: '1px solid var(--color-border)',
                borderRadius: '14px',
                padding: '16px 20px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '18px', color: 'var(--color-burgundy-dark)', margin: 0 }}>
                  Customer Demonstration Inquiries ({demoOrders.length})
                </h4>
                <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                  Stored locally; permit demo status lifecycle testing
                </span>
              </div>

              {/* Status Filter */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-charcoal-subtle)', textTransform: 'uppercase' }}>
                  Filter Status:
                </span>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-ivory)',
                    fontSize: '12px',
                  }}
                >
                  <option value="all">All Inquiries</option>
                  <option value="Pending Payment">Pending Payment (15-Min Reservation)</option>
                  <option value="Pending Confirmation">Pending Confirmation</option>
                  <option value="Atelier Processing">Atelier Processing</option>
                  <option value="Dispatched (Armoured Transit)">Dispatched</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Reservation Expired">Reservation Expired</option>
                  <option value="Cancelled by Atelier">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Orders Table */}
            <div style={{ backgroundColor: 'var(--color-ivory-pure)', border: '1px solid var(--color-border)', borderRadius: '14px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '12px' }}>
                <thead>
                  <tr style={{ backgroundColor: 'var(--color-beige)', borderBottom: '1px solid var(--color-border)', color: 'var(--color-charcoal-muted)' }}>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase' }}>Order Ref</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase' }}>Date</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase' }}>Client</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase' }}>Creations</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase' }}>Total Amount</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase' }}>Status</th>
                    <th style={{ padding: '12px 16px', fontWeight: 700, textTransform: 'uppercase', textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: 'var(--color-charcoal-muted)' }}>
                        No demonstration orders match this filter.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((ord: DemoOrder) => (
                      <tr
                        key={ord.id}
                        style={{ borderBottom: '1px solid var(--color-border)', transition: 'background-color 0.15s ease' }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-ivory)')}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                      >
                        <td style={{ padding: '12px 16px', fontFamily: 'var(--font-serif)', fontSize: '15px', fontWeight: 700, color: 'var(--color-burgundy-dark)' }}>
                          {ord.orderNumber}
                        </td>
                        <td style={{ padding: '12px 16px', color: 'var(--color-charcoal-muted)' }}>
                          {new Date(ord.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <div style={{ fontWeight: 600 }}>{ord.shippingAddress.fullName}</div>
                          <div style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>{ord.shippingAddress.city} • {ord.shippingAddress.phone}</div>
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          {ord.items.length} item(s)
                        </td>
                        <td style={{ padding: '12px 16px', fontWeight: 700, color: 'var(--color-burgundy)' }}>
                          ₹{ord.grandTotal.toLocaleString('en-IN')}
                        </td>
                        <td style={{ padding: '12px 16px' }}>
                          <span
                            style={{
                              fontSize: '10px',
                              fontWeight: 700,
                              padding: '3px 8px',
                              borderRadius: '9999px',
                              backgroundColor: 'var(--color-beige)',
                              color: 'var(--color-burgundy-dark)',
                              border: '1px solid var(--color-border)',
                            }}
                          >
                            {ord.status}
                          </span>
                        </td>
                        <td style={{ padding: '12px 16px', textAlign: 'right' }}>
                          <button
                            onClick={() => setSelectedOrder(ord)}
                            className="btn-secondary"
                            style={{ padding: '5px 12px', fontSize: '11px' }}
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* ADD / EDIT PRODUCT MODAL */}
      {isProductFormOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            overflowY: 'auto',
          }}
        >
          <div
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(31, 29, 29, 0.65)', backdropFilter: 'blur(8px)' }}
            onClick={() => setIsProductFormOpen(false)}
          />

          <div
            className="animate-scale-up"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '720px',
              backgroundColor: 'var(--color-ivory-pure)',
              border: '1px solid var(--color-border)',
              borderRadius: '16px',
              boxShadow: 'var(--shadow-modal)',
              zIndex: 1101,
              maxHeight: '92vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Modal Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-ivory)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gold-dark)' }}>
                  Catalogue Management (8 Agreed Fields)
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--color-burgundy-dark)', margin: '2px 0 0' }}>
                  {editingProductId ? 'Edit Atelier Creation' : 'Add New High Jewellery Piece'}
                </h3>
              </div>
              <button onClick={() => setIsProductFormOpen(false)} style={{ padding: '4px', color: 'var(--color-charcoal-muted)' }}>
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveProduct} id="product-edit-form" style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* 1. Name */}
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '4px' }}>
                  1. Product Name *
                </label>
                <input
                  type="text"
                  value={productFormData.name}
                  onChange={(e) => setProductFormData({ ...productFormData, name: e.target.value })}
                  placeholder="e.g. Handmade Stone Bead Strand Necklace"
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '13px' }}
                />
                {formErrors.name && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{formErrors.name}</p>}
              </div>

              {/* 2. Image URL & Preview */}
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '4px' }}>
                  2. Primary Image URL *
                </label>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <input
                    type="url"
                    value={productFormData.primaryImage}
                    onChange={(e) => setProductFormData({ ...productFormData, primaryImage: e.target.value })}
                    placeholder="https://..."
                    style={{ flex: 1, padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '13px' }}
                  />
                  <div style={{ width: '42px', height: '42px', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-beige)', flexShrink: 0 }}>
                    <img src={productFormData.primaryImage} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => (e.currentTarget.style.display = 'none')} />
                  </div>
                </div>
                {formErrors.primaryImage && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{formErrors.primaryImage}</p>}
              </div>

              {/* 3. Description */}
              <div>
                <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '4px' }}>
                  3. Description *
                </label>
                <textarea
                  rows={3}
                  value={productFormData.description}
                  onChange={(e) => setProductFormData({ ...productFormData, description: e.target.value })}
                  placeholder="Hand-threaded stone beads, craft cord, and handcrafted details..."
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '13px' }}
                />
                {formErrors.description && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{formErrors.description}</p>}
              </div>

              {/* 4. Category & 5. Subcategory */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '4px' }}>
                    4. Category *
                  </label>
                  <select
                    value={productFormData.category}
                    onChange={(e) => setProductFormData({ ...productFormData, category: e.target.value as any })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '13px', backgroundColor: 'var(--color-ivory)' }}
                  >
                    <option value="rings">Rings</option>
                    <option value="necklaces">Necklaces</option>
                    <option value="earrings">Earrings</option>
                    <option value="bracelets">Bracelets</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '4px' }}>
                    5. Subcategory *
                  </label>
                  <input
                    type="text"
                    value={productFormData.subcategory}
                    onChange={(e) => setProductFormData({ ...productFormData, subcategory: e.target.value })}
                    placeholder="e.g. Stone Strand Necklaces, Beaded Bracelets"
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '13px' }}
                  />
                  {formErrors.subcategory && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{formErrors.subcategory}</p>}
                </div>
              </div>

              {/* 6. Quantity, 7. Price, 8. Size */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '4px' }}>
                    6. Stock Quantity *
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={productFormData.quantity}
                    onChange={(e) => setProductFormData({ ...productFormData, quantity: parseInt(e.target.value || '0', 10) })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '13px' }}
                  />
                  {formErrors.quantity && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{formErrors.quantity}</p>}
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '4px' }}>
                    7. Price (INR ₹) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={productFormData.price}
                    onChange={(e) => setProductFormData({ ...productFormData, price: parseFloat(e.target.value || '0') })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '13px' }}
                  />
                  {formErrors.price && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{formErrors.price}</p>}
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal)', display: 'block', marginBottom: '4px' }}>
                    8. Default Size *
                  </label>
                  <input
                    type="text"
                    value={productFormData.size}
                    onChange={(e) => setProductFormData({ ...productFormData, size: e.target.value })}
                    placeholder="Size 6 (US) / 16 Inch"
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '13px' }}
                  />
                  {formErrors.size && <p style={{ fontSize: '11px', color: '#dc2626', margin: '4px 0 0' }}>{formErrors.size}</p>}
                </div>
              </div>

              {/* Supplementary Specifications */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '14px', paddingTop: '10px', borderTop: '1px solid var(--color-border)' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}>
                    Craft Material & Base
                  </label>
                  <input
                    type="text"
                    value={productFormData.material || ''}
                    onChange={(e) => setProductFormData({ ...productFormData, material: e.target.value })}
                    placeholder="Hand-strung craft cord with bead accents"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '12px' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '4px' }}>
                    Stone Bead & Craft Details
                  </label>
                  <input
                    type="text"
                    value={productFormData.gemstone || ''}
                    onChange={(e) => setProductFormData({ ...productFormData, gemstone: e.target.value })}
                    placeholder="Selected stone beads [Material details awaiting client confirmation]"
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '12px' }}
                  />
                </div>
              </div>
            </form>

            {/* Modal Actions */}
            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-ivory)', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" onClick={() => setIsProductFormOpen(false)} className="btn-secondary" style={{ padding: '8px 18px', fontSize: '11px' }}>
                Cancel
              </button>
              <button type="submit" form="product-edit-form" className="btn-primary" style={{ padding: '8px 22px', fontSize: '11px' }}>
                {editingProductId ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ORDER DETAIL & STATUS CHANGE DRAWER */}
      {selectedOrder && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            overflowY: 'auto',
          }}
        >
          <div
            style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(31, 29, 29, 0.65)', backdropFilter: 'blur(8px)' }}
            onClick={() => setSelectedOrder(null)}
          />

          <div
            className="animate-scale-up"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '680px',
              backgroundColor: 'var(--color-ivory-pure)',
              border: '1px solid var(--color-border)',
              borderRadius: '16px',
              boxShadow: 'var(--shadow-modal)',
              zIndex: 1101,
              maxHeight: '92vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            {/* Drawer Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-ivory)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-gold-dark)' }}>
                  Demonstration Order Details
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', color: 'var(--color-burgundy-dark)', margin: '2px 0 0' }}>
                  {selectedOrder.orderNumber}
                </h3>
              </div>
              <button onClick={() => setSelectedOrder(null)} style={{ padding: '4px', color: 'var(--color-charcoal-muted)' }}>
                <X size={18} />
              </button>
            </div>

            {/* Drawer Body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Status and Action Dropdown */}
              <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: 'var(--color-beige)', border: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-charcoal-subtle)', display: 'block', marginBottom: '8px' }}>
                  Manage Concierge Order Status:
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {(['Pending Payment', 'Pending Confirmation', 'Atelier Processing', 'Dispatched (Armoured Transit)', 'Delivered', 'Cancelled by Atelier', 'Reservation Expired'] as DemoOrderStatus[]).map((st) => (
                    <button
                      key={st}
                      onClick={() => {
                        updateDemoOrderStatus(selectedOrder.id, st);
                        setSelectedOrder({ ...selectedOrder, status: st });
                      }}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '9999px',
                        fontSize: '11px',
                        fontWeight: 600,
                        border: '1px solid',
                        borderColor: selectedOrder.status === st ? 'var(--color-burgundy)' : 'var(--color-border)',
                        backgroundColor: selectedOrder.status === st ? 'var(--color-burgundy)' : 'var(--color-ivory)',
                        color: selectedOrder.status === st ? 'var(--color-ivory)' : 'var(--color-charcoal)',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Client & Address Info */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px', fontSize: '12px' }}>
                <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: 'var(--color-ivory)', border: '1px solid var(--color-border)' }}>
                  <strong style={{ color: 'var(--color-burgundy-dark)', display: 'block', marginBottom: '4px' }}>Client Coordinates</strong>
                  <div>{selectedOrder.shippingAddress.fullName}</div>
                  <div>Email: {selectedOrder.shippingAddress.email}</div>
                  <div>Phone: {selectedOrder.shippingAddress.phone}</div>
                </div>

                <div style={{ padding: '14px', borderRadius: '10px', backgroundColor: 'var(--color-ivory)', border: '1px solid var(--color-border)' }}>
                  <strong style={{ color: 'var(--color-burgundy-dark)', display: 'block', marginBottom: '4px' }}>Transit Coordinates</strong>
                  <div>{selectedOrder.shippingAddress.addressLine1}</div>
                  <div>{selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.pincode}</div>
                  {selectedOrder.shippingAddress.deliveryNotes && (
                    <div style={{ fontStyle: 'italic', marginTop: '4px', color: 'var(--color-charcoal-muted)' }}>
                      Note: {selectedOrder.shippingAddress.deliveryNotes}
                    </div>
                  )}
                </div>
              </div>

              {/* Items Breakdown */}
              <div>
                <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', color: 'var(--color-burgundy-dark)', marginBottom: '8px' }}>
                  Commissioned Pieces
                </h4>
                <div style={{ border: '1px solid var(--color-border)', borderRadius: '10px', overflow: 'hidden' }}>
                  {selectedOrder.items.map((it, idx) => (
                    <div key={idx} style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: idx < selectedOrder.items.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={it.productImage} alt={it.productName} style={{ width: '36px', height: '36px', borderRadius: '4px', objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontWeight: 600 }}>{it.productName}</div>
                          <span style={{ fontSize: '11px', color: 'var(--color-charcoal-subtle)' }}>
                            Size: {it.selectedSize} • Qty: {it.quantity}
                          </span>
                        </div>
                      </div>
                      <span style={{ fontWeight: 700, color: 'var(--color-burgundy)' }}>
                        ₹{(it.price * it.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                  <div style={{ padding: '12px 14px', backgroundColor: 'var(--color-beige)', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                    <span>Grand Total (incl. ₹{selectedOrder.deliveryCharge} delivery):</span>
                    <span style={{ color: 'var(--color-burgundy)' }}>₹{selectedOrder.grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Status History */}
              {selectedOrder.statusHistory && (
                <div>
                  <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', color: 'var(--color-burgundy-dark)', marginBottom: '8px' }}>
                    Status History Trail
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {selectedOrder.statusHistory.map((h, i) => (
                      <div key={i} style={{ fontSize: '11px', color: 'var(--color-charcoal-muted)', display: 'flex', gap: '8px' }}>
                        <Clock size={12} style={{ color: 'var(--color-gold-dark)', flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <strong>{h.status}</strong> • {new Date(h.timestamp).toLocaleString('en-IN')}: {h.note}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-ivory)', display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => setSelectedOrder(null)} className="btn-primary" style={{ padding: '8px 20px', fontSize: '11px' }}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

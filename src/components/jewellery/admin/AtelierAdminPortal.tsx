import React, { useState, useMemo } from 'react';
import { useAarhaJewels } from '../../../context/AarhaJewelsContext';
import { AdminLoginView } from './AdminLoginView';
import { AdminCatalogueTab } from './AdminCatalogueTab';
import { AdminImportTab } from './AdminImportTab';
import { AdminOrdersTab } from './AdminOrdersTab';
import { AdminCustomersTab } from './AdminCustomersTab';
import { AdminSettingsTab } from './AdminSettingsTab';
import {
  LayoutDashboard,
  Package,
  FileSpreadsheet,
  ClipboardList,
  ShieldCheck,
  Users,
  Settings,
  ArrowLeft,
  LogOut,
  AlertTriangle,
} from 'lucide-react';

type AdminTabId =
  | 'overview'
  | 'catalogue'
  | 'import'
  | 'orders'
  | 'payments'
  | 'customers'
  | 'settings';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const AtelierAdminPortal: React.FC = () => {
  const {
    currentCustomer,
    logout,
    navigateTo,
    products,
    allOrders,
    allAccounts,
    enquiries,
    siteConfig,
  } = useAarhaJewels();

  const [activeTab, setActiveTab] = useState<AdminTabId>('overview');

  const stats = useMemo(() => {
    const activeProds = products.filter((p) => p.isActive !== false);
    const archivedProds = products.filter((p) => p.isActive === false);
    const lowStockProds = activeProds.filter((p) => p.quantity <= 3);
    const pendingPayments = allOrders.filter(
      (o) =>
        o.paymentStatus === 'Verification Pending' ||
        (o.status === 'Pending Payment' && o.paymentStatus !== 'Verified')
    );
    const verificationQueueCount = allOrders.filter(
      (o) => o.paymentStatus === 'Verification Pending'
    ).length;
    const verifiedRevenue = allOrders
      .filter((o) => o.paymentStatus === 'Verified' && o.status !== 'Refunded' && o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.grandTotal, 0);
    const customerCount = allAccounts.filter((a) => a.role === 'customer').length;
    const newEnquiries = enquiries.filter((e) => e.status === 'New').length;

    return {
      activeCount: activeProds.length,
      archivedCount: archivedProds.length,
      lowStockProds,
      pendingPaymentsCount: pendingPayments.length,
      verificationQueueCount,
      verifiedRevenue,
      customerCount,
      newEnquiries,
    };
  }, [products, allOrders, allAccounts, enquiries]);

  // Mandatory Administrator Authentication & Role Check
  if (!currentCustomer || currentCustomer.role !== 'admin') {
    return <AdminLoginView />;
  }

  const tabs: { id: AdminTabId; label: string; icon: React.ComponentType<{ size?: number }>; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'payments', label: 'Payment Verification', icon: ShieldCheck, badge: stats.verificationQueueCount || undefined },
    { id: 'orders', label: 'Orders & Fulfillment', icon: ClipboardList, badge: stats.pendingPaymentsCount || undefined },
    { id: 'catalogue', label: 'Catalogue & Inventory', icon: Package },
    { id: 'import', label: 'CSV Import', icon: FileSpreadsheet },
    { id: 'customers', label: 'Customers', icon: Users, badge: stats.customerCount || undefined },
    { id: 'settings', label: 'Enquiries & Settings', icon: Settings, badge: stats.newEnquiries || undefined },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-ivory)', color: 'var(--color-charcoal)' }}>
      {/* Top Sticky Admin Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: 'var(--color-teal-dark)',
          color: 'var(--color-white)',
          borderBottom: '1px solid rgba(214, 179, 106, 0.3)',
        }}
      >
        <div
          className="content-container"
          style={{
            padding: '0.85rem 1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => navigateTo({ view: 'home' })}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.4rem 0.75rem',
                borderRadius: '9999px',
                border: '1px solid rgba(255,255,255,0.22)',
                backgroundColor: 'rgba(255,255,255,0.08)',
                color: 'var(--color-white)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={14} />
              <span>Storefront</span>
            </button>
            <div>
              <h1 className="font-serif" style={{ fontSize: '1.35rem', color: 'var(--color-white)', lineHeight: 1.15 }}>
                Aarha Jewels Admin Portal
              </h1>
              <p style={{ fontSize: '0.72rem', color: 'var(--color-gold-light)' }}>
                Signed in as {currentCustomer.fullName} ({currentCustomer.email})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              logout();
              navigateTo({ view: 'home' });
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.45rem 0.85rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(214, 179, 106, 0.45)',
              backgroundColor: 'transparent',
              color: 'var(--color-white)',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Scrollable Navigation Tabs */}
        <nav
          aria-label="Administrator dashboard navigation"
          style={{
            backgroundColor: 'var(--color-white)',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <div
            className="content-container"
            style={{
              display: 'flex',
              gap: '0.4rem',
              overflowX: 'auto',
              padding: '0.6rem 1.25rem',
            }}
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.55rem 0.9rem',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    minHeight: '40px',
                    border: isSelected ? '1px solid var(--color-teal)' : '1px solid transparent',
                    backgroundColor: isSelected ? 'var(--color-teal)' : 'transparent',
                    color: isSelected ? 'var(--color-white)' : 'var(--color-charcoal)',
                  }}
                >
                  <Icon size={15} />
                  <span>{tab.label}</span>
                  {typeof tab.badge === 'number' && tab.badge > 0 && (
                    <span
                      className="tabular-nums"
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        padding: '0.1rem 0.45rem',
                        borderRadius: '9999px',
                        backgroundColor: isSelected ? 'rgba(255,255,255,0.22)' : 'var(--color-gold-light)',
                        color: isSelected ? 'var(--color-white)' : 'var(--color-charcoal)',
                      }}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="content-container" style={{ padding: '1.75rem 1.25rem 3.5rem' }}>
        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Client Pending Status Banner */}
            {!siteConfig.paymentConfigured && (
              <div
                style={{
                  padding: '1rem 1.25rem',
                  backgroundColor: 'rgba(214, 179, 106, 0.16)',
                  border: '1px solid var(--color-border-gold)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.875rem' }}>
                  <AlertTriangle size={18} style={{ color: 'var(--color-gold-dark)', flexShrink: 0 }} />
                  <span>
                    <strong>Client Setup Pending:</strong> Official Payment QR Code & Payment Link
                    are not configured yet. Upload them in Enquiries & Settings when approved.
                  </span>
                </div>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setActiveTab('settings')}
                  style={{ padding: '0.45rem 0.85rem', fontSize: '0.75rem', minHeight: '36px' }}
                >
                  Open Payment Settings
                </button>
              </div>
            )}

            {/* KPI Grid */}
            <div className="grid-3-col" style={{ gap: '1rem' }}>
              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)' }}>
                  Verified Order Revenue
                </p>
                <p className="font-serif tabular-nums" style={{ fontSize: '1.85rem', color: 'var(--color-teal-dark)', marginTop: '0.35rem' }}>
                  {formatINR(stats.verifiedRevenue)}
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)' }}>
                  Payments Awaiting Review
                </p>
                <p className="font-serif tabular-nums" style={{ fontSize: '1.85rem', color: stats.verificationQueueCount > 0 ? '#7A5C22' : 'var(--color-charcoal)', marginTop: '0.35rem' }}>
                  {stats.verificationQueueCount} submitted / {stats.pendingPaymentsCount} total pending
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <p style={{ fontSize: '0.72rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)' }}>
                  Catalogue Inventory
                </p>
                <p className="font-serif tabular-nums" style={{ fontSize: '1.85rem', color: 'var(--color-charcoal)', marginTop: '0.35rem' }}>
                  {stats.activeCount} active · {stats.archivedCount} archived
                </p>
              </div>
            </div>

            {/* Low Stock & Quick Actions */}
            <div className="grid-2-col" style={{ gap: '1.25rem' }}>
              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.35rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <h2 className="font-serif" style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
                  Low Stock Creations (&le; 3 units)
                </h2>
                {stats.lowStockProds.length === 0 ? (
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
                    All active handmade creations currently have healthy stock levels.
                  </p>
                ) : (
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {stats.lowStockProds.map((p) => (
                      <li key={p.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', paddingBottom: '0.45rem', borderBottom: '1px solid var(--color-border)' }}>
                        <span>{p.name}</span>
                        <strong className="tabular-nums" style={{ color: p.quantity === 0 ? '#9E2A2B' : '#7A5C22' }}>
                          {p.quantity} left
                        </strong>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div style={{ backgroundColor: 'var(--color-white)', padding: '1.35rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <h2 className="font-serif" style={{ fontSize: '1.35rem' }}>
                  Quick Administration Actions
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                  <button type="button" className="btn-primary" onClick={() => setActiveTab('payments')}>
                    Review Payment Proofs ({stats.verificationQueueCount})
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => setActiveTab('catalogue')}>
                    Manage Products & Stock
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => setActiveTab('import')}>
                    Import Client CSV
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => setActiveTab('settings')}>
                    Update QR & Policies
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payments' && <AdminOrdersTab mode="payments" />}
        {activeTab === 'orders' && <AdminOrdersTab mode="orders" />}
        {activeTab === 'catalogue' && <AdminCatalogueTab />}
        {activeTab === 'import' && <AdminImportTab />}
        {activeTab === 'customers' && <AdminCustomersTab />}
        {activeTab === 'settings' && <AdminSettingsTab />}
      </main>
    </div>
  );
};

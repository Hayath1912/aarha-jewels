import React, { useState, useMemo } from 'react';
import { useAarhaJewels } from '../../../context/AarhaJewelsContext';
import { Search, Users, ChevronDown, ChevronUp, MapPin } from 'lucide-react';

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const AdminCustomersTab: React.FC = () => {
  const { allAccounts, allOrders } = useAarhaJewels();
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const customers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allAccounts
      .filter((acc) => acc.role === 'customer')
      .filter((acc) => {
        if (!q) return true;
        return (
          acc.fullName.toLowerCase().includes(q) ||
          acc.email.toLowerCase().includes(q) ||
          (acc.phone || '').toLowerCase().includes(q)
        );
      });
  }, [allAccounts, search]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem 1.25rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.85rem',
        }}
      >
        <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '340px' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-muted)' }} />
          <input
            type="search"
            aria-label="Search registered customers"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer name, email, or phone..."
            style={{
              width: '100%',
              padding: '0.6rem 0.8rem 0.6rem 2.2rem',
              backgroundColor: 'var(--color-ivory)',
              border: '1px solid var(--color-border-strong)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.84rem',
              minHeight: '40px',
            }}
          />
        </div>
        <span style={{ fontSize: '0.8125rem', color: 'var(--color-muted)' }}>
          {customers.length} customer account{customers.length !== 1 ? 's' : ''}
        </span>
      </div>

      {customers.length === 0 ? (
        <div style={{ backgroundColor: 'var(--color-white)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '2.5rem 1.5rem', textAlign: 'center', color: 'var(--color-muted)' }}>
          <Users size={28} style={{ margin: '0 auto 0.65rem', opacity: 0.6 }} />
          No customer accounts found. Registered customers appear here.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {customers.map((customer) => {
            const custOrders = allOrders.filter(
              (o) =>
                o.customerId === customer.id ||
                o.customerEmail.toLowerCase() === customer.email.toLowerCase()
            );
            const verifiedSpend = custOrders
              .filter((o) => o.paymentStatus === 'Verified')
              .reduce((sum, o) => sum + o.grandTotal, 0);
            const isExpanded = expandedId === customer.id;

            return (
              <div
                key={customer.id}
                style={{
                  backgroundColor: 'var(--color-white)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    padding: '1rem 1.25rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-charcoal)' }}>
                      {customer.fullName}
                    </p>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--color-muted)' }}>
                      {customer.email}
                      {customer.phone ? ` · ${customer.phone}` : ''} · Joined{' '}
                      {new Date(customer.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ textAlign: 'right', fontSize: '0.8125rem' }}>
                      <div className="tabular-nums" style={{ fontWeight: 600 }}>
                        {custOrders.length} order{custOrders.length !== 1 ? 's' : ''}
                      </div>
                      <div className="tabular-nums" style={{ fontSize: '0.75rem', color: 'var(--color-teal-dark)' }}>
                        Verified Spend: {formatINR(verifiedSpend)}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setExpandedId(isExpanded ? null : customer.id)}
                      style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', minHeight: '36px' }}
                    >
                      <span>{isExpanded ? 'Hide' : 'View'}</span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-ivory)' }}>
                    <div className="grid-2-col" style={{ gap: '1rem' }}>
                      <div>
                        <h4 style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-teal-dark)', marginBottom: '0.45rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <MapPin size={13} /> Saved Addresses ({(customer.addresses || []).length})
                        </h4>
                        {(customer.addresses || []).length === 0 ? (
                          <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>No saved addresses.</p>
                        ) : (
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            {(customer.addresses || []).map((addr) => (
                              <li key={addr.id} style={{ fontSize: '0.8rem', color: 'var(--color-charcoal-light)' }}>
                                <strong>{addr.label}:</strong> {addr.addressLine1}, {addr.city}, {addr.state} {addr.pincode}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div>
                        <h4 style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-teal-dark)', marginBottom: '0.45rem' }}>
                          Recent Orders
                        </h4>
                        {custOrders.length === 0 ? (
                          <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)' }}>No orders placed yet.</p>
                        ) : (
                          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                            {custOrders.map((o) => (
                              <li key={o.id} style={{ fontSize: '0.8rem' }}>
                                <strong className="tabular-nums">{o.orderNumber}</strong> · {formatINR(o.grandTotal)} ·{' '}
                                <span>{o.status}</span> ({o.paymentStatus})
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

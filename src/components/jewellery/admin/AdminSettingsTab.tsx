import React, { useState, useEffect } from 'react';
import { useAarhaJewels } from '../../../context/AarhaJewelsContext';
import { EnquiryStatus, PolicyKey, SiteRuntimeConfig } from '../../../types/jewellery';
import { Upload, Save, RotateCcw, MessageSquare, QrCode, FileText } from 'lucide-react';

const POLICY_KEYS: { key: PolicyKey; label: string }[] = [
  { key: 'shipping', label: 'Shipping & Delivery Policy' },
  { key: 'cancellation', label: 'Cancellation Policy' },
  { key: 'returns', label: 'Return & Refund Policy' },
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms & Conditions' },
  { key: 'grievance', label: 'Contact & Grievance Information' },
];

export const AdminSettingsTab: React.FC = () => {
  const {
    enquiries,
    updateEnquiryStatus,
    siteConfig,
    updateSiteConfig,
    policies,
    updatePolicy,
    resetAllDemonstrationData,
  } = useAarhaJewels();

  const [configDraft, setConfigDraft] = useState<SiteRuntimeConfig>(siteConfig);
  const [selectedPolicyKey, setSelectedPolicyKey] = useState<PolicyKey>('shipping');
  const [policyTitle, setPolicyTitle] = useState('');
  const [policyNotice, setPolicyNotice] = useState('');
  const [policyFirstBody, setPolicyFirstBody] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setConfigDraft(siteConfig);
  }, [siteConfig]);

  useEffect(() => {
    const p = policies[selectedPolicyKey];
    if (p) {
      setPolicyTitle(p.title);
      setPolicyNotice(p.clientReviewNotice || '');
      setPolicyFirstBody(p.sections[0]?.body || '');
    }
  }, [selectedPolicyKey, policies]);

  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 1.5 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setConfigDraft((prev) => ({
          ...prev,
          paymentQrImageUrl: reader.result as string,
          paymentConfigured: true,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleConfigSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteConfig(configDraft);
  };

  const handlePolicySave = (e: React.FormEvent) => {
    e.preventDefault();
    const current = policies[selectedPolicyKey];
    if (!current) return;

    const updatedSections = current.sections.map((sec, idx) =>
      idx === 0 ? { ...sec, body: policyFirstBody.trim() } : sec
    );

    updatePolicy(selectedPolicyKey, {
      ...current,
      title: policyTitle.trim() || current.title,
      clientReviewNotice: policyNotice.trim() || undefined,
      lastUpdated: new Date().toLocaleDateString('en-IN', {
        month: 'short',
        year: 'numeric',
      }),
      sections: updatedSections,
    });
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.62rem 0.8rem',
    backgroundColor: 'var(--color-ivory)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-charcoal)',
    fontSize: '0.84rem',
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* 1. CUSTOMER ENQUIRIES INBOX */}
      <section
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1.35rem',
        }}
      >
        <h3 className="font-serif" style={{ fontSize: '1.35rem', color: 'var(--color-charcoal)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
          <MessageSquare size={18} style={{ color: 'var(--color-teal)' }} /> Customer Enquiries ({enquiries.length})
        </h3>

        {enquiries.length === 0 ? (
          <p style={{ fontSize: '0.875rem', color: 'var(--color-muted)' }}>
            No customer enquiries recorded yet. Messages submitted from the homepage Contact form appear here.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {enquiries.map((enq) => (
              <div key={enq.id} style={{ padding: '0.95rem 1rem', backgroundColor: 'var(--color-ivory)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <strong style={{ fontSize: '0.9rem' }}>{enq.name}</strong> ({enq.email}
                    {enq.phone ? `, ${enq.phone}` : ''}) · <em>{enq.topic}</em>
                  </div>
                  <select
                    aria-label={`Update enquiry status for ${enq.name}`}
                    value={enq.status}
                    onChange={(e) => updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)}
                    style={{ ...inputStyle, width: 'auto', minHeight: '36px' }}
                  >
                    <option value="New">New</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--color-charcoal-light)', marginTop: '0.45rem', lineHeight: 1.5 }}>
                  {enq.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2. PAYMENT QR / PAYMENT LINK & BUSINESS CONFIGURATION */}
      <form
        onSubmit={handleConfigSubmit}
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <h3 className="font-serif" style={{ fontSize: '1.35rem', color: 'var(--color-charcoal)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <QrCode size={18} style={{ color: 'var(--color-teal)' }} /> Official Payment QR, Link & Contact Settings
        </h3>

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={configDraft.paymentConfigured}
            onChange={(e) => setConfigDraft((p) => ({ ...p, paymentConfigured: e.target.checked }))}
          />
          <span>Activate Official Payment QR & Link in Customer Checkout</span>
        </label>

        <div className="grid-2-col" style={{ gap: '1rem' }}>
          <div>
            <label htmlFor="cfg-qr-url" style={labelStyle}>Payment QR Image URL / Upload</label>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <input id="cfg-qr-url" type="text" value={configDraft.paymentQrImageUrl} onChange={(e) => setConfigDraft((p) => ({ ...p, paymentQrImageUrl: e.target.value }))} placeholder="Pending official QR upload" style={inputStyle} />
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.55rem 0.8rem', border: '1px solid var(--color-border-strong)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, backgroundColor: 'var(--color-ivory)', whiteSpace: 'nowrap' }}>
                <Upload size={14} /> QR
                <input type="file" accept="image/*" onChange={handleQrUpload} style={{ display: 'none' }} />
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="cfg-pay-link" style={labelStyle}>Official Payment Link URL</label>
            <input id="cfg-pay-link" type="text" value={configDraft.paymentLinkUrl} onChange={(e) => setConfigDraft((p) => ({ ...p, paymentLinkUrl: e.target.value }))} placeholder="Pending official payment link" style={inputStyle} />
          </div>
        </div>

        <div className="grid-2-col" style={{ gap: '1rem' }}>
          <div>
            <label htmlFor="cfg-pay-label" style={labelStyle}>Beneficiary / Account Label</label>
            <input id="cfg-pay-label" type="text" value={configDraft.paymentAccountLabel} onChange={(e) => setConfigDraft((p) => ({ ...p, paymentAccountLabel: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="cfg-ship-fee" style={labelStyle}>Provisional Delivery Charge (INR)</label>
            <input id="cfg-ship-fee" type="number" min={0} value={configDraft.deliveryChargeInr} onChange={(e) => setConfigDraft((p) => ({ ...p, deliveryChargeInr: Math.max(0, Number(e.target.value) || 0) }))} style={inputStyle} />
          </div>
        </div>

        <div className="grid-2-col" style={{ gap: '1rem' }}>
          <div>
            <label htmlFor="cfg-biz-name" style={labelStyle}>Legal / Operating Entity Name</label>
            <input id="cfg-biz-name" type="text" value={configDraft.businessName} onChange={(e) => setConfigDraft((p) => ({ ...p, businessName: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="cfg-biz-addr" style={labelStyle}>Official Business Address</label>
            <input id="cfg-biz-addr" type="text" value={configDraft.businessAddress} onChange={(e) => setConfigDraft((p) => ({ ...p, businessAddress: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="cfg-email" style={labelStyle}>Customer Support Email</label>
            <input id="cfg-email" type="text" value={configDraft.supportEmail} onChange={(e) => setConfigDraft((p) => ({ ...p, supportEmail: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="cfg-wa" style={labelStyle}>WhatsApp Digits (Country Code + Number, Digits Only)</label>
            <input id="cfg-wa" type="text" value={configDraft.whatsappDigits} onChange={(e) => setConfigDraft((p) => ({ ...p, whatsappDigits: e.target.value.replace(/\D/g, '') }))} placeholder="Leave blank until official WhatsApp Business number is confirmed" style={inputStyle} />
          </div>
        </div>

        <div>
          <label htmlFor="cfg-griev" style={labelStyle}>Grievance Contact Details</label>
          <input id="cfg-griev" type="text" value={configDraft.grievanceContact} onChange={(e) => setConfigDraft((p) => ({ ...p, grievanceContact: e.target.value }))} style={inputStyle} />
        </div>

        <div>
          <button type="submit" className="btn-primary">
            <Save size={15} />
            <span>Save Site Configuration</span>
          </button>
        </div>
      </form>

      {/* 3. POLICY CONTENT EDITOR */}
      <form
        onSubmit={handlePolicySave}
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <h3 className="font-serif" style={{ fontSize: '1.35rem', color: 'var(--color-charcoal)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileText size={18} style={{ color: 'var(--color-teal)' }} /> Storefront Policy Editor
        </h3>

        <div className="grid-2-col" style={{ gap: '1rem' }}>
          <div>
            <label htmlFor="pol-select" style={labelStyle}>Select Policy Page</label>
            <select id="pol-select" value={selectedPolicyKey} onChange={(e) => setSelectedPolicyKey(e.target.value as PolicyKey)} style={inputStyle}>
              {POLICY_KEYS.map((pk) => <option key={pk.key} value={pk.key}>{pk.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="pol-title" style={labelStyle}>Policy Title</label>
            <input id="pol-title" type="text" value={policyTitle} onChange={(e) => setPolicyTitle(e.target.value)} style={inputStyle} />
          </div>
        </div>

        <div>
          <label htmlFor="pol-notice" style={labelStyle}>Client Review Banner (Leave blank once legally approved)</label>
          <input id="pol-notice" type="text" value={policyNotice} onChange={(e) => setPolicyNotice(e.target.value)} style={inputStyle} />
        </div>

        <div>
          <label htmlFor="pol-body" style={labelStyle}>Primary Section Copy</label>
          <textarea id="pol-body" rows={4} value={policyFirstBody} onChange={(e) => setPolicyFirstBody(e.target.value)} style={{ ...inputStyle, minHeight: '96px', resize: 'vertical' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
          <button type="submit" className="btn-primary">
            <Save size={15} />
            <span>Update Policy Content</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setConfirmReset(true)}
              style={{ color: '#9E2A2B', borderColor: 'rgba(158, 42, 43, 0.35)' }}
            >
              <RotateCcw size={15} />
              <span>Reset Local Demo State</span>
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#9E2A2B', fontWeight: 600 }}>Confirm reset?</span>
              <button
                type="button"
                onClick={() => {
                  resetAllDemonstrationData();
                  setConfirmReset(false);
                }}
                style={{ padding: '0.45rem 0.75rem', borderRadius: '4px', border: 'none', backgroundColor: '#9E2A2B', color: '#FFF', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}
              >
                Confirm Reset
              </button>
              <button type="button" className="btn-secondary" onClick={() => setConfirmReset(false)} style={{ padding: '0.45rem 0.75rem', fontSize: '0.75rem', minHeight: '34px' }}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

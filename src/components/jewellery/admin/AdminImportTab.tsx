import React, { useState } from 'react';
import { useAarhaJewels } from '../../../context/AarhaJewelsContext';
import {
  CatalogueImportRowResult,
  CatalogueImportSummary,
  JewelleryProduct,
  ProductCategory,
} from '../../../types/jewellery';
import { Download, Upload, CheckCircle2, AlertTriangle, FileSpreadsheet } from 'lucide-react';

const VALID_CATEGORIES: ProductCategory[] = [
  'rings',
  'necklaces',
  'earrings',
  'bracelets',
  'craft-accessories',
];

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCsvText(csvText: string): { headers: string[]; rows: Record<string, string>[] } {
  const rawLines = csvText
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (rawLines.length < 2) {
    return { headers: [], rows: [] };
  }

  const headers = parseCsvLine(rawLines[0]).map((h) => h.trim());
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < rawLines.length; i += 1) {
    const vals = parseCsvLine(rawLines[i]);
    const record: Record<string, string> = {};
    headers.forEach((h, idx) => {
      record[h] = vals[idx] ?? '';
    });
    rows.push(record);
  }

  return { headers, rows };
}

export const AdminImportTab: React.FC = () => {
  const { products, bulkImportCatalogue, addToast } = useAarhaJewels();

  const [parsedRows, setParsedRows] = useState<CatalogueImportRowResult[]>([]);
  const [missingColumns, setMissingColumns] = useState<string[]>([]);
  const [summary, setSummary] = useState<CatalogueImportSummary | null>(null);

  const downloadTemplate = () => {
    const csv = [
      'sku,name,primaryImage,description,category,subcategory,quantity,price,size,material,stoneDetail,isActive',
      'AJ-CUSTOM-01,"Hand-Threaded Stone Necklace","/images/craft/necklace.jpg","Client-verified description","necklaces","Stone Strand",10,1450,"18 inches","Stone beads & cord","Smooth earth-tone beads",true',
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aarha_jewels_catalogue_template.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const evaluateRows = (csvText: string) => {
    setSummary(null);
    const { headers, rows } = parseCsvText(csvText);

    const requiredCols = ['name', 'primaryImage', 'description', 'category', 'subcategory', 'quantity', 'price', 'size'];
    const lowerHeaders = headers.map((h) => h.toLowerCase());
    const missing = requiredCols.filter((c) => !lowerHeaders.includes(c.toLowerCase()));
    setMissingColumns(missing);

    if (rows.length === 0) {
      setParsedRows([]);
      addToast('Empty File', 'No data rows were detected in this CSV file.', 'warning');
      return;
    }

    const headerMap = new Map<string, string>();
    headers.forEach((h) => headerMap.set(h.toLowerCase(), h));
    const getVal = (row: Record<string, string>, key: string) => row[headerMap.get(key.toLowerCase()) || key] || '';

    const evaluated: CatalogueImportRowResult[] = rows.map((row, idx) => {
      const skuVal = getVal(row, 'sku');
      const nameVal = getVal(row, 'name');
      const imgVal = getVal(row, 'primaryImage');
      const descVal = getVal(row, 'description');
      const catVal = getVal(row, 'category').toLowerCase() as ProductCategory;
      const subcatVal = getVal(row, 'subcategory');
      const qtyNum = Number(getVal(row, 'quantity'));
      const priceNum = Number(getVal(row, 'price'));
      const sizeVal = getVal(row, 'size');
      const matVal = getVal(row, 'material');
      const stoneVal = getVal(row, 'stoneDetail');
      const activeRaw = getVal(row, 'isActive').toLowerCase();
      const isActiveVal = activeRaw === '' ? true : activeRaw !== 'false' && activeRaw !== '0';

      const errors: string[] = [];
      const warnings: string[] = [];

      if (!nameVal) errors.push('Missing product name');
      if (!imgVal) errors.push('Missing primaryImage');
      if (!descVal) errors.push('Missing description');
      if (!VALID_CATEGORIES.includes(catVal)) {
        errors.push(`Invalid category "${catVal}" (use: ${VALID_CATEGORIES.join(', ')})`);
      }
      if (!subcatVal) errors.push('Missing subcategory');
      if (Number.isNaN(qtyNum) || qtyNum < 0) errors.push('Quantity must be 0 or greater');
      if (Number.isNaN(priceNum) || priceNum < 0) errors.push('Price must be 0 or greater');
      if (!sizeVal) errors.push('Missing size / dimensions');

      const matchedExisting = products.find(
        (p) =>
          (skuVal && p.sku && p.sku.toLowerCase() === skuVal.toLowerCase()) ||
          p.name.toLowerCase() === nameVal.toLowerCase()
      );

      if (matchedExisting) {
        warnings.push(`Matches existing item "${matchedExisting.name}" — will update`);
      }

      const isValid = errors.length === 0;
      const action: CatalogueImportRowResult['action'] = !isValid
        ? 'invalid'
        : matchedExisting
        ? 'update'
        : 'create';

      return {
        rowNumber: idx + 2,
        action,
        existingProductId: matchedExisting?.id,
        data: {
          sku: skuVal || undefined,
          name: nameVal,
          primaryImage: imgVal,
          description: descVal,
          category: catVal,
          subcategory: subcatVal,
          quantity: Math.floor(qtyNum),
          price: Math.round(priceNum),
          size: sizeVal,
          material: matVal || undefined,
          stoneDetail: stoneVal || undefined,
          isActive: isActiveVal,
        },
        isValid,
        isDuplicate: Boolean(matchedExisting),
        errors,
        warnings,
        selected: isValid,
      };
    });

    setParsedRows(evaluated);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        evaluateRows(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const toggleRowSelection = (rowNumber: number) => {
    setParsedRows((prev) =>
      prev.map((r) => (r.rowNumber === rowNumber && r.isValid ? { ...r, selected: !r.selected } : r))
    );
  };

  const handleApproveImport = () => {
    const selectedValid = parsedRows.filter((r) => r.selected && r.isValid);
    if (selectedValid.length === 0) {
      addToast('Nothing Selected', 'Select at least one valid row to import.', 'warning');
      return;
    }

    const creates: Omit<JewelleryProduct, 'id'>[] = [];
    const updates: { id: string; changes: Partial<JewelleryProduct> }[] = [];

    for (const row of selectedValid) {
      if (row.action === 'update' && row.existingProductId) {
        updates.push({
          id: row.existingProductId,
          changes: {
            sku: row.data.sku,
            name: row.data.name,
            primaryImage: row.data.primaryImage,
            description: row.data.description,
            category: row.data.category as ProductCategory,
            subcategory: row.data.subcategory,
            quantity: row.data.quantity,
            price: row.data.price,
            size: row.data.size,
            material: row.data.material,
            stoneDetail: row.data.stoneDetail,
            isActive: row.data.isActive,
            isDemonstration: false,
          },
        });
      } else {
        creates.push({
          sku: row.data.sku,
          name: row.data.name || 'Untitled Creation',
          primaryImage: row.data.primaryImage || '/images/craft/necklace.jpg',
          description: row.data.description || '',
          category: (row.data.category as ProductCategory) || 'craft-accessories',
          subcategory: row.data.subcategory || 'Handmade Piece',
          quantity: row.data.quantity ?? 0,
          price: row.data.price ?? 0,
          size: row.data.size || 'Standard',
          material: row.data.material,
          stoneDetail: row.data.stoneDetail,
          isActive: row.data.isActive ?? true,
          isDemonstration: false,
        });
      }
    }

    const result = bulkImportCatalogue({ creates, updates });
    setSummary({
      createdCount: result.createdCount,
      updatedCount: result.updatedCount,
      skippedCount: parsedRows.filter((r) => r.isValid && !r.selected).length,
      errorCount: parsedRows.filter((r) => !r.isValid).length,
    });
    setParsedRows([]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div
        style={{
          backgroundColor: 'var(--color-white)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          padding: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <h2 className="font-serif" style={{ fontSize: '1.45rem', color: 'var(--color-charcoal)' }}>
              7-Step Client Catalogue Import (CSV)
            </h2>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-charcoal-light)', marginTop: '0.25rem', maxWidth: '640px' }}>
              Export your final Excel catalogue sheet as UTF-8 CSV to preview column validation,
              duplicate SKU/name detection, and row-by-row updates before committing to the store.
            </p>
          </div>
          <button type="button" className="btn-secondary" onClick={downloadTemplate}>
            <Download size={15} />
            <span>Download CSV Template</span>
          </button>
        </div>

        <label
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.55rem',
            padding: '2rem 1.25rem',
            border: '2px dashed var(--color-border-gold)',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-ivory)',
            cursor: 'pointer',
            textAlign: 'center',
          }}
        >
          <FileSpreadsheet size={28} style={{ color: 'var(--color-teal)' }} />
          <span style={{ fontWeight: 600, color: 'var(--color-charcoal)', fontSize: '0.95rem' }}>
            Upload CSV Catalogue Sheet
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--color-muted)' }}>
            Required columns: name, primaryImage, description, category, subcategory, quantity, price, size
          </span>
          <input type="file" accept=".csv,text/csv" onChange={handleFileChange} style={{ display: 'none' }} />
        </label>
      </div>

      {missingColumns.length > 0 && (
        <div
          role="alert"
          style={{
            padding: '1rem 1.25rem',
            backgroundColor: 'rgba(158, 42, 43, 0.08)',
            border: '1px solid rgba(158, 42, 43, 0.3)',
            borderRadius: 'var(--radius-sm)',
            color: '#7F1D1D',
            fontSize: '0.875rem',
          }}
        >
          <strong>Missing Required Columns:</strong> {missingColumns.join(', ')}
        </div>
      )}

      {summary && (
        <div
          style={{
            padding: '1.15rem 1.25rem',
            backgroundColor: 'rgba(29, 107, 74, 0.1)',
            border: '1px solid rgba(29, 107, 74, 0.3)',
            borderRadius: 'var(--radius-sm)',
            color: '#145339',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <CheckCircle2 size={20} />
          <div style={{ fontSize: '0.875rem' }}>
            <strong>Import Complete:</strong> {summary.createdCount} added, {summary.updatedCount} updated,{' '}
            {summary.skippedCount} skipped, {summary.errorCount} rejected with errors.
          </div>
        </div>
      )}

      {parsedRows.length > 0 && (
        <div
          style={{
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}
        >
          <div style={{ padding: '1rem 1.25rem', backgroundColor: 'var(--color-ivory)', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>
              Previewing {parsedRows.length} rows ({parsedRows.filter((r) => r.selected && r.isValid).length} approved for import)
            </span>
            <button type="button" className="btn-primary" onClick={handleApproveImport}>
              <Upload size={15} />
              <span>Commit Approved Rows</span>
            </button>
          </div>

          <div className="table-scroll-wrapper">
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', minWidth: '720px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)', textAlign: 'left' }}>
                  <th style={{ padding: '0.75rem' }}>Approve</th>
                  <th style={{ padding: '0.75rem' }}>Row</th>
                  <th style={{ padding: '0.75rem' }}>Action</th>
                  <th style={{ padding: '0.75rem' }}>Product</th>
                  <th style={{ padding: '0.75rem' }}>Category</th>
                  <th style={{ padding: '0.75rem' }}>Price / Stock</th>
                  <th style={{ padding: '0.75rem' }}>Validation / Diff Notes</th>
                </tr>
              </thead>
              <tbody>
                {parsedRows.map((row) => (
                  <tr key={row.rowNumber} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '0.75rem' }}>
                      <input
                        type="checkbox"
                        disabled={!row.isValid}
                        checked={row.selected}
                        onChange={() => toggleRowSelection(row.rowNumber)}
                        aria-label={`Approve row ${row.rowNumber}`}
                      />
                    </td>
                    <td className="tabular-nums" style={{ padding: '0.75rem' }}>{row.rowNumber}</td>
                    <td style={{ padding: '0.75rem', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.7rem', color: row.action === 'invalid' ? '#9E2A2B' : row.action === 'update' ? 'var(--color-gold-dark)' : 'var(--color-teal-dark)' }}>
                      {row.action}
                    </td>
                    <td style={{ padding: '0.75rem', fontWeight: 600 }}>{row.data.name || '—'}</td>
                    <td style={{ padding: '0.75rem' }}>{row.data.category || '—'}</td>
                    <td className="tabular-nums" style={{ padding: '0.75rem' }}>
                      ₹{row.data.price ?? 0} · Qty {row.data.quantity ?? 0}
                    </td>
                    <td style={{ padding: '0.75rem' }}>
                      {row.errors.length > 0 ? (
                        <span style={{ color: '#9E2A2B', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <AlertTriangle size={14} /> {row.errors.join('; ')}
                        </span>
                      ) : row.warnings.length > 0 ? (
                        <span style={{ color: 'var(--color-gold-dark)' }}>{row.warnings.join('; ')}</span>
                      ) : (
                        <span style={{ color: '#145339' }}>Ready to create</span>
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
  );
};

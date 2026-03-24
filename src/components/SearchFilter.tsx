'use client';
import { useState } from 'react';

export interface Filters {
  search: string;
  brands: string[];
  minPrice: string;
  maxPrice: string;
  fuelTypes: string[];
  transmissions: string[];
  minYear: string;
}

export const emptyFilters: Filters = {
  search: '', brands: [], minPrice: '', maxPrice: '',
  fuelTypes: [], transmissions: [], minYear: '',
};

interface Props {
  onFilter: (f: Filters) => void;
  availableBrands: string[];
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      viewBox="0 0 24 24"
      className={`transition-transform duration-200 text-gray-400 ${open ? 'rotate-180' : ''}`}
    >
      <path d="M6 9l6 6 6-6"/>
    </svg>
  );
}

function Section({ title, children, count = 0 }: { title: string; children: React.ReactNode; count?: number }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-3.5 text-left"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-gray-800">{title}</span>
          {count > 0 && (
            <span className="text-xs bg-orange-500 text-white px-1.5 py-0.5 rounded-full font-bold">{count}</span>
          )}
        </div>
        <ChevronIcon open={open} />
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  );
}

function CheckItem({
  label, checked, onChange, count,
}: { label: string; checked: boolean; onChange: () => void; count?: number }) {
  return (
    <label className="flex items-center justify-between cursor-pointer py-1.5 group">
      <div className="flex items-center gap-2.5">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span className={`text-sm transition-colors ${checked ? 'text-orange-600 font-medium' : 'text-gray-700 group-hover:text-gray-900'}`}>
          {label}
        </span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-400">{count}</span>
      )}
    </label>
  );
}

const YEARS = Array.from({ length: 15 }, (_, i) => new Date().getFullYear() - i);

const inputCls = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent bg-gray-50";

export default function FilterSidebar({ onFilter, availableBrands }: Props) {
  const [f, setF] = useState<Filters>(emptyFilters);

  const update = <K extends keyof Filters>(key: K, val: Filters[K]) => {
    const next = { ...f, [key]: val };
    setF(next);
    onFilter(next);
  };

  const toggleArr = (key: 'brands' | 'fuelTypes' | 'transmissions', val: string) => {
    const arr = f[key];
    update(key, arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);
  };

  const activeCount =
    f.brands.length + f.fuelTypes.length + f.transmissions.length +
    (f.minPrice ? 1 : 0) + (f.maxPrice ? 1 : 0) + (f.minYear ? 1 : 0) +
    (f.search ? 1 : 0);

  const reset = () => { setF(emptyFilters); onFilter(emptyFilters); };

  return (
    <div className="bg-white rounded-xl overflow-hidden" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="text-gray-500">
            <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
          </svg>
          <h2 className="font-bold text-sm text-gray-900">Filters</h2>
          {activeCount > 0 && (
            <span className="text-xs bg-orange-100 text-orange-600 font-bold px-2 py-0.5 rounded-full">{activeCount}</span>
          )}
        </div>
        {activeCount > 0 && (
          <button onClick={reset} className="text-xs text-orange-500 hover:text-orange-700 font-semibold">
            Clear All
          </button>
        )}
      </div>

      <div className="px-4">
        {/* Search */}
        <div className="py-3.5 border-b border-gray-100">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              className={inputCls + ' pl-8'}
              placeholder="Search make or model..."
              value={f.search}
              onChange={e => update('search', e.target.value)}
            />
          </div>
        </div>

        {/* Budget */}
        <Section title="Budget" count={(f.minPrice ? 1 : 0) + (f.maxPrice ? 1 : 0)}>
          <div className="flex gap-2">
            <input type="number" placeholder="Min Rs." className={inputCls}
              value={f.minPrice} onChange={e => update('minPrice', e.target.value)} />
            <input type="number" placeholder="Max Rs." className={inputCls}
              value={f.maxPrice} onChange={e => update('maxPrice', e.target.value)} />
          </div>
        </Section>

        {/* Brand */}
        {availableBrands.length > 0 && (
          <Section title="Brand" count={f.brands.length}>
            {availableBrands.map(brand => (
              <CheckItem
                key={brand} label={brand}
                checked={f.brands.includes(brand)}
                onChange={() => toggleArr('brands', brand)}
              />
            ))}
          </Section>
        )}

        {/* Fuel Type */}
        <Section title="Fuel Type" count={f.fuelTypes.length}>
          {['Petrol', 'Diesel', 'Hybrid', 'Electric'].map(fuel => (
            <CheckItem
              key={fuel} label={fuel}
              checked={f.fuelTypes.includes(fuel)}
              onChange={() => toggleArr('fuelTypes', fuel)}
            />
          ))}
        </Section>

        {/* Transmission */}
        <Section title="Transmission" count={f.transmissions.length}>
          {['Automatic', 'Manual'].map(t => (
            <CheckItem
              key={t} label={t}
              checked={f.transmissions.includes(t)}
              onChange={() => toggleArr('transmissions', t)}
            />
          ))}
        </Section>

        {/* Year */}
        <Section title="Year" count={f.minYear ? 1 : 0}>
          <select className={inputCls} value={f.minYear} onChange={e => update('minYear', e.target.value)}>
            <option value="">Any year</option>
            {YEARS.map(y => <option key={y} value={y}>{y} or newer</option>)}
          </select>
        </Section>
      </div>
    </div>
  );
}

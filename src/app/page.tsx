'use client';
import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Car } from '@/lib/types';
import { DUMMY_CARS } from '@/lib/dummy-cars';
import CarCard from '@/components/CarCard';
import FilterSidebar, { Filters, emptyFilters } from '@/components/SearchFilter';
import Navbar from '@/components/Navbar';

type SortKey = 'newest' | 'price_asc' | 'price_desc' | 'mileage_asc';

export default function Home() {
  const [cars, setCars] = useState<Car[]>([]);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [sort, setSort] = useState<SortKey>('newest');
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    supabase.from('cars').select('*').order('created_at', { ascending: false })
      .then(({ data }) => {
        const result = data && data.length > 0 ? data : DUMMY_CARS;
        setCars(result);
        setIsDemo(!data || data.length === 0);
        setLoading(false);
      });
  }, []);

  // Unique brands from loaded cars
  const availableBrands = useMemo(
    () => [...new Set(cars.map(c => c.make))].sort(),
    [cars]
  );

  // Apply filters + sort
  const filtered = useMemo(() => {
    let r = [...cars];
    const f = filters;
    if (f.search) r = r.filter(c => `${c.make} ${c.model}`.toLowerCase().includes(f.search.toLowerCase()));
    if (f.brands.length) r = r.filter(c => f.brands.includes(c.make));
    if (f.minPrice) r = r.filter(c => c.price >= Number(f.minPrice));
    if (f.maxPrice) r = r.filter(c => c.price <= Number(f.maxPrice));
    if (f.fuelTypes.length) r = r.filter(c => f.fuelTypes.includes(c.fuel_type));
    if (f.transmissions.length) r = r.filter(c => f.transmissions.includes(c.transmission));
    if (f.minYear) r = r.filter(c => c.year >= Number(f.minYear));

    if (sort === 'price_asc') r.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') r.sort((a, b) => b.price - a.price);
    else if (sort === 'mileage_asc') r.sort((a, b) => a.mileage - b.mileage);

    return r;
  }, [cars, filters, sort]);

  const available = filtered.filter(c => !c.sold);
  const sold = filtered.filter(c => c.sold);

  // Active filter chips for display
  const activeChips: { label: string; onRemove: () => void }[] = [];
  filters.brands.forEach(b => activeChips.push({ label: b, onRemove: () => setFilters(f => ({ ...f, brands: f.brands.filter(x => x !== b) })) }));
  filters.fuelTypes.forEach(ft => activeChips.push({ label: ft, onRemove: () => setFilters(f => ({ ...f, fuelTypes: f.fuelTypes.filter(x => x !== ft) })) }));
  filters.transmissions.forEach(t => activeChips.push({ label: t, onRemove: () => setFilters(f => ({ ...f, transmissions: f.transmissions.filter(x => x !== t) })) }));
  if (filters.minPrice) activeChips.push({ label: `Min ₹${Number(filters.minPrice).toLocaleString('en-IN')}`, onRemove: () => setFilters(f => ({ ...f, minPrice: '' })) });
  if (filters.maxPrice) activeChips.push({ label: `Max ₹${Number(filters.maxPrice).toLocaleString('en-IN')}`, onRemove: () => setFilters(f => ({ ...f, maxPrice: '' })) });
  if (filters.minYear) activeChips.push({ label: `${filters.minYear}+`, onRemove: () => setFilters(f => ({ ...f, minYear: '' })) });
  if (filters.search) activeChips.push({ label: `"${filters.search}"`, onRemove: () => setFilters(f => ({ ...f, search: '' })) });

  return (
    <>
      <Navbar />

      {/* ── YouTube Cover Banner ── */}
      {/* Replace the image src below with your YouTube channel cover photo URL */}
      <section className="relative h-52 md:h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80"
          alt="Charithya Car Bazar"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="relative h-full max-w-7xl mx-auto px-4 flex flex-col justify-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v5"/>
                <circle cx="16" cy="17" r="2"/><circle cx="7" cy="17" r="2"/>
                <path d="M9 17h5"/>
              </svg>
            </div>
            <div>
              <h1 className="text-white font-bold text-2xl md:text-3xl leading-tight drop-shadow">
                Charithya <span className="text-orange-400">Car Bazar</span>
              </h1>
              <p className="text-white/70 text-sm mt-0.5">
                Trusted Used Cars in Telangana &amp; AP
                {!loading && <span className="ml-2 text-white/50">· {cars.length} listings</span>}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href="https://www.youtube.com/@charithyacarbazar7965"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Subscribe on YouTube
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors shadow"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-2.5">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span>Home</span>
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            <span className="text-gray-600">Used Cars in Telangana &amp; AP</span>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="max-w-7xl mx-auto px-4 py-5 flex gap-5 items-start">

        {/* ── Sidebar (desktop) ── */}
        <aside className="w-[268px] flex-shrink-0 sticky top-[72px] hidden lg:block">
          <FilterSidebar
            onFilter={setFilters}
            availableBrands={availableBrands}
          />
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0">

          {/* Sort bar */}
          <div className="bg-white rounded-xl px-4 py-3 flex items-center justify-between mb-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}>
            <div className="flex items-center gap-3">
              {/* Mobile filter button */}
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-1.5 text-sm font-medium text-gray-700 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50"
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
                </svg>
                Filters
                {activeChips.length > 0 && (
                  <span className="bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">{activeChips.length}</span>
                )}
              </button>

              <p className="text-sm text-gray-700">
                <span className="font-bold text-gray-900">{loading ? '...' : filtered.length}</span>
                <span className="text-gray-500"> cars found</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-xs text-gray-500 hidden sm:block">Sort:</label>
              <select
                value={sort}
                onChange={e => setSort(e.target.value as SortKey)}
                className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low → High</option>
                <option value="price_desc">Price: High → Low</option>
                <option value="mileage_asc">Mileage: Low → High</option>
              </select>
            </div>
          </div>

          {/* Demo notice */}
          {isDemo && (
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs px-4 py-2.5 rounded-xl mb-4">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              Showing sample listings — add your Supabase credentials to display real inventory.
            </div>
          )}

          {/* Active filter chips */}
          {activeChips.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {activeChips.map((chip, i) => (
                <button
                  key={i}
                  onClick={chip.onRemove}
                  className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 text-orange-700 text-xs px-3 py-1.5 rounded-full hover:bg-orange-100 transition-colors font-medium"
                >
                  {chip.label}
                  <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
              ))}
              {activeChips.length > 1 && (
                <button
                  onClick={() => setFilters(emptyFilters)}
                  className="text-xs text-gray-400 hover:text-gray-600 px-2 py-1.5 underline"
                >
                  Clear all
                </button>
              )}
            </div>
          )}

          {/* Loading skeleton */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden animate-pulse" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
                  <div className="h-48 bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-3 bg-gray-200 rounded w-3/4" />
                    <div className="h-5 bg-gray-200 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-xl py-20 text-center" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-gray-700 font-semibold text-lg">No cars match your filters</p>
              <p className="text-gray-400 text-sm mt-1 mb-5">Try adjusting your search criteria</p>
              <button onClick={() => setFilters(emptyFilters)} className="bg-orange-500 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600">
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Available cars */}
              {available.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
                  {available.map(car => <CarCard key={car.id} car={car} />)}
                </div>
              )}

              {/* Sold cars */}
              {sold.length > 0 && (
                <>
                  <div className="flex items-center gap-3 my-5">
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Recently Sold</span>
                    <div className="flex-1 h-px bg-gray-200" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {sold.map(car => <CarCard key={car.id} car={car} />)}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileFilterOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[320px] bg-white overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <h2 className="font-bold text-gray-900">Filters</h2>
              <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-gray-400 hover:text-gray-700">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="p-4">
              <FilterSidebar onFilter={f => { setFilters(f); }} availableBrands={availableBrands} />
            </div>
            <div className="p-4 border-t border-gray-100">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold text-sm"
              >
                Show {filtered.length} Cars
              </button>
            </div>
          </div>
        </div>
      )}

      {/* YouTube Section */}
      <section className="bg-gray-900 py-12 mt-8">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Watch Before You Buy
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Every Car Reviewed on YouTube</h2>
          <p className="text-gray-400 text-sm mb-6">Full walkthroughs before you commit. Subscribe to the channel.</p>
          <a
            href="https://www.youtube.com/@charithyacarbazar7965"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Charithya Car Bazar on YouTube
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-white py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Get In Touch</h2>
          <div className="flex flex-wrap justify-center gap-6 mb-6">
            {[
              { label: 'Call Us', val: '+91 98765 43210', icon: '📞' },
              { label: 'Location', val: 'Hyderabad, Telangana', icon: '📍' },
              { label: 'Hours', val: 'Mon–Sat 9am–6pm', icon: '🕐' },
            ].map(({ label, val, icon }) => (
              <div key={label} className="text-center">
                <p className="text-2xl mb-1">{icon}</p>
                <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">{label}</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">{val}</p>
              </div>
            ))}
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* Footer — YouTube cover photo background */}
      {/* Replace the image src below with your YouTube channel cover photo URL */}
      <footer className="relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative max-w-7xl mx-auto px-4 py-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v5"/>
                <circle cx="16" cy="17" r="2"/><circle cx="7" cy="17" r="2"/>
                <path d="M9 17h5"/>
              </svg>
            </div>
            <p className="font-bold text-white text-lg">Charithya <span className="text-orange-400">Car Bazar</span></p>
          </div>
          <p className="text-gray-400 text-sm mb-4">Trusted used car dealer in Telangana &amp; AP</p>
          <div className="flex items-center justify-center gap-3 mb-6">
            <a
              href="https://www.youtube.com/@charithyacarbazar7965"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              YouTube Channel
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
            >
              WhatsApp
            </a>
          </div>
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Charithya Car Bazar · All rights reserved · Hyderabad, Telangana</p>
        </div>
      </footer>
    </>
  );
}

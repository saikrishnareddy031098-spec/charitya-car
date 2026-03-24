'use client';
import { useState } from 'react';
import { Car } from '@/lib/types';
import Link from 'next/link';

export default function CarCard({ car }: { car: Car }) {
  const [idx, setIdx] = useState(0);
  const [liked, setLiked] = useState(false);
  const total = car.images.length;
  const emi = Math.round(car.price / 60);

  const go = (e: React.MouseEvent, next: number) => {
    e.preventDefault();
    e.stopPropagation();
    setIdx((next + total) % total);
  };

  return (
    <Link href={`/cars/${car.id}`}>
      <div
        className="bg-white rounded-xl overflow-hidden cursor-pointer group transition-shadow duration-200 hover:shadow-lg flex flex-col"
        style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.1)' }}
      >
        {/* ── Image carousel ── */}
        <div className="relative h-48 bg-gray-100 overflow-hidden flex-shrink-0">
          {total > 0 ? (
            <>
              {/* Slides */}
              <div
                className="flex h-full transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${idx * 100}%)`, width: `${total * 100}%` }}
              >
                {car.images.map((src, i) => (
                  <div key={i} className="h-full flex-shrink-0" style={{ width: `${100 / total}%` }}>
                    <img src={src} alt="" className="w-full h-full object-cover" draggable={false} />
                  </div>
                ))}
              </div>

              {/* Arrows */}
              {total > 1 && (
                <>
                  <button
                    onClick={e => go(e, idx - 1)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-gray-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                  >
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
                  </button>
                  <button
                    onClick={e => go(e, idx + 1)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-gray-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                  >
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                    {car.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={e => { e.preventDefault(); e.stopPropagation(); setIdx(i); }}
                        className={`rounded-full transition-all duration-200 ${i === idx ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/60'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-300 gap-2">
              <svg width="36" height="36" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 20.25h18M3.75 4.5h16.5a.75.75 0 01.75.75v12a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75v-12a.75.75 0 01.75-.75z" />
              </svg>
              <span className="text-xs">No Image</span>
            </div>
          )}

          {/* Assured badge */}
          <div className="absolute top-2.5 left-2.5 bg-green-500 text-white text-xs px-2 py-1 rounded-md flex items-center gap-1 font-semibold pointer-events-none">
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            Charithya Assured
          </div>

          {/* Heart */}
          <button
            onClick={e => { e.preventDefault(); e.stopPropagation(); setLiked(!liked); }}
            className="absolute top-2.5 right-2.5 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill={liked ? '#ef4444' : 'none'} stroke={liked ? '#ef4444' : '#9ca3af'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>

          {/* SOLD overlay */}
          {car.sold && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-600 text-white font-bold text-base px-5 py-2 rounded-lg tracking-wide">
                SOLD
              </span>
            </div>
          )}
        </div>

        {/* ── Content ── */}
        <div className="p-4 flex flex-col flex-1">
          {/* Spec row — Spinny style */}
          <div className="flex items-center flex-wrap text-xs text-gray-500 mb-2.5">
            <span>{car.year}</span>
            <span className="mx-1.5 text-gray-300">|</span>
            <span>{car.mileage.toLocaleString('en-IN')} km</span>
            <span className="mx-1.5 text-gray-300">|</span>
            <span>{car.fuel_type}</span>
            <span className="mx-1.5 text-gray-300">|</span>
            <span>{car.transmission}</span>
          </div>

          {/* Name */}
          <h3 className="font-bold text-gray-900 text-base leading-snug">
            {car.make} {car.model}
          </h3>

          {/* Price */}
          <div className="mt-2 flex-1">
            <p className="text-lg font-bold text-gray-900">
              ₹{car.price.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              ≈ ₹{emi.toLocaleString('en-IN')}/month*
            </p>
          </div>

          {/* View Details — shown on hover */}
          <div className="mt-3 h-8 overflow-hidden">
            <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-200">
              <div className="w-full bg-orange-500 hover:bg-orange-600 text-white text-center py-2 rounded-lg text-xs font-semibold">
                View Details →
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

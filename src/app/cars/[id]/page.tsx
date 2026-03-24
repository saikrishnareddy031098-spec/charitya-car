import { supabase } from '@/lib/supabase';
import { Car } from '@/lib/types';
import YoutubeEmbed from '@/components/YoutubeEmbed';
import Navbar from '@/components/Navbar';
import InquiryForm from '@/components/InquiryForm';

export default async function CarDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: car } = await supabase.from('cars').select('*').eq('id', id).single() as { data: Car };

  if (!car) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <p className="text-5xl mb-4">🚗</p>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Car not found</h1>
            <a href="/" className="text-orange-500 hover:underline text-sm">← Back to listings</a>
          </div>
        </div>
      </>
    );
  }

  const emi = Math.round(car.price / 60);

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <a href="/" className="hover:text-orange-500 transition-colors">Home</a>
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            <a href="/" className="hover:text-orange-500 transition-colors">Used Cars</a>
            <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            <span className="text-gray-700 font-medium truncate">{car.year} {car.make} {car.model}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* ── LEFT: Images + Details ── */}
          <div className="flex-1 min-w-0">

            {/* Image Gallery */}
            {car.images.length > 0 ? (
              <div className="bg-white rounded-xl overflow-hidden mb-5" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
                {/* Main image */}
                <div className="relative h-72 md:h-96 bg-gray-100">
                  <img src={car.images[0]} alt={`${car.year} ${car.make} ${car.model}`} className="w-full h-full object-cover" />
                  {car.sold && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="bg-red-600 text-white font-bold text-xl px-8 py-3 rounded-xl tracking-wide">SOLD</span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold">
                    <svg width="11" height="11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
                    Charithya Assured
                  </div>
                </div>
                {/* Thumbnail strip */}
                {car.images.length > 1 && (
                  <div className="flex gap-2 p-3 overflow-x-auto">
                    {car.images.map((img, i) => (
                      <div key={i} className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-colors ${i === 0 ? 'border-orange-400' : 'border-transparent hover:border-gray-300'}`}>
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-xl h-72 flex items-center justify-center text-gray-300 mb-5" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
                <div className="text-center">
                  <svg width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="mx-auto mb-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 20.25h18M3.75 4.5h16.5a.75.75 0 01.75.75v12a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75v-12a.75.75 0 01.75-.75z" />
                  </svg>
                  <p className="text-sm">No images</p>
                </div>
              </div>
            )}

            {/* Car overview card */}
            <div className="bg-white rounded-xl p-5 mb-5" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
              <h2 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide text-gray-500">Car Overview</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: '📅', label: 'Year', val: car.year.toString() },
                  { icon: '🛣', label: 'Mileage', val: `${car.mileage.toLocaleString('en-IN')} km` },
                  { icon: '⛽', label: 'Fuel Type', val: car.fuel_type },
                  { icon: '⚙️', label: 'Transmission', val: car.transmission },
                  { icon: '🎨', label: 'Colour', val: car.color },
                  { icon: '🚗', label: 'Make', val: car.make },
                  { icon: '🏷', label: 'Model', val: car.model },
                  { icon: '✅', label: 'Status', val: car.sold ? 'Sold' : 'Available' },
                ].map(({ icon, label, val }) => (
                  <div key={label} className="border border-gray-100 rounded-xl p-3 bg-gray-50">
                    <p className="text-base mb-1">{icon}</p>
                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                    <p className="text-sm font-bold text-gray-800 mt-0.5">{val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="bg-white rounded-xl p-5 mb-5" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
                <h2 className="font-bold text-gray-900 mb-3">About This Car</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{car.description}</p>
              </div>
            )}

            {/* YouTube */}
            {car.youtube_id && (
              <div className="bg-white rounded-xl p-5" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
                <div className="flex items-center gap-2 mb-4">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#ef4444">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <h2 className="font-bold text-gray-900">Video Review</h2>
                </div>
                <YoutubeEmbed videoId={car.youtube_id} />
              </div>
            )}
          </div>

          {/* ── RIGHT: Sticky panel ── */}
          <div className="w-full lg:w-[340px] flex-shrink-0 sticky top-[72px]">
            <div className="bg-white rounded-xl overflow-hidden" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.1)' }}>

              {/* Price header */}
              <div className="bg-gray-900 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-white font-bold text-lg leading-snug">
                      {car.year} {car.make} {car.model}
                    </h1>
                    <div className="flex items-center gap-2 mt-1">
                      {car.sold ? (
                        <span className="bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-0.5 rounded-full">SOLD</span>
                      ) : (
                        <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-0.5 rounded-full">Available</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-2xl font-bold text-white">₹{car.price.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-gray-400 mt-0.5">≈ ₹{emi.toLocaleString('en-IN')}/month*</p>
                </div>
              </div>

              {/* Spec row */}
              <div className="flex items-center justify-around py-3.5 border-b border-gray-100 text-xs text-gray-500">
                <div className="text-center">
                  <p className="font-bold text-gray-800">{car.year}</p>
                  <p className="text-gray-400">Year</p>
                </div>
                <div className="w-px h-8 bg-gray-100" />
                <div className="text-center">
                  <p className="font-bold text-gray-800">{car.mileage.toLocaleString('en-IN')}</p>
                  <p className="text-gray-400">km</p>
                </div>
                <div className="w-px h-8 bg-gray-100" />
                <div className="text-center">
                  <p className="font-bold text-gray-800">{car.fuel_type}</p>
                  <p className="text-gray-400">Fuel</p>
                </div>
                <div className="w-px h-8 bg-gray-100" />
                <div className="text-center">
                  <p className="font-bold text-gray-800 text-xs leading-tight">{car.transmission}</p>
                  <p className="text-gray-400">Trans.</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="p-4 flex flex-col gap-2.5">
                {!car.sold ? (
                  <>
                    <a
                      href={`https://wa.me/919876543210?text=Hi! I'm interested in the ${car.year} ${car.make} ${car.model}. Is it still available?`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl text-sm transition-colors"
                    >
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                      </svg>
                      WhatsApp Enquiry
                    </a>
                    <a
                      href="tel:+919876543210"
                      className="flex items-center justify-center gap-2 border-2 border-orange-500 text-orange-500 hover:bg-orange-50 font-bold py-3 rounded-xl text-sm transition-colors"
                    >
                      <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4a2 2 0 0 1 1.99-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 17z"/>
                      </svg>
                      Call Now
                    </a>
                  </>
                ) : (
                  <div className="bg-gray-100 text-gray-500 text-center py-3 rounded-xl text-sm font-medium">
                    This car has been sold
                  </div>
                )}
              </div>

              {/* Inquiry form */}
              <div className="border-t border-gray-100 px-4 pb-4">
                <p className="text-xs text-gray-400 text-center py-3 font-medium">— or send a message —</p>
                <InquiryForm carId={car.id} carTitle={`${car.year} ${car.make} ${car.model}`} />
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-4 bg-white rounded-xl p-4" style={{ boxShadow: '0 3px 16px rgba(0,0,0,0.08)' }}>
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { icon: '✅', label: 'Inspected' },
                  { icon: '📋', label: 'Documented' },
                  { icon: '🔒', label: 'Secure Deal' },
                ].map(({ icon, label }) => (
                  <div key={label}>
                    <p className="text-xl">{icon}</p>
                    <p className="text-xs text-gray-500 font-medium mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

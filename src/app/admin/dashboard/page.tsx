'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Car } from '@/lib/types';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const [cars, setCars] = useState<Car[]>([]);
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/admin');
    });
    supabase.from('cars').select('*').order('created_at', { ascending: false })
      .then(({ data }) => setCars(data || []));
  }, [router]);

  const deleteCar = async (id: string) => {
    if (!confirm('Delete this car?')) return;
    await supabase.from('cars').delete().eq('id', id);
    setCars(cars.filter(c => c.id !== id));
  };

  const toggleSold = async (car: Car) => {
    await supabase.from('cars').update({ sold: !car.sold }).eq('id', car.id);
    setCars(cars.map(c => c.id === car.id ? { ...c, sold: !c.sold } : c));
  };

  const logout = async () => { await supabase.auth.signOut(); router.push('/admin'); };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
        <div className="flex gap-3">
          <a href="/admin/dashboard/cars/new" className="bg-blue-700 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-800">+ Add Car</a>
          <a href="/admin/inquiries" className="bg-gray-100 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-gray-200">Inquiries</a>
          <button onClick={logout} className="text-sm text-gray-500 hover:text-red-500">Logout</button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
              <tr>
                {['Car', 'Price', 'Mileage', 'Fuel', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {cars.map(car => (
                <tr key={car.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{car.year} {car.make} {car.model}</div>
                  </td>
                  <td className="px-4 py-3 text-blue-700 font-semibold">${car.price.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-500">{car.mileage.toLocaleString()} km</td>
                  <td className="px-4 py-3 text-gray-500">{car.fuel_type}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleSold(car)}
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${car.sold ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {car.sold ? 'SOLD' : 'AVAILABLE'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <a href={`/admin/dashboard/cars/${car.id}/edit`} className="text-blue-600 hover:underline">Edit</a>
                      <button onClick={() => deleteCar(car.id)} className="text-red-500 hover:underline">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export interface Car {
  id: string;
  created_at: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  color: string;
  description: string | null;
  youtube_id: string | null;
  images: string[];
  sold: boolean;
}

export interface Inquiry {
  id: string;
  created_at: string;
  car_id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  read: boolean;
  cars?: Car;
}

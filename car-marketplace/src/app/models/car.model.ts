export interface Seller {
  id: number;
  name: string;
  phone: string;
  email: string;
  location: string;
  isDealer: boolean;
}

export type FuelType = 'ბენზინი' | 'დიზელი' | 'ჰიბრიდი' | 'ელექტრო';
export type TransmissionType = 'ავტომატიკა' | 'მექანიკა';

export interface Car {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number; // კმ
  fuelType: FuelType;
  transmission: TransmissionType;
  engineSize: number; // ლიტრებში (ელექტროზე 0)
  horsepower: number;
  color: string;
  imageUrl: string;
  description: string;
  seller: Seller; // ურთიერთდაკავშირებული ინტერფეისი
  isUserListing?: boolean; // საკუთარი დამატებული განცხადებების გასარჩევად
}
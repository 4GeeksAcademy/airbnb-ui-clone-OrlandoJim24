export interface Listing {
  id: string;
  image: string;
  title: string;
  pricePerNight: number;
  rating: number;
  category: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

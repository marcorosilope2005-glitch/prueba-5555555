
export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  tag?: 'Popular' | 'Especialidad' | 'Premium';
  image: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  initials: string;
  rating: number;
  text: string;
}

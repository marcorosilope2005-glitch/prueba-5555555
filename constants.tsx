
import { Dish, Review } from './types';

export const DISHES: Dish[] = [
  {
    id: '1',
    name: 'Patatas Bravas',
    description: 'Nuestra salsa secreta picante con patatas de la tierra.',
    price: '7.50€',
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1594008656702-ad41f0eeef28?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Paella de Marisco',
    description: 'Arroz bomba con producto fresco de la lonja.',
    price: '18.00€',
    tag: 'Especialidad',
    image: 'https://images.unsplash.com/photo-1512058560366-cd242d4536ee?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Jamón Ibérico',
    description: 'De bellota, cortado a cuchillo por maestros.',
    price: '24.00€',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1633519349074-9580a6c0222a?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Juan Pérez',
    role: 'Local Guide',
    initials: 'JP',
    rating: 5,
    text: '"El mejor pulpo a la gallega que he probado fuera de Galicia. El ambiente es auténtico y el trato de Paco te hace sentir como en casa."'
  },
  {
    id: '2',
    author: 'Ana Martínez',
    role: 'Food Lover',
    initials: 'AM',
    rating: 5,
    text: '"Un sitio imprescindible. Las croquetas son obligatorias y la selección de vinos es espectacular para el precio que tienen."'
  },
  {
    id: '3',
    author: 'Roberto García',
    role: 'Cliente Habitual',
    initials: 'RG',
    rating: 4.5,
    text: '"Tradición pura. Sin pretensiones, solo buena comida y buen servicio. Siempre volvemos por su tortilla de patatas."'
  }
];

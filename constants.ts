import { Product, UserProfile, Order } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Ruby Blush Bouquet',
    price: 75.00,
    description: 'A passionate arrangement of red roses and pink lilies, perfect for expressing love.',
    imageUrl: 'https://picsum.photos/id/1080/400/500',
  },
  {
    id: 2,
    name: 'Sunshine Delight',
    price: 55.00,
    description: 'Brighten someone\'s day with this cheerful mix of sunflowers and yellow daisies.',
    imageUrl: 'https://picsum.photos/id/219/400/500',
  },
  {
    id: 3,
    name: 'Serene Garden',
    price: 65.00,
    description: 'A tranquil collection of white hydrangeas, lavender sprigs, and eucalyptus.',
    imageUrl: 'https://picsum.photos/id/106/400/500',
  },
  {
    id: 4,
    name: 'Pastel Dream',
    price: 80.00,
    description: 'A soft and dreamy bouquet featuring pastel pink, peach, and cream-colored roses.',
    imageUrl: 'https://picsum.photos/id/1012/400/500',
  },
  {
    id: 5,
    name: 'Orchid Elegance',
    price: 95.00,
    description: 'A single, stunning Phalaenopsis orchid plant in a minimalist ceramic pot.',
    imageUrl: 'https://picsum.photos/id/312/400/500',
  },
  {
    id: 6,
    name: 'Wildflower Melody',
    price: 60.00,
    description: 'A vibrant and rustic assortment of seasonal wildflowers, full of life and color.',
    imageUrl: 'https://picsum.photos/id/146/400/500',
  },
];

export const USER_PROFILE: UserProfile = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  address: {
    street: '123 Blossom Lane',
    city: 'Garden City',
    state: 'FL',
    zip: '12345',
  }
};

export const ORDER_HISTORY: Order[] = [
  {
    id: 'EB-84365',
    date: '2023-10-26',
    total: 80.00,
    status: 'Delivered',
    items: [
      { id: 4, name: 'Pastel Dream', price: 80.00, quantity: 1, imageUrl: 'https://picsum.photos/id/1012/400/500' },
    ]
  },
  {
    id: 'EB-84192',
    date: '2023-09-15',
    total: 135.00,
    status: 'Delivered',
    items: [
      { id: 1, name: 'Ruby Blush Bouquet', price: 75.00, quantity: 1, imageUrl: 'https://picsum.photos/id/1080/400/500' },
      { id: 6, name: 'Wildflower Melody', price: 60.00, quantity: 1, imageUrl: 'https://picsum.photos/id/146/400/500' },
    ]
  },
  {
    id: 'EB-83551',
    date: '2023-07-02',
    total: 55.00,
    status: 'Delivered',
    items: [
       { id: 2, name: 'Sunshine Delight', price: 55.00, quantity: 1, imageUrl: 'https://picsum.photos/id/219/400/500' },
    ]
  }
];

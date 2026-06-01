/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'appetizer' | 'main' | 'dessert' | 'beverage';
  image: string;
  dietaryTags: string[]; // e.g., 'Vegetarian', 'Gluten-Free', 'Vegan', 'Spicy'
  isChefSpecial?: boolean;
  preparationTime: string; // e.g. "15 mins"
  rating: number; // e.g. 4.9
}

export interface ChefSpecial {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  signatureStory: string;
  pairings: string; // Recommended wine or drink pairing
}

export interface Reservation {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  diningArea: 'main-hall' | 'garden-patio' | 'chefs-counter' | 'wine-cellar';
  specialRequests?: string;
  tableNumber: number;
  createdAt: string;
  userId?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
  tag?: string; // e.g., "Ambiance", "Must Try Dessert", "Exquisite Service"
}

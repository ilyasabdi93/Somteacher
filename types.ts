/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  nameSo?: string; // Somali translation of name
  description: string;
  descriptionSo?: string; // Somali translation of description
  price: number;
  category: 'Samsung' | 'Apple' | 'Tecno' | 'Infinix' | 'iPad' | 'Laptops';
  rating: number;
  reviewsCount: number;
  image: string;
  features: string[];
  featuresSo?: string[];
  stock: number;
  specs: Record<string, string>;
  specsSo?: Record<string, string>;
}

export interface Review {
  id: string;
  productId: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  phone?: string;
  avatar?: string;
  joinedAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  address: string;
  phone: string;
  date: string;
}

export interface AppNotification {
  id: string;
  titleEn: string;
  titleSo: string;
  messageEn: string;
  messageSo: string;
  type: 'info' | 'success' | 'warning';
  date: string;
  read: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export type Language = 'en' | 'so';

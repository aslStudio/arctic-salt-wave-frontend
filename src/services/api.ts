/**
 * Mock-API. Все методы асинхронные и возвращают данные из src/mocks,
 * поэтому позже их можно заменить на реальные fetch-запросы без правок в компонентах.
 */
import { categories, products } from '../mocks/catalog';
import type { Category, ConsultationRequest, Product } from '../types';

const MOCK_LATENCY = 450;

const delay = <T,>(value: T, ms = MOCK_LATENCY): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

export const api = {
  getCategories(): Promise<Category[]> {
    return delay(categories, 0);
  },

  getProducts(): Promise<Product[]> {
    return delay(products);
  },

  sendConsultation(payload: ConsultationRequest): Promise<{ ok: true; ticket: string }> {
    if (import.meta.env.DEV) console.info('[mock api] consultation', payload);
    return delay({ ok: true as const, ticket: `Q-${Date.now().toString(36).toUpperCase()}` }, 900);
  },

  subscribe(email: string): Promise<{ ok: true }> {
    if (import.meta.env.DEV) console.info('[mock api] subscribe', email);
    return delay({ ok: true as const }, 700);
  },
};

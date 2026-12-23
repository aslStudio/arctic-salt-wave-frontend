import natural from '../assets/images/products/natural.jpg';
import juniper from '../assets/images/products/juniper.jpg';
import cranberry from '../assets/images/products/cranberry.jpg';
import chokeberry from '../assets/images/products/chokeberry.jpg';
import seaBuckthorn from '../assets/images/products/sea-buckthorn.jpg';
import fucus from '../assets/images/products/fucus.jpg';
import setThree from '../assets/images/products/set-three.jpg';
import giftBox from '../assets/images/products/gift-box.jpg';
import crystals from '../assets/images/salt-crystals.jpg';
import type { Category, Product, ProductVariant } from '../types';

export const categories: Category[] = [
  { id: 'all', label: 'Все' },
  { id: 'blends', label: 'Купажи' },
  { id: 'pure', label: 'Чистая соль' },
  { id: 'flower', label: 'Соляной цветок' },
  { id: 'sets', label: 'Наборы' },
];

const jar = (id: string, withLarge = false): ProductVariant[] => [
  { id: `${id}-70`, label: '70 г', price: 990 },
  { id: `${id}-200`, label: '200 г', price: 1690 },
  ...(withLarge ? [{ id: `${id}-400`, label: '400 г', price: 2790 }] : []),
];

export const products: Product[] = [
  {
    id: 'natural',
    title: 'Натуральная морская соль',
    category: 'pure',
    image: natural,
    hoverImage: crystals,
    variants: jar('natural', true),
  },
  { id: 'juniper', title: 'С можжевельником', category: 'blends', image: juniper, hoverImage: crystals, variants: jar('juniper') },
  { id: 'cranberry', title: 'С клюквой', category: 'blends', image: cranberry, hoverImage: crystals, variants: jar('cranberry') },
  {
    id: 'chokeberry',
    title: 'С черноплодной рябиной',
    category: 'blends',
    image: chokeberry,
    hoverImage: crystals,
    variants: jar('chokeberry'),
  },
  { id: 'sea-buckthorn', title: 'С облепихой', category: 'blends', image: seaBuckthorn, hoverImage: crystals, variants: jar('sea-buckthorn') },
  { id: 'fucus', title: 'С фукусом', category: 'blends', image: fucus, hoverImage: crystals, variants: jar('fucus') },
  {
    id: 'set-three',
    title: 'Набор «Три купажа»',
    category: 'sets',
    image: setThree,
    variants: [{ id: 'set-three-3x70', label: '3 × 70 г', price: 1900 }],
  },
  {
    id: 'gift-box',
    title: 'Подарочная коробка',
    category: 'sets',
    image: giftBox,
    variants: [{ id: 'gift-box-2x70', label: '2 × 70 г', price: 1900 }],
  },
];

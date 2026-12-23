import boiling from '../assets/images/story/01-boiling.jpg';
import herbs from '../assets/images/story/02-herbs.jpg';
import packing from '../assets/images/story/03-packing.jpg';
import table from '../assets/images/story/04-table.jpg';
import p01 from '../assets/images/partners/partner-01.png';
import p02 from '../assets/images/partners/partner-02.png';
import p03 from '../assets/images/partners/partner-03.png';
import p04 from '../assets/images/partners/partner-04.png';
import p05 from '../assets/images/partners/partner-05.png';
import p06 from '../assets/images/partners/partner-06.png';
import p07 from '../assets/images/partners/partner-07.png';
import p08 from '../assets/images/partners/partner-08.png';
import p09 from '../assets/images/partners/partner-09.png';
import p10 from '../assets/images/partners/partner-10.png';
import type { NavLink, Partner, SaltType, SocialLink, StoryStage } from '../types';

export const navigation: NavLink[] = [
  { label: 'Каталог', href: '#catalog' },
  { label: 'Подарки', href: '#catalog' },
  { label: 'Новости', href: '#story' },
  { label: 'О нас', href: '#story' },
];

export const heroRibbon = ['Чупа', 'Карелия', 'Белое море', 'Полярный круг', 'Ручная выварка'];
export const storyRibbon = ['Выварка по-поморски', 'Ягоды и травы Карелии', 'Ручная фасовка', 'На вашем столе'];

export const storyStages: StoryStage[] = [
  {
    id: 'boiling',
    index: '01',
    title: 'Выварка по-поморски',
    accent: '2014',
    text: 'Небольшая команда решает вернуть на Белое море поморский солеваренный промысел.',
    image: boiling,
  },
  {
    id: 'herbs',
    index: '02',
    title: 'Ягоды и травы Карелии',
    accent: 'XVI век',
    text: 'Изучаем, как варили соль поморы, и выпариваем воду так же медленно, на огне.',
    image: herbs,
  },
  {
    id: 'packing',
    index: '03',
    title: 'Ручная фасовка',
    accent: 'с РАН',
    text: 'Вместе с биологической станцией РАН исследуем состав: в соли — 67 микроэлементов.',
    image: packing,
  },
  {
    id: 'table',
    index: '04',
    title: 'На вашем столе',
    accent: 'сегодня',
    text: 'Новая солеварня в Чупе, десять купажей и первый в России соляной цветок.',
    image: table,
  },
];

export const saltTypes: SaltType[] = [
  { id: 'pure', title: 'Чистая морская соль', usage: 'Готовка, засолка, выпечка', href: '#catalog' },
  { id: 'flower', title: 'Соляной цветок', usage: 'Посыпать перед подачей', href: '#catalog' },
  { id: 'blends', title: 'Соляные купажи', usage: 'К рыбе, дичи и салатам', href: '#catalog' },
];

export const partners: Partner[] = [
  { id: 'ozon', name: 'OZON', logo: p01 },
  { id: 'rozh', name: 'Рожь да Лён', logo: p02 },
  { id: 'pechorin', name: 'Печорин', logo: p03 },
  { id: 'svet', name: 'SVET', logo: p04 },
  { id: 'market', name: 'Яндекс Маркет', logo: p05 },
  { id: 'stanfood', name: 'Stanfood', logo: p06 },
  { id: 'mama', name: 'Natura Mama', logo: p07 },
  { id: 'organic', name: 'My Organic Shop', logo: p08 },
  { id: 'wine', name: 'Wine Region Bistro', logo: p09 },
  { id: 'm2', name: 'm²', logo: p10 },
];

export const socials: SocialLink[] = [
  { id: 'vk', label: 'ВКонтакте', href: 'https://vk.com/' },
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/' },
  { id: 'pinterest', label: 'Pinterest', href: 'https://pinterest.com/' },
];

export const contacts = {
  phone: '+7 (499) 994-99-83',
  phoneHref: 'tel:+74999949983',
  email: 'info@arcticsalt.ru',
  hours: 'с 9 до 17',
};

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: 'Меню',
    links: [
      { label: 'Каталог', href: '#catalog' },
      { label: 'Подарочные наборы', href: '#catalog' },
      { label: 'Новости', href: '#story' },
      { label: 'О нас', href: '#story' },
    ],
  },
  {
    title: 'Покупателям',
    links: [
      { label: 'Доставка и оплата', href: '#' },
      { label: 'Юридическим лицам', href: '#' },
      { label: 'Возврат товаров', href: '#' },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: 'Пользовательское соглашение', href: '#' },
  { label: 'Политика конфиденциальности', href: '#' },
];

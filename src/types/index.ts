export type CategoryId = 'all' | 'blends' | 'pure' | 'flower' | 'sets';

export interface Category {
  id: CategoryId;
  label: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  title: string;
  category: Exclude<CategoryId, 'all'>;
  image: string;
  /** Второе фото — проявляется при наведении. */
  hoverImage?: string;
  variants: ProductVariant[];
}

export interface StoryStage {
  id: string;
  index: string;
  title: string;
  accent: string;
  text: string;
  image: string;
}

export interface SaltType {
  id: string;
  title: string;
  usage: string;
  href: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'vk' | 'telegram' | 'pinterest';
  label: string;
  href: string;
}

export interface ConsultationRequest {
  name: string;
  email: string;
  phone?: string;
  question: string;
}

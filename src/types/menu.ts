export interface Dish {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  badge?: string; // e.g. "🔥 Más pedido", "Chef Choice", "Nuevo"
  popular?: boolean;
  calories?: string;
  prepTime?: string;
  spicyLevel?: number; // 0-3
  tags?: string[];
  ingredients?: string[];
  allergens?: string[];
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // e.g. 'Burger', 'Utensils', 'Coffee', 'Fish', 'Flame', 'Sparkles', 'IceCream', 'Beer'
  description?: string;
}

export interface RestaurantTenant {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  logo: string;
  coverImage?: string;
  theme: {
    primaryColor: string;
    primaryGlow: string;
    accentColor: string;
    bgDark: string;
    cardBg: string;
    textLight: string;
    fontFamily?: string;
  };
  contact: {
    whatsapp: string;
    phone: string;
    address: string;
    district: string;
    openingHours: string;
    instagram?: string;
    wifi?: string;
  };
  categories: Category[];
  dishes: Dish[];
}

export interface CartItem {
  dish: Dish;
  quantity: number;
  notes?: string;
}

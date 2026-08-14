import { RestaurantTenant } from '../types/menu';

export const RESTAURANTS: RestaurantTenant[] = [
  {
    id: 'brasa-bun',
    name: 'BRASA BUN',
    slug: 'brasa-bun',
    tagline: 'SABOR QUE SE QUEDA',
    logo: '/images/dishes/double-smash.png',
    theme: {
      primaryColor: '#F59E0B',      // Warm golden amber
      primaryGlow: 'rgba(245, 158, 11, 0.45)',
      accentColor: '#EF4444',
      bgDark: '#0D0E12',
      cardBg: '#FAF5ED',           // Warm cream ivory as in Brasa Bun screenshot
      textLight: '#F3F4F6',
      fontFamily: "'Outfit', sans-serif"
    },
    contact: {
      whatsapp: '+51987654321',
      phone: '(01) 456-7890',
      address: 'Av. Dos de Mayo 1420, San Isidro',
      district: 'Lima, Perú',
      openingHours: 'Mar - Dom: 12:30 pm a 11:00 pm',
      instagram: '@brasabun.pe',
      wifi: 'BrasaBun_Invitados / bun2026'
    },
    categories: [
      { id: 'hamburguesas', name: 'Hamburguesas', iconName: 'Flame', description: 'Carne 100% Angus smash al carbón' },
      { id: 'combos', name: 'Combos', iconName: 'Sparkles', description: 'Incluyen papas artesanales y bebida helada' },
      { id: 'bebidas', name: 'Bebidas', iconName: 'Beer', description: 'Gaseosas, chichas y cervezas artesanales' },
      { id: 'postres', name: 'Postres', iconName: 'IceCream', description: 'Dulzuras hechas en casa' }
    ],
    dishes: [
      {
        id: 'bb-1',
        name: 'Double Smash',
        category: 'hamburguesas',
        description: 'Doble carne angus smash, queso cheddar americano fundido, cebolla caramelizada al vino y salsa secreta de la casa en pan brioche artesanal tostado con mantequilla.',
        price: 28.90,
        image: '/images/dishes/double-smash.png',
        badge: '🔥 Más pedido',
        popular: true,
        calories: '820 kcal',
        prepTime: '10-12 min',
        ingredients: ['Doble Angus 180g', 'Cheddar Americano', 'Cebolla Caramelizada', 'Salsa de la Casa', 'Pan Brioche'],
        allergens: ['Lácteos', 'Gluten', 'Huevo']
      },
      {
        id: 'bb-2',
        name: 'Cheese Burger',
        category: 'hamburguesas',
        description: 'Carne jugosa a la plancha, doble queso cheddar fundido, pepinillos encurtidos en casa, salsa kétchup artesanal y mostaza Dijon en pan brioche.',
        price: 24.90,
        image: '/images/dishes/cheese-burger.png',
        badge: 'Favorito',
        popular: true,
        calories: '710 kcal',
        prepTime: '8-10 min',
        ingredients: ['Carne Angus 150g', 'Doble Cheddar', 'Pepinillos Dulces', 'Kétchup Clásico', 'Pan Brioche'],
        allergens: ['Lácteos', 'Gluten']
      },
      {
        id: 'bb-3',
        name: 'Bacon Melt',
        category: 'hamburguesas',
        description: 'Doble carne crujiente, láminas de tocino ahumado glaseado en maple, queso suizo derretido, cebolla crispy y alioli de ajo asado.',
        price: 26.90,
        image: '/images/dishes/bacon-melt.png',
        badge: 'Recomendado',
        popular: true,
        calories: '890 kcal',
        prepTime: '10-14 min',
        ingredients: ['Doble Carne Smash', 'Tocino Ahumado Maple', 'Queso Suizo', 'Cebolla Crispy', 'Alioli de Ajo'],
        allergens: ['Lácteos', 'Gluten', 'Huevo']
      },
      {
        id: 'bb-4',
        name: 'Classic Smash',
        category: 'hamburguesas',
        description: 'El clásico perfeccionado: medallón de carne aplastada con bordes super crocantes, cebolla blanca en juliana cocida en la misma grasa, cheddar y salsa especial.',
        price: 22.90,
        image: '/images/dishes/classic-smash.png',
        calories: '650 kcal',
        prepTime: '8-10 min',
        ingredients: ['Carne Smash 120g', 'Cheddar', 'Cebolla Griddled', 'Salsa Especial'],
        allergens: ['Lácteos', 'Gluten']
      },
      {
        id: 'bb-5',
        name: 'Crispy Chicken',
        category: 'hamburguesas',
        description: 'Pechuga de pollo marinada en suero de mantequilla y empanizada al estilo Nashville, lechuga romana fresca, pepinillos y mayonesa spicy.',
        price: 23.90,
        image: '/images/dishes/crispy-chicken.png',
        badge: 'Crujiente',
        calories: '760 kcal',
        prepTime: '12-15 min',
        ingredients: ['Pollo Crispy Nashville', 'Lechuga Romana', 'Pepinillos Encurtidos', 'Mayonesa Spicy'],
        allergens: ['Gluten', 'Huevo']
      },
      {
        id: 'bb-6',
        name: 'BBQ Burger',
        category: 'hamburguesas',
        description: 'Carne smash, aros de cebolla crocantes, abundante salsa BBQ ahumada con un toque de cerveza negra, queso cheddar y tocino crocante.',
        price: 25.90,
        image: '/images/dishes/bbq-burger.png',
        calories: '840 kcal',
        prepTime: '10-12 min',
        ingredients: ['Carne Smash', 'Aros de Cebolla', 'Salsa BBQ Negra', 'Cheddar', 'Tocino'],
        allergens: ['Lácteos', 'Gluten']
      },
      {
        id: 'bb-7',
        name: 'Combo Brasa Duo',
        category: 'combos',
        description: 'Tu Double Smash favorita acompañada de papas rústicas onduladas sazonadas con sal de mar y una bebida helada a elección.',
        price: 36.90,
        image: '/images/dishes/combo-smash.webp',
        badge: '🔥 Combo Estrella',
        popular: true,
        calories: '1150 kcal',
        prepTime: '12-15 min',
        ingredients: ['Double Smash', 'Papas Onduladas', 'Bebida 500ml'],
        allergens: ['Lácteos', 'Gluten']
      },
      {
        id: 'bb-8',
        name: 'Chicha Morada Artesanal',
        category: 'bebidas',
        description: 'Hervida lentamente con maíz morado de los Andes, piña criolla, membrillo, manzana, canela de palo, clavo de olor y toque de limón sutil recién exprimido.',
        price: 9.50,
        image: '/images/dishes/chicha-morada.webp',
        badge: '100% Natural',
        calories: '140 kcal',
        prepTime: '2 min',
        ingredients: ['Maíz Morado', 'Piña', 'Membrillo', 'Canela y Clavo', 'Limón Sutil'],
        allergens: []
      },
      {
        id: 'bb-9',
        name: 'Volcán de Chocolate Fondant',
        category: 'postres',
        description: 'Bizcocho tibio de cacao peruano al 70% con corazón fundido de chocolate líquido, servido con una bola de helado artesanal de vainilla bourbon y frambuesas.',
        price: 18.50,
        image: '/images/dishes/volcan-chocolate.webp',
        badge: 'Gourmet',
        calories: '540 kcal',
        prepTime: '6-8 min',
        ingredients: ['Cacao 70%', 'Mantequilla', 'Huevos', 'Helado Vainilla', 'Frambuesas'],
        allergens: ['Lácteos', 'Gluten', 'Huevo']
      }
    ]
  },
  {
    id: 'marina-cevicheria',
    name: 'MARINA CEVICHERÍA',
    slug: 'marina-cevicheria',
    tagline: 'PESCA DEL DÍA & TRADICIÓN',
    logo: '/images/dishes/ceviche-clasico.webp',
    theme: {
      primaryColor: '#0EA5E9',      // Sky Ocean Blue
      primaryGlow: 'rgba(14, 165, 233, 0.45)',
      accentColor: '#F59E0B',
      bgDark: '#0A1118',
      cardBg: '#F0F7FA',
      textLight: '#F0F9FF',
      fontFamily: "'Outfit', sans-serif"
    },
    contact: {
      whatsapp: '+51998877665',
      phone: '(01) 221-3344',
      address: 'Malecón de la Reserva 715, Miraflores',
      district: 'Lima, Perú',
      openingHours: 'Lun - Dom: 11:30 am a 5:30 pm',
      instagram: '@marinacevicheria.pe',
      wifi: 'Marina_Guest / cebiche2026'
    },
    categories: [
      { id: 'ceviches', name: 'Ceviches', iconName: 'Fish', description: 'Pescado fresco del día y leche de tigre vibrante' },
      { id: 'criollos', name: 'Criollos & Wok', iconName: 'Flame', description: 'Platos calientes con sabor a tradición' },
      { id: 'bebidas', name: 'Bebidas', iconName: 'Beer', description: 'Chicha, chilcanos y cervezas' }
    ],
    dishes: [
      {
        id: 'mc-1',
        name: 'Ceviche Clásico Mixto',
        category: 'ceviches',
        description: 'Cubos de corvina fresca y mariscos seleccionados curados al instante con jugo de limón sutil, ají limo, cebolla roja pluma, camote glaseado y choclo tierno.',
        price: 38.90,
        image: '/images/dishes/ceviche-clasico.webp',
        badge: '🔥 Especialidad Marina',
        popular: true,
        calories: '420 kcal',
        prepTime: '6-8 min',
        spicyLevel: 2,
        ingredients: ['Corvina Fresca', 'Langostinos', 'Calamar', 'Leche de Tigre', 'Camote Glaseado', 'Choclo'],
        allergens: ['Pescado', 'Mariscos']
      },
      {
        id: 'mc-2',
        name: 'Lomo Saltado Clásico',
        category: 'criollos',
        description: 'Lomo fino tierno salteado al fuego vivo de wok con cebollas crujientes, tomates maduros, ají amarillo y cilantro fresco, acompañado de papas doradas y arroz con choclo.',
        price: 39.90,
        image: '/images/dishes/lomo-saltado.webp',
        badge: 'Favorito Criollo',
        popular: true,
        calories: '780 kcal',
        prepTime: '10-12 min',
        ingredients: ['Lomo Fino Angus', 'Cebolla Roja', 'Tomate', 'Sillao & Vinagre', 'Papas Amarillas', 'Arroz'],
        allergens: ['Soya', 'Gluten']
      },
      {
        id: 'mc-3',
        name: 'Chicha Morada Clásica',
        category: 'bebidas',
        description: 'Jarra o vaso individual de chicha de maíz morado con frutas y especias.',
        price: 9.00,
        image: '/images/dishes/chicha-morada.webp',
        calories: '140 kcal',
        prepTime: '2 min',
        ingredients: ['Maíz Morado', 'Frutas', 'Limón'],
        allergens: []
      }
    ]
  },
  {
    id: 'brasas-criollas',
    name: 'POLLERÍA DON BRASA',
    slug: 'don-brasa',
    tagline: 'AL CARBÓN DE LEÑA & SABOR PERUANO',
    logo: '/images/dishes/pollo-brasa.webp',
    theme: {
      primaryColor: '#F97316',      // Fire Orange
      primaryGlow: 'rgba(249, 115, 22, 0.45)',
      accentColor: '#EAB308',
      bgDark: '#120E0A',
      cardBg: '#FAF5EE',
      textLight: '#FEF3C7',
      fontFamily: "'Outfit', sans-serif"
    },
    contact: {
      whatsapp: '+51912345678',
      phone: '(01) 333-2211',
      address: 'Av. La Marina 2340, San Miguel',
      district: 'Lima, Perú',
      openingHours: 'Todos los días: 12:00 pm a 11:30 pm',
      instagram: '@donbrasa.pe',
      wifi: 'DonBrasa_WiFi / pollocrocante'
    },
    categories: [
      { id: 'pollos', name: 'Pollos a la Brasa', iconName: 'Flame', description: 'Horneados al carbón con leña de algarrobo' },
      { id: 'criollos', name: 'Platos Criollos', iconName: 'Utensils', description: 'Lomo saltado y delicias al wok' },
      { id: 'bebidas', name: 'Bebidas', iconName: 'Beer', description: 'Chicha morada, gaseosas e infusiones' }
    ],
    dishes: [
      {
        id: 'db-1',
        name: '1/4 Pollo a la Brasa Clásico',
        category: 'pollos',
        description: 'Pierna o pechuga macerada en nuestra fórmula secreta de 12 especias peruanas, horneado lentamente al carbón. Servido con papas fritas rústicas, ensalada fresca y cremas de la casa.',
        price: 24.50,
        image: '/images/dishes/pollo-brasa.webp',
        badge: '🔥 Receta Tradicional',
        popular: true,
        calories: '850 kcal',
        prepTime: '5-8 min',
        ingredients: ['1/4 Pollo Don Brasa', 'Papas Rústicas', 'Ensalada Fresca', 'Ají Pollero & Mayonesa'],
        allergens: ['Huevo', 'Mostaza']
      },
      {
        id: 'db-2',
        name: 'Lomo Saltado Don Brasa',
        category: 'criollos',
        description: 'Tiras de lomo salteadas con ají amarillo, cebolla y tomate servido con papas fritas y arroz blanco.',
        price: 36.90,
        image: '/images/dishes/lomo-saltado.webp',
        badge: 'Wok Fuego',
        calories: '780 kcal',
        prepTime: '10 min',
        ingredients: ['Lomo Fino', 'Cebolla', 'Tomate', 'Papas', 'Arroz'],
        allergens: ['Soya']
      }
    ]
  }
];

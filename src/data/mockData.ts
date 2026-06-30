import { MenuItem, Review } from "@/types";

export const MOCK_MENU_ITEMS: MenuItem[] = [
  // --- BREADS & SOUPS ---
  {
    id: "sp1",
    name: "Cream of Tomato",
    description: "Smooth, velvety tomato soup with a hint of cream & Bread Croutons.",
    price: 149,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: true,
    isAvailable: true,
    rating: 4.6
  },
  {
    id: "sp2",
    name: "Cream of Spinach",
    description: "Fresh spinach purée blended with cream for a rich, earthy flavour.",
    price: 149,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: true,
    isAvailable: true,
    rating: 4.5
  },
  {
    id: "sp3",
    name: "Cream of Chicken",
    description: "Tender chicken in a creamy, comforting broth.",
    price: 149,
    image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: false,
    isAvailable: true,
    rating: 4.7
  },
  {
    id: "sp4",
    name: "Hot & Sour Soup (Veg)",
    description: "A perfect balance of spicy, tangy, and savoury flavours with fresh vegetables.",
    price: 129,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: true,
    isAvailable: true,
    rating: 4.4
  },
  {
    id: "sp5",
    name: "Hot & Sour Soup (Chicken)",
    description: "A perfect balance of spicy, tangy, and savoury flavours with shredded chicken.",
    price: 139,
    image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: false,
    isAvailable: true,
    rating: 4.5
  },
  {
    id: "sp6",
    name: "Manchow Soup (Veg)",
    description: "Spicy Indo-Chinese soup with vegetables and crispy noodles.",
    price: 129,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: true,
    isAvailable: true,
    rating: 4.7
  },
  {
    id: "sp7",
    name: "Manchow Soup (Chicken)",
    description: "Spicy Indo-Chinese soup with chicken and crispy noodles.",
    price: 139,
    image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: false,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "sp8",
    name: "Sweet Corn Soup (Veg)",
    description: "Light and creamy soup with sweet corn kernels.",
    price: 129,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: true,
    isAvailable: true,
    rating: 4.5
  },
  {
    id: "sp9",
    name: "Sweet Corn Soup (Chicken)",
    description: "Light and creamy soup with sweet corn kernels and tender chicken.",
    price: 139,
    image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: false,
    isAvailable: true,
    rating: 4.6
  },
  {
    id: "sp10",
    name: "Lemon Coriander Soup (Veg)",
    description: "Refreshing clear soup infused with lemon and fresh coriander.",
    price: 129,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: true,
    isAvailable: true,
    rating: 4.6
  },
  {
    id: "sp11",
    name: "Lemon Coriander Soup (Chicken)",
    description: "Refreshing clear soup infused with lemon, fresh coriander and chicken.",
    price: 139,
    image: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80",
    category: "Soups",
    isVeg: false,
    isAvailable: true,
    rating: 4.7
  },

  // --- BEVERAGES ---
  {
    id: "bv1",
    name: "Key Lime Pie Mojito",
    description: "Mojito with a creamy lime pie-inspired twist.",
    price: 199,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "bv2",
    name: "Saudi Champagne",
    description: "Sparkling apple juice with fresh fruit chunks and mint.",
    price: 199,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.9
  },
  {
    id: "bv3",
    name: "Guava Margherita",
    description: "Sweet guava with a tangy, spicy rim for a tropical punch.",
    price: 179,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.7
  },
  {
    id: "bv4",
    name: "Virgin Pinacolada",
    description: "Tropical pineapple and coconut fusion served ice-cold.",
    price: 179,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.6
  },
  {
    id: "bv5",
    name: "Litchi Delight",
    description: "Sweet lychee nectar blended for a smooth, chilled treat.",
    price: 179,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.5
  },
  {
    id: "bv6",
    name: "Aroma Special Shake",
    description: "Signature rich blend with a surprise mix of exotic flavors.",
    price: 179,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.9,
    featured: true
  },
  {
    id: "bv7",
    name: "Biscoff Milkshake",
    description: "Creamy shake with the warm, caramelized crunch of Biscoff biscuits.",
    price: 179,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "bv8",
    name: "French Vanilla Shake",
    description: "Smooth, creamy vanilla indulgence with a classic rich flavor.",
    price: 229,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.7
  },
  {
    id: "bv9",
    name: "Cold Coffee",
    description: "Icy, frothy coffee with a creamy sweetness.",
    price: 189,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "bv10",
    name: "Lassi",
    description: "Thick, chilled traditional yogurt drink (Available in Mango, Rose, Strawberry, or Punjabi style).",
    price: 99,
    image: "https://images.unsplash.com/photo-1481931098730-318b6f776db0?auto=format&fit=crop&w=600&q=80",
    category: "Beverages",
    isVeg: true,
    isAvailable: true,
    rating: 4.5
  },

  // --- BREAKFAST ---
  {
    id: "bk1",
    name: "Masala Dosa",
    description: "Flavourful spiced potato filling wrapped in a crispy golden dosa, served with chutney & sambar.",
    price: 99,
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80",
    category: "Breakfast",
    isVeg: true,
    isAvailable: true,
    rating: 4.7
  },
  {
    id: "bk2",
    name: "Chola Batura",
    description: "Puffy golden fried bread served with spicy and robust chickpea curry.",
    price: 99,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    category: "Breakfast",
    isVeg: true,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "bk3",
    name: "Idli + Vada Combo (3 Pcs)",
    description: "Steamed fluffy rice cakes and crispy lentil donuts served with side chutneys and hot sambar.",
    price: 99,
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80",
    category: "Breakfast",
    isVeg: true,
    isAvailable: true,
    rating: 4.6
  },
  {
    id: "bk4",
    name: "French Toast with Maple Syrup",
    description: "Soft, golden custard-soaked bread toast drizzled with pure maple syrup.",
    price: 99,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80",
    category: "Breakfast",
    isVeg: true,
    isAvailable: true,
    rating: 4.5
  },

  // --- EVENING SNACKS ---
  {
    id: "sn1",
    name: "Basket Chaat",
    description: "Edible crispy basket filled with potatoes, sweetened curd, tangy chutneys, and sev.",
    price: 129,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    category: "Evening Snacks",
    isVeg: true,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "sn2",
    name: "Pav Bhaji",
    description: "Butter-toasted soft pav bread buns served with a rich, spiced mashed vegetable curry.",
    price: 129,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    category: "Evening Snacks",
    isVeg: true,
    isAvailable: true,
    rating: 4.7
  },
  {
    id: "sn3",
    name: "Spicy Tandoori Chicken Sandwich",
    description: "Tender roasted chicken chunks infused with smoky tandoori spices and mint mayo.",
    price: 149,
    image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&w=600&q=80",
    category: "Evening Snacks",
    isVeg: false,
    isAvailable: true,
    rating: 4.6
  },
  {
    id: "sn4",
    name: "Grilled Chicken Cheese Melt Burger",
    description: "Succulent grilled chicken patty topped with a thick blanket of melted cheddar cheese.",
    price: 149,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    category: "Evening Snacks",
    isVeg: false,
    isAvailable: true,
    rating: 4.8
  },

  // --- TANDOORI STARTERS ---
  {
    id: "ts1",
    name: "Tandoori Chicken Tikka",
    description: "Juicy boneless chicken chunks marinated in mustard oil, yogurt, and spices, grilled smoky.",
    price: 299,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    category: "Tandoori Starters",
    isVeg: false,
    isAvailable: true,
    rating: 4.8,
    featured: true
  },
  {
    id: "ts2",
    name: "Mutton Gulaoti Kebab",
    description: "Skewered minced mutton blended with royal spices, slow-grilled to a melt-in-the-mouth perfection.",
    price: 399,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    category: "Tandoori Starters",
    isVeg: false,
    isAvailable: true,
    rating: 4.9,
    featured: true
  },
  {
    id: "ts3",
    name: "Stuffed Tangri Kebab",
    description: "Royal tangri chicken drumsticks packed with aromatic spiced minced mutton, roasted in the clay oven.",
    price: 349,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    category: "Tandoori Starters",
    isVeg: false,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "ts4",
    name: "Murgh Banjaara Kebab",
    description: "Rustic bone-in chicken thighs roasted with yogurt and freshly crushed black pepper spices.",
    price: 309,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    category: "Tandoori Starters",
    isVeg: false,
    isAvailable: true,
    rating: 4.6
  },

  // --- CHINESE STARTERS ---
  {
    id: "cs1",
    name: "Chilly Chicken",
    description: "Juicy chicken bits tossed with fiery green chillies, capsicum, onions, and dark soy glaze.",
    price: 289,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80",
    category: "Chinese Starters",
    isVeg: false,
    isAvailable: true,
    rating: 4.8,
    featured: true
  },
  {
    id: "cs2",
    name: "Paneer Chilly",
    description: "Cottage cheese cubes stir-fried with bell peppers, hot garlic sauce, and Chinese greens.",
    price: 269,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80",
    category: "Chinese Starters",
    isVeg: true,
    isAvailable: true,
    rating: 4.7
  },
  {
    id: "cs3",
    name: "Drums of Heaven (8 Pcs.)",
    description: "Crispy batter-fried chicken lollipops glazed in a sweet-spicy garlic chili reduction.",
    price: 329,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80",
    category: "Chinese Starters",
    isVeg: false,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "cs4",
    name: "Butter Garlic Prawn",
    description: "Fresh ocean prawns stir-fried in rich butter, roasted garlic bits, and fresh herbs.",
    price: 329,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80",
    category: "Chinese Starters",
    isVeg: false,
    isAvailable: true,
    rating: 4.7
  },

  // --- INDIAN MAIN COURSE ---
  {
    id: "mc1",
    name: "Butter Chicken",
    description: "Rich, creamy Mughlai-style chicken tikka simmered in a velvety tomato-butter gravy.",
    price: 349,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80",
    category: "Indian Main Course",
    isVeg: false,
    isAvailable: true,
    rating: 4.9,
    featured: true
  },
  {
    id: "mc2",
    name: "Mutton Roganjosh",
    description: "Kashmiri-style tender mutton slow-cooked in aromatic yogurt-based red curry sauce.",
    price: 429,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80",
    category: "Indian Main Course",
    isVeg: false,
    isAvailable: true,
    rating: 4.8
  },
  {
    id: "mc3",
    name: "Kadhai Chicken",
    description: "Bone-in chicken slow-cooked with capscium, roasted onions, and freshly crushed kadhai spices.",
    price: 289,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80",
    category: "Indian Main Course",
    isVeg: false,
    isAvailable: true,
    rating: 4.6
  },
  {
    id: "mc4",
    name: "Rara Mutton",
    description: "Succulent cubes of mutton slow-cooked in a robust, heavily spiced minced meat gravy.",
    price: 399,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80",
    category: "Indian Main Course",
    isVeg: false,
    isAvailable: true,
    rating: 4.8
  },

  // --- ACCOMPANIMENTS ---
  {
    id: "ac1",
    name: "Pineapple Raita",
    description: "Sweet and tangy refreshing pineapple chunks mixed in spiced whipped yogurt.",
    price: 129,
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc9?auto=format&fit=crop&w=600&q=80",
    category: "Accompaniments",
    isVeg: true,
    isAvailable: true,
    rating: 4.5
  },
  {
    id: "ac2",
    name: "Loaded Fries",
    description: "Golden crispy potato fries topped with signature rich liquid cheese and warm spices.",
    price: 99,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
    category: "Accompaniments",
    isVeg: true,
    isAvailable: true,
    rating: 4.7
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    guestName: "Ananya Sen",
    rating: 5,
    comment: "The Butter Chicken at Aroma Multicuisine was absolutely mind-blowing. The atmosphere screams luxury and the service was impeccable.",
    date: "2026-06-25"
  },
  {
    id: "r2",
    guestName: "Rohan Mehra",
    rating: 5,
    comment: "An extraordinary culinary journey. The Mutton Seeking Kebab sets a new standard, and the hospitality is top-notch.",
    date: "2026-06-20"
  },
  {
    id: "r3",
    guestName: "Marcus Sterling",
    rating: 5,
    comment: "Undoubtedly the finest multicuisine restaurant in town. The beverages and starters are a work of art. The ambient lighting and premium design make it incredibly cozy yet opulent.",
    date: "2026-06-18"
  }
];

export const TIME_SLOTS = [
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00"
];

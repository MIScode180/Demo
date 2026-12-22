export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  vegetarian: boolean;
  signature?: boolean;
};

export type MenuCategory = {
  id: string;
  name: string;
  number: string;
  description: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "hot-coffee",
    name: "Hot Coffee",
    number: "01",
    description: "Comfort in every warm, aromatic cup.",
    items: [
      {
        id: "espresso",
        name: "Espresso",
        description: "A rich, concentrated shot of freshly ground espresso.",
        price: 120,
        vegetarian: true,
      },
      {
        id: "americano",
        name: "Americano",
        description: "Espresso and hot water with a clean, bold finish.",
        price: 150,
        vegetarian: true,
      },
      {
        id: "cappuccino",
        name: "Cappuccino",
        description: "Espresso, steamed milk and a thick layer of silky foam.",
        price: 190,
        vegetarian: true,
      },
      {
        id: "latte",
        name: "Café Latte",
        description: "Smooth espresso blended with creamy steamed milk.",
        price: 210,
        vegetarian: true,
      },
      {
        id: "mocha",
        name: "Belgian Mocha",
        description: "Espresso, rich chocolate and velvety steamed milk.",
        price: 250,
        vegetarian: true,
        signature: true,
      },
      {
        id: "caramel-latte",
        name: "Caramel Latte",
        description: "Buttery caramel, espresso and creamy milk.",
        price: 240,
        vegetarian: true,
        signature: true,
      },
      {
        id: "flat-white",
        name: "Flat White",
        description: "Double espresso with fine, silky microfoam.",
        price: 220,
        vegetarian: true,
      },
      {
        id: "filter-coffee",
        name: "South Indian Filter Coffee",
        description: "Traditional filter coffee served with hot milk.",
        price: 130,
        vegetarian: true,
      },
    ],
  },
  {
    id: "cold-coffee",
    name: "Cold Coffee",
    number: "02",
    description: "Chilled brews for slow, sunny afternoons.",
    items: [
      {
        id: "iced-americano",
        name: "Iced Americano",
        description: "Bold espresso poured over chilled water and ice.",
        price: 170,
        vegetarian: true,
      },
      {
        id: "iced-latte",
        name: "Iced Latte",
        description: "Espresso and chilled milk served over ice.",
        price: 220,
        vegetarian: true,
      },
      {
        id: "cold-brew",
        name: "Signature Cold Brew",
        description: "Slow-steeped coffee with a smooth, mellow finish.",
        price: 240,
        vegetarian: true,
        signature: true,
      },
      {
        id: "hazelnut",
        name: "Hazelnut Iced Coffee",
        description: "Chilled coffee with roasted hazelnut and milk.",
        price: 260,
        vegetarian: true,
      },
      {
        id: "frappe",
        name: "Chocolate Frappe",
        description: "Blended coffee, chocolate and ice.",
        price: 280,
        vegetarian: true,
        signature: true,
      },
      {
        id: "vanilla",
        name: "Vanilla Cream Coffee",
        description: "Cold coffee with vanilla and a creamy finish.",
        price: 250,
        vegetarian: true,
      },
    ],
  },
  {
    id: "signature",
    name: "House Specials",
    number: "03",
    description: "Our signature creations, made with a little extra love.",
    items: [
      {
        id: "bonds-blend",
        name: "Bonds House Blend",
        description: "Our signature espresso with caramel and milk.",
        price: 270,
        vegetarian: true,
        signature: true,
      },
      {
        id: "cinnamon-cloud",
        name: "Cinnamon Cloud",
        description: "Warm cinnamon, espresso and creamy vanilla foam.",
        price: 260,
        vegetarian: true,
        signature: true,
      },
      {
        id: "salted-caramel",
        name: "Salted Caramel Cold Brew",
        description: "Cold brew topped with salted caramel cream.",
        price: 290,
        vegetarian: true,
        signature: true,
      },
      {
        id: "hot-chocolate",
        name: "Classic Hot Chocolate",
        description: "Rich melted chocolate and steamed milk.",
        price: 220,
        vegetarian: true,
      },
    ],
  },
  {
    id: "bakery",
    name: "Bakery",
    number: "04",
    description: "Freshly baked favourites to pair with your coffee.",
    items: [
      {
        id: "croissant",
        name: "Butter Croissant",
        description: "Flaky, golden layers of buttery pastry.",
        price: 160,
        vegetarian: true,
      },
      {
        id: "chocolate-croissant",
        name: "Chocolate Croissant",
        description: "Buttery pastry filled with dark chocolate.",
        price: 190,
        vegetarian: true,
      },
      {
        id: "brownie",
        name: "Fudgy Brownie",
        description: "Dense chocolate brownie with a crackled top.",
        price: 170,
        vegetarian: true,
        signature: true,
      },
      {
        id: "cheesecake",
        name: "Classic Cheesecake",
        description: "Creamy cheesecake on a biscuit base.",
        price: 260,
        vegetarian: true,
      },
      {
        id: "banana-bread",
        name: "Banana Bread",
        description: "Soft banana loaf with toasted walnuts.",
        price: 150,
        vegetarian: true,
      },
      {
        id: "cookie",
        name: "Chocolate Chip Cookie",
        description: "A soft-centred cookie with dark chocolate chunks.",
        price: 110,
        vegetarian: true,
      },
    ],
  },
  {
    id: "light-bites",
    name: "Light Bites",
    number: "05",
    description: "Something savoury to enjoy between sips.",
    items: [
      {
        id: "grilled-cheese",
        name: "Grilled Cheese Sandwich",
        description: "Golden sourdough with melted cheese.",
        price: 230,
        vegetarian: true,
      },
      {
        id: "pesto-sandwich",
        name: "Pesto & Tomato Sandwich",
        description: "Basil pesto, fresh tomato and mozzarella.",
        price: 260,
        vegetarian: true,
        signature: true,
      },
      {
        id: "garlic-bread",
        name: "Cheesy Garlic Bread",
        description: "Toasted bread with garlic butter and melted cheese.",
        price: 180,
        vegetarian: true,
      },
      {
        id: "avocado-toast",
        name: "Avocado Toast",
        description: "Smashed avocado, sourdough and seasoning.",
        price: 290,
        vegetarian: true,
      },
      {
        id: "fries",
        name: "Seasoned Fries",
        description: "Crispy golden fries with house seasoning.",
        price: 150,
        vegetarian: true,
      },
    ],
  },
  {
    id: "tea",
    name: "Tea & More",
    number: "06",
    description: "For the moments when coffee isn't the only answer.",
    items: [
      {
        id: "masala-chai",
        name: "Masala Chai",
        description: "Black tea brewed with milk and aromatic spices.",
        price: 120,
        vegetarian: true,
      },
      {
        id: "green-tea",
        name: "Green Tea",
        description: "Light, refreshing green tea.",
        price: 110,
        vegetarian: true,
      },
      {
        id: "lemon-tea",
        name: "Lemon Iced Tea",
        description: "Chilled black tea with fresh lemon.",
        price: 160,
        vegetarian: true,
      },
      {
        id: "matcha",
        name: "Matcha Latte",
        description: "Earthy matcha whisked with creamy milk.",
        price: 260,
        vegetarian: true,
        signature: true,
      },
    ],
  },
];
export const LOGO_PRESETS = [
  { id: "logo-default", label: "Phsar Market", src: "assets/logo/phsar-logo-default.svg" },
  { id: "logo-coffee", label: "Phsar Café", src: "assets/logo/phsar-logo-coffee.svg" },
  { id: "logo-mart", label: "Phsar Mart", src: "assets/logo/phsar-logo-mart.svg" },
  { id: "logo-bakery", label: "Phsar Bakery", src: "assets/logo/phsar-logo-bakery.svg" },
];

export const CATEGORY_IMAGE_PRESETS = [
  { id: "beverages", label: "Beverages", src: "assets/categories/beverages.svg" },
  { id: "bakery", label: "Bakery", src: "assets/categories/bakery.svg" },
  { id: "snacks", label: "Snacks", src: "assets/categories/snacks.svg" },
  { id: "dairy", label: "Dairy", src: "assets/categories/dairy.svg" },
  { id: "produce", label: "Produce", src: "assets/categories/produce.svg" },
  { id: "household", label: "Household", src: "assets/categories/household.svg" },
  { id: "coffee-beans", label: "Coffee", src: "assets/categories/coffee-beans.svg" },
  { id: "desserts", label: "Desserts", src: "assets/categories/desserts.svg" },
];

export const DISPLAY_STYLES = [
  {
    id: "dropdown",
    label: "Dropdown",
    description: "Compact selector for high-SKU counters and small screens.",
  },
  {
    id: "image-custom",
    label: "Image Custom",
    description: "Visual image tiles for fast tap recognition at checkout.",
  },
  {
    id: "list",
    label: "List",
    description: "Structured scannable rows with instant item counts.",
  },
];

export function createInitialState() {
  return {
    shop: {
      name: "Phsar Fresh & Café",
      tagline: "BKK1 Flagship • Phnom Penh",
      logo: "assets/logo/phsar-logo-default.svg",
      currency: "USD / KHR",
    },
    displayStyle: "image-custom",
    categories: [
      {
        id: "cat-beverages",
        name: "Beverages",
        image: "assets/categories/beverages.svg",
        subcategories: [
          { id: "sub-iced-tea", name: "Iced Tea" },
          { id: "sub-smoothies", name: "Smoothies" },
          { id: "sub-soft-drinks", name: "Soft Drinks" },
        ],
      },
      {
        id: "cat-coffee",
        name: "Specialty Coffee",
        image: "assets/categories/coffee-beans.svg",
        subcategories: [
          { id: "sub-espresso", name: "Espresso" },
          { id: "sub-iced-latte", name: "Iced Latte" },
          { id: "sub-pour-over", name: "Pour Over" },
        ],
      },
      {
        id: "cat-bakery",
        name: "Fresh Bakery",
        image: "assets/categories/bakery.svg",
        subcategories: [
          { id: "sub-croissants", name: "Croissants" },
          { id: "sub-sourdough", name: "Sourdough" },
          { id: "sub-buns", name: "Savory Buns" },
        ],
      },
      {
        id: "cat-snacks",
        name: "Snacks & Pantry",
        image: "assets/categories/snacks.svg",
        subcategories: [
          { id: "sub-chips", name: "Chips & Crackers" },
          { id: "sub-nuts", name: "Roasted Nuts" },
        ],
      },
      {
        id: "cat-produce",
        name: "Fresh Produce",
        image: "assets/categories/produce.svg",
        subcategories: [
          { id: "sub-fruits", name: "Seasonal Fruits" },
          { id: "sub-greens", name: "Leafy Greens" },
        ],
      },
      {
        id: "cat-desserts",
        name: "Pastries & Sweets",
        image: "assets/categories/desserts.svg",
        subcategories: [
          { id: "sub-cakes", name: "Slice Cakes" },
          { id: "sub-pudding", name: "Custard & Pudding" },
        ],
      },
    ],
  };
}

export const SAMPLE_PRODUCTS = [
  { name: "Iced Lemon Tea", price: "$2.25", categoryId: "cat-beverages", subcategory: "Iced Tea" },
  { name: "Mango Passion Smoothie", price: "$3.50", categoryId: "cat-beverages", subcategory: "Smoothies" },
  { name: "Sparkling Yuzu", price: "$2.00", categoryId: "cat-beverages", subcategory: "Soft Drinks" },
  { name: "Phsar Iced Latte", price: "$2.80", categoryId: "cat-coffee", subcategory: "Iced Latte" },
  { name: "Double Espresso", price: "$2.10", categoryId: "cat-coffee", subcategory: "Espresso" },
  { name: "Mondulkiri Pour Over", price: "$3.75", categoryId: "cat-coffee", subcategory: "Pour Over" },
  { name: "Butter Croissant", price: "$2.40", categoryId: "cat-bakery", subcategory: "Croissants" },
  { name: "Country Sourdough", price: "$4.50", categoryId: "cat-bakery", subcategory: "Sourdough" },
  { name: "Garlic Cream Bun", price: "$2.20", categoryId: "cat-bakery", subcategory: "Savory Buns" },
  { name: "Sea Salt Cassava Chips", price: "$1.80", categoryId: "cat-snacks", subcategory: "Chips & Crackers" },
  { name: "Kampot Cashews", price: "$4.90", categoryId: "cat-snacks", subcategory: "Roasted Nuts" },
  { name: "Sweet Mango Pack", price: "$3.20", categoryId: "cat-produce", subcategory: "Seasonal Fruits" },
  { name: "Organic Bok Choy", price: "$1.50", categoryId: "cat-produce", subcategory: "Leafy Greens" },
  { name: "Pandan Layer Cake", price: "$3.60", categoryId: "cat-desserts", subcategory: "Slice Cakes" },
  { name: "Palm Sugar Flan", price: "$2.90", categoryId: "cat-desserts", subcategory: "Custard & Pudding" },
];

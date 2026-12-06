/*
 * ─────────────────────────────────────────────────────────────
 *  MENU DATA — this is the only file you need to edit.
 * ─────────────────────────────────────────────────────────────
 *  The items below are SAMPLE placeholders. Replace them with the
 *  real dishes, descriptions and prices from the restaurant.
 *
 *  Item fields:
 *    name     (required)  dish name
 *    price    (required)  number, e.g. 12.5
 *    desc     (optional)  short description
 *    image    (optional)  image URL or path, e.g. "assets/img/burger.jpg"
 *    tags     (optional)  any of: "veg", "vegan", "spicy", "gf" (gluten free),
 *                         "new", "popular"
 *    soldOut  (optional)  true to show as unavailable
 */
window.RESTAURANT = {
  name: "Kalamaus",
  tagline: "Fresh food, made with love",
  currency: "€",            // shown before the price; change to "MAD", "$", "DH" …
  currencyAfter: false,     // true → "45 DH" instead of "€45"
  phone: "",                // e.g. "+212600000000" — enables the Call button
  whatsapp: "",             // e.g. "212600000000" (digits only) — enables "Send order"
  address: "",              // e.g. "12 Main Street, City"
  mapsUrl: "",              // Google Maps link
  instagram: "",            // e.g. "https://instagram.com/kalamaus"
  hours: "",                // e.g. "Every day · 12:00 – 23:30"
  heroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=70",
};

window.MENU = [
  {
    category: "Starters",
    icon: "🥗",
    items: [
      { name: "Sample Soup of the Day", price: 6, desc: "Ask your server about today's soup.", tags: ["veg"] },
      { name: "Sample Garden Salad", price: 8.5, desc: "Seasonal greens, tomato, cucumber, house vinaigrette.", tags: ["vegan", "gf"],
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=60" },
      { name: "Sample Crispy Wings", price: 9, desc: "Six wings, house hot sauce.", tags: ["spicy", "popular"] },
    ],
  },
  {
    category: "Mains",
    icon: "🍽️",
    items: [
      { name: "Sample Signature Burger", price: 14, desc: "Beef patty, cheddar, caramelised onion, brioche bun, fries.", tags: ["popular"],
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=60" },
      { name: "Sample Grilled Chicken", price: 13, desc: "Marinated chicken breast, herb rice, grilled vegetables.", tags: ["gf"] },
      { name: "Sample Veggie Pasta", price: 12, desc: "Penne, tomato & basil sauce, parmesan.", tags: ["veg", "new"],
        image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=600&q=60" },
      { name: "Sample Fish of the Day", price: 18, desc: "Market price fish, lemon butter, potatoes.", soldOut: true },
    ],
  },
  {
    category: "Desserts",
    icon: "🍰",
    items: [
      { name: "Sample Chocolate Fondant", price: 7, desc: "Warm centre, vanilla ice cream.", tags: ["veg", "popular"] },
      { name: "Sample Fruit Salad", price: 5.5, desc: "Fresh seasonal fruit.", tags: ["vegan", "gf"] },
    ],
  },
  {
    category: "Drinks",
    icon: "🥤",
    items: [
      { name: "Sample Fresh Orange Juice", price: 4, tags: ["vegan", "gf"] },
      { name: "Sample Mint Tea", price: 3, desc: "Served in a pot.", tags: ["vegan", "gf", "popular"] },
      { name: "Sample Espresso", price: 2.5, tags: ["vegan", "gf"] },
      { name: "Sample Soft Drink", price: 3, desc: "Cola, lemon or orange." },
    ],
  },
];

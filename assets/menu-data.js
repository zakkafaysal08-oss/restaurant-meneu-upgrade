/*
 * ─────────────────────────────────────────────────────────────
 *  MENU DATA — this is the only file you need to edit.
 * ─────────────────────────────────────────────────────────────
 *  Content taken from the restaurant's current public online menu.
 *
 *  Item fields:
 *    name     (required)  dish name
 *    price    (required)  number, e.g. 12.5
 *    desc     (optional)  short description
 *    image    (optional)  image URL or path
 *    tags     (optional)  any of: "veg", "vegan", "spicy", "gf" (gluten free),
 *                         "new", "popular"
 *    soldOut  (optional)  true to show as unavailable
 *
 *  NOTE: "whatsapp" below uses the restaurant's listed phone number;
 *  check that this number actually has WhatsApp.
 */
window.RESTAURANT = {
  "name": "Kalamus",
  "tagline": "Small town, Big flavor",
  "currency": "$",
  "currencyAfter": false,
  "phone": "+9613278566",
  "whatsapp": "9613278566",
  "address": "Seaside Road, Near Super market zahret El Qalamoun, Qalamoun, Lebanon",
  "mapsUrl": "https://www.google.com/maps?q=34.38747222587097,35.78467365074932",
  "instagram": "",
  "hours": "Open daily · 8:00 AM – 1:00 AM",
  "logo": "https://assets.hamsterpos.com/prodassets/company/shop/logos/7419198c-f0cf-4d26-9f98-4f4efc07f913_1779180951670.jpg",
  "heroImage": "https://assets.hamsterpos.com/prodassets/menu-assets/category/9e373aa4-1f4f-4f85-afb2-317630bd69e8_1782927256886"
};

window.MENU = [
  {
    "category": "Appetizers",
    "icon": "🍟",
    "items": [
      {
        "name": "Fries",
        "price": 4.0,
        "desc": "Hot fries basket served with ketchup",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/71e9bef5-6c9c-414b-9d7f-052c4f78f652_1781177122882"
      },
      {
        "name": "Cheese Fries",
        "price": 5.0,
        "desc": "Fries topped with a melted cheddar cheese sauce, served hot with a cocktail sauce",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/3a4d9e51-d1e5-448e-8aec-9c135f027622_1781177734429"
      },
      {
        "name": "Curly Fries",
        "price": 5.0,
        "desc": "Crunchy curly fries basket served with cocktail sauce",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/4358a110-6376-4883-b671-c7e35a404aef_1781177878101"
      },
      {
        "name": "Potato Wedges",
        "price": 4.5,
        "desc": "Crispy potato wedges basket served with cocktail sauce",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/e7c0b975-de78-438a-b031-1644edb1e76c_1781181012550"
      },
      {
        "name": "Cheese Nachos",
        "price": 6.0,
        "desc": "Cheese nacho basket topped with extra cheddar cheese sauce, served with cocktail sauce",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/dccd3cc7-4b46-4259-98ff-bfaf066a2c98_1781181049582"
      },
      {
        "name": "Chicken Nuggets",
        "price": 7.0,
        "desc": "8 pieces of chicken nuggets served with fries, coleslaw and ketchup"
      },
      {
        "name": "Chicken Crispy",
        "price": 8.0,
        "desc": "Served with fries, cocktail sauce & coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/0a39f4a2-f1da-4241-84c6-296e267f43a7_1781179381700.jpg"
      }
    ]
  },
  {
    "category": "Salads",
    "icon": "🥗",
    "items": [
      {
        "name": "Caesar Salad",
        "price": 7.0,
        "desc": "Iceberg lettuce, crunchy croutons with thyme, parmesan cheese, grilled chicken, served with the Classic Caesar dressing.",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/ef24c3c6-837e-4d07-a748-86b73ad04a42_1781181662675"
      },
      {
        "name": "Exotic Shrimp Salad",
        "price": 12.0,
        "desc": "Baby leaves dressed with a honey balsamic glaze topped with grilled shrimp, quinoa, strawberry, mango and pineapple",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/82b1b96a-62e4-4f9b-b2a6-b58bb8eccae3_1781181527082"
      },
      {
        "name": "Tuna Pasta Salad",
        "price": 7.0,
        "desc": "Iceberg lettuce dressed with a lemon mustard sauce topped with tuna, cherry tomatoes, corn, carrot, black olives, red cabbage penne pasta and red beans",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/5d09424c-d2f7-4dce-b072-d5cab0d3ec88_1781183586546"
      },
      {
        "name": "Greek Salad",
        "price": 7.0,
        "desc": "Iceberg lettuce dressed with the original greek lemon balsamic dressing topped with cucumbers, tomatoes and feta cheese",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/8bfa25d1-6699-46b1-9180-51af1a442c15_1781183788747"
      },
      {
        "name": "Crab Salad",
        "price": 7.0,
        "desc": "Crab, iceberg lettuce, cucumber, carrot, peanut, crab dressing.",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/d4157a99-e97c-422f-a984-5296ea62f23d_1781194193598"
      }
    ]
  },
  {
    "category": "Burgers",
    "icon": "🍔",
    "items": [
      {
        "name": "Cheese Burger",
        "price": 10.0,
        "desc": "Beef, lettuce, tomato, caramelized onions, pickles, cheddar cheese, special sauce. Served with fries, cocktail sauce & coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/4a502dcd-31c4-49e0-84cb-ecf27588f2dd_1781789528972"
      },
      {
        "name": "Mushroom Beef Burger",
        "price": 12.0,
        "desc": "Beef patty, caramelized onions, mozzarella cheese, parmesan cheese, served with our mushroom white sauce alongside a serving of fries and coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/b0821eaa-1c0c-4236-b28d-dcb1a2aa50da_1782983289438.jpg"
      },
      {
        "name": "Mushroom Chicken Burger",
        "price": 12.0,
        "desc": "Grilled chicken breast, caramelized onions, mozzarella cheese, parmesan cheese, served with our mushroom white sauce alongside a serving of fries and coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/6138a1ef-f7cd-47c9-a278-6aae1e00e611_1791565088693.jpg"
      },
      {
        "name": "Classic Beef Burger",
        "price": 9.0,
        "desc": "Beef, Lettuce, tomato, caramelized onions, pickles, special sauce. Served with fries, cocktail sauce & coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/3d92e472-9cc7-4156-aab6-a0682a66ce88_1781194582384"
      },
      {
        "name": "Classic Chicken Burger",
        "price": 9.0,
        "desc": "Chicken, Lettuce, tomato, caramelized onions, pickles, special sauce. Served with fries, cocktail sauce & coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/ecb252fa-e7b2-4920-8d88-ea8d87dad074_1781194696468"
      },
      {
        "name": "Chicken Caesar Burger",
        "price": 7.22,
        "desc": "Grilled Chicken breast, iceberg lettuce, crunchy croutons, parmesan cheese, classic Caesar dressing. Protein Bun",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/catalog-items/e7a09d05-d6cd-4043-a4da-cf3cf443958a_1791564597376.jpg"
      },
      {
        "name": "Crunchy Crispy Burger",
        "price": 10.0,
        "desc": "Crispy chicken fillet, lettuce, pickles, tomato, cheddar cheese, garlic mayo sauce. Served with fries, cocktail sauce & coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/c4491cca-1d90-46c8-8ea0-25b0a30b3e48_1781249984755"
      },
      {
        "name": "Shrimp Burger",
        "price": 10.0,
        "desc": "Shrimp burger with cheese patty, served with fries",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/24944f40-8bbe-4bf3-b02d-40fcda582cc3_1791564907571.jpg"
      }
    ]
  },
  {
    "category": "Sandwiches",
    "icon": "🌯",
    "items": [
      {
        "name": "Chicken Sub",
        "price": 8.5,
        "desc": "Baguette filled with grilled chicken breast, tartar sauce, mozzarella cheese, lettuce and pickles served with fries and coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/f5f2be5a-01ed-4ae2-9430-efd904786937_1781789289637"
      },
      {
        "name": "Chicken Fajita",
        "price": 8.5,
        "desc": "Classic Lebanese Fajita Sub contains grilled chicken breast, sweet peppers, onions, mozzarella cheese, and a fresh avocado sauce, served with a serving of fries and coleslaw",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/3b3a9e23-8c54-4eec-9647-cfac0cb861cf_1781202467486"
      },
      {
        "name": "Mexicana",
        "price": 8.5,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/89e0a56f-06b9-41c2-a8c8-063e92315885_1782983406088"
      }
    ]
  },
  {
    "category": "Baguettes",
    "icon": "🥖",
    "items": [
      {
        "name": "Halloumi & Pesto",
        "price": 5.0
      },
      {
        "name": "Labneh",
        "price": 3.9
      },
      {
        "name": "Tuna",
        "price": 5.0
      },
      {
        "name": "Turkey & Cheese",
        "price": 5.0
      }
    ]
  },
  {
    "category": "Main Course",
    "icon": "🍝",
    "items": [
      {
        "name": "Chicken Mushroom with Penne",
        "price": 11.0,
        "desc": "Freshly grilled chicken breast served with our specialty mushroom white sauce pasta alongside a serving of potato wedges and a seasonal salad",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/318a3ae4-d37c-4aa6-9cd3-53c5cf357ffa_1781177477085"
      },
      {
        "name": "Chicken Stroganoff",
        "price": 11.0,
        "desc": "Grilled chicken breast cooked in a white sauce alongside green peppers served with a portion of white rice, potato wedges and our seasonal salad",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/b556a5e3-07af-47ca-8a2e-8becb7943338_1781202685758"
      },
      {
        "name": "Grilled Chicken with Vegetables",
        "price": 10.0,
        "desc": "Grilled chicken breast served alongside grilled potatoes and sautéed vegetables with our balsamic glaze sauce",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/64831ec8-6ce9-4e6b-a160-6d4f8f988066_1781202543756"
      },
      {
        "name": "Chicken Alfredo",
        "price": 11.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/1ba3c8f1-d434-45f4-9577-458917ddd018_1791565599484.jpg"
      },
      {
        "name": "Shrimp Pasta Rosée",
        "price": 12.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/8424febd-40c3-4d6b-b7c4-d3e86d4e67b5_1791565564599.jpg"
      }
    ]
  },
  {
    "category": "Coffee",
    "icon": "☕",
    "items": [
      {
        "name": "Espresso",
        "price": 1.0
      },
      {
        "name": "Americano",
        "price": 2.0
      },
      {
        "name": "Cappuccino",
        "price": 3.33
      },
      {
        "name": "Classic Latte",
        "price": 3.33
      },
      {
        "name": "Cortado",
        "price": 2.22
      },
      {
        "name": "Double Espresso",
        "price": 2.0
      },
      {
        "name": "Mocha",
        "price": 3.88
      },
      {
        "name": "Espresso Decaf",
        "price": 1.4
      },
      {
        "name": "Flat White",
        "price": 3.4
      },
      {
        "name": "Flavored Latte",
        "price": 3.9
      },
      {
        "name": "Latte Decaf",
        "price": 4.5
      },
      {
        "name": "Macchiato",
        "price": 3.4
      },
      {
        "name": "Nescafé",
        "price": 3.4
      },
      {
        "name": "Nescafé Decaf",
        "price": 3.9
      },
      {
        "name": "Turkish Coffee (for 2)",
        "price": 3.4
      },
      {
        "name": "Turkish Coffee (for 4)",
        "price": 5.5
      },
      {
        "name": "Spanish Latte",
        "price": 3.9
      },
      {
        "name": "White Mocha",
        "price": 4.5
      }
    ]
  },
  {
    "category": "Hot Drinks",
    "icon": "🍵",
    "items": [
      {
        "name": "Hot Chocolate",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/a0db233e-7290-40ea-93f5-d020de50ef1f_1783005120941.jpg"
      },
      {
        "name": "Kalamus",
        "price": 4.5
      },
      {
        "name": "London Fog",
        "price": 3.4
      },
      {
        "name": "Lotus",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/db3e3633-d500-40c2-94da-9166453b07e0_1781785773530"
      },
      {
        "name": "Matcha",
        "price": 4.5
      },
      {
        "name": "Sahlab",
        "price": 3.9
      },
      {
        "name": "Hot Chocolate (Small)",
        "price": 3.4
      },
      {
        "name": "Tea",
        "price": 1.1,
        "desc": "Green tea / Black tea / Zhourat / Flavored tea"
      },
      {
        "name": "Toffee",
        "price": 3.9
      }
    ]
  },
  {
    "category": "Refreshers",
    "icon": "🍹",
    "items": [
      {
        "name": "Kiwi Tropical Mojito",
        "price": 3.4,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/df6e1c09-9711-4b33-aba3-bfac2611562c_1781785844990"
      },
      {
        "name": "Passion Mango Mojito",
        "price": 3.4,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/5e6fb4cd-3f67-4911-9273-16c3cf848cce_1781785906338"
      },
      {
        "name": "Strawberry Blueberry Mojito",
        "price": 3.4,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/37afc499-627a-4542-815c-ba6504739cb9_1781786263667"
      }
    ]
  },
  {
    "category": "Iced Tea",
    "icon": "🧊",
    "items": [
      {
        "name": "Lemon Iced Tea",
        "price": 2.8
      },
      {
        "name": "Mixed Fruit Iced Tea",
        "price": 2.8
      },
      {
        "name": "Passion Fruit Iced Tea",
        "price": 2.8
      },
      {
        "name": "Peach Iced Tea",
        "price": 2.8
      }
    ]
  },
  {
    "category": "Smoothies",
    "icon": "🥤",
    "items": [
      {
        "name": "Mango Smoothie",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/36838265-15ed-47e1-8875-f9b16541b41c_1781786185194"
      },
      {
        "name": "Mixed Smoothie",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/0b4770da-2c4e-4088-8eed-71fa47575391_1781786351597"
      },
      {
        "name": "Passion Fruit Smoothie",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/8423ee74-e782-4a0f-852d-0e06206fe730_1781786016197"
      },
      {
        "name": "Peach Smoothie",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/74996c42-efb7-454e-9c66-563e37341286_1781786060587"
      },
      {
        "name": "Red Berries Smoothie",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/784b77f6-e340-4061-a62c-8d86da414bbc_1781786109029"
      },
      {
        "name": "Strawberry Smoothie",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/e35b8c70-5c23-48a4-967e-7bc2a73d4a3e_1781786224923"
      }
    ]
  },
  {
    "category": "Fresh Juices",
    "icon": "🍋",
    "items": [
      {
        "name": "Lemon Mint",
        "price": 3.9
      },
      {
        "name": "Lemonade",
        "price": 3.4
      },
      {
        "name": "Crush Bloom",
        "price": 3.9
      },
      {
        "name": "Frozen Berries",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/26b34fad-367e-46d4-a679-42d9e18e5701_1781786479669"
      },
      {
        "name": "Passion Splash",
        "price": 3.9,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/57d60ca4-53e7-4156-91b4-4adf23f6a1e1_1781786421396"
      }
    ]
  },
  {
    "category": "Soft Drinks",
    "icon": "🥫",
    "items": [
      {
        "name": "Sparkling Water",
        "price": 2.3
      },
      {
        "name": "Water",
        "price": 0.34
      },
      {
        "name": "Pepsi",
        "price": 1.34
      },
      {
        "name": "7up",
        "price": 1.34
      },
      {
        "name": "Diet Pepsi",
        "price": 1.34
      },
      {
        "name": "Diet 7up",
        "price": 1.34
      }
    ]
  },
  {
    "category": "Desserts",
    "icon": "🍰",
    "items": [
      {
        "name": "Babka",
        "price": 4.5,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/c5955602-af3a-4220-809c-5f22a2aa7602_1781786558156"
      },
      {
        "name": "Brownie",
        "price": 3.9
      },
      {
        "name": "Cinnamon Roll",
        "price": 4.5,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/932436ad-03fc-48ec-b48c-513763f79fe4_1781786605922"
      },
      {
        "name": "Cookies",
        "price": 3.4,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/ffa82d05-1bc3-4056-bc12-d12faa43e6c1_1783004952325.jpg"
      },
      {
        "name": "Cooklair",
        "price": 3.9
      },
      {
        "name": "Dubai Bar",
        "price": 5.0
      },
      {
        "name": "Dubai Cookie",
        "price": 5.5
      },
      {
        "name": "Japanese Cheesecake",
        "price": 5.5,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/b8fd1805-1b94-4415-a880-639755ddeeab_1783004973036.jpg"
      },
      {
        "name": "San Sebastián Cheesecake",
        "price": 7.5,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/6b289213-bffb-4306-bdfe-2f15c86b50d0_1783004965558.jpg"
      },
      {
        "name": "Berry Tart",
        "price": 5.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/6cfdd84d-1c33-41c7-9b18-140e95058143_1781786652080"
      },
      {
        "name": "Chocolate Tart",
        "price": 4.4
      }
    ]
  },
  {
    "category": "Shisha",
    "icon": "💨",
    "items": [
      {
        "name": "Double Apple",
        "price": 5.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/145aff5f-4e1e-4590-8fa6-a4df9c7d8400_1791563672289.jpg"
      },
      {
        "name": "Lemon & Mint",
        "price": 5.0,
        "desc": "Hamod w Na3na3",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/64e511e6-91d6-49b3-a1d8-3d3cc6f61d81_1791563685806.jpg"
      },
      {
        "name": "Lemon",
        "price": 6.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/5e2485ab-a750-45cd-9b87-0ca54f12ef5a_1791563691484.jpg"
      },
      {
        "name": "Grape",
        "price": 6.0,
        "desc": "3enab",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/f009284d-1824-4910-8664-6a4844ccda69_1791563696367.jpg"
      },
      {
        "name": "Grape & Mint",
        "price": 6.0,
        "desc": "3enab w Na3na3",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/d899176e-feec-46eb-ba54-4625c63f1b6b_1791563835435.jpg"
      },
      {
        "name": "Gum Mix",
        "price": 6.0,
        "desc": "Gum with mint, cinnamon & mastic",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/7c77c23f-004c-4cd6-9268-655b5a7a5cd7_1791563840975.jpg"
      },
      {
        "name": "Watermelon",
        "price": 6.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/90ffcf1c-763e-4925-9328-feb1d322a589_1791563845601.jpg"
      },
      {
        "name": "Blueberry",
        "price": 6.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/b7b4f1f3-86e4-484f-baf8-5c494cd679e1_1791563850246.jpg"
      },
      {
        "name": "Kalamus Special",
        "price": 7.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/97816858-faf2-4473-b180-91aa3af9fd00_1791563855378.jpg"
      },
      {
        "name": "Love",
        "price": 6.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/b408a7bc-670e-48c6-9387-f8a1eef1c245_1791563860987.jpg"
      },
      {
        "name": "Mint",
        "price": 6.0,
        "desc": "Na3na3",
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/1539af1c-bba1-4dbd-8799-54431edfc834_1791563866901.jpg"
      },
      {
        "name": "Ajami",
        "price": 10.0,
        "image": "https://assets.hamsterpos.com/prodassets/menu-assets/product/3fcc323d-433d-4653-95d4-df6a3f662b47_1791563952091.jpg"
      }
    ]
  },
  {
    "category": "Add-ons",
    "icon": "➕",
    "items": [
      {
        "name": "Extra Espresso Shot",
        "price": 1.0
      },
      {
        "name": "Extra Syrup",
        "price": 0.25
      },
      {
        "name": "Sugar Free",
        "price": 0.25
      },
      {
        "name": "Lactose-Free Milk",
        "price": 0.25
      },
      {
        "name": "Plant-Based Milk",
        "price": 0.75
      },
      {
        "name": "Upsize to Large",
        "price": 1.1
      },
      {
        "name": "Upsize to Medium",
        "price": 0.55
      },
      {
        "name": "Whipped Cream",
        "price": 0.55
      }
    ]
  }
];

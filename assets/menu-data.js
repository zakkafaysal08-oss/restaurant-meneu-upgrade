/*
 * ─────────────────────────────────────────────────────────────
 *  MENU DATA — this is the only file you need to edit.
 * ─────────────────────────────────────────────────────────────
 *  Content taken from the restaurant's current public online menu.
 *
 *  The menu is grouped: groups (Food, Drinks…) → sections → items.
 *
 *  Item fields:
 *    name     (required)  dish name
 *    price    (required)  number, e.g. 12.5
 *    desc     (optional)  short description
 *    image    (optional)  image URL or path
 *    nameAr / descAr      Arabic name and description
 *    featured (optional)  true to show it in the "Our picks" row
 *    soldOut  (optional)  true to show as unavailable
 *
 *  NOTE: "whatsapp" below uses the restaurant's listed phone number;
 *  check that this number actually has WhatsApp.
 */
window.RESTAURANT = {
  "name": "Kalamus",
  "tagline": "Small town, Big flavor",
  "currency": "$",
  "phone": "+9613278566",
  "whatsapp": "9613278566",
  "address": "Seaside Road, near Zahret El Qalamoun supermarket, Qalamoun, Lebanon",
  "mapsUrl": "https://www.google.com/maps?q=34.38747222587097,35.78467365074932",
  "instagram": "",
  "logo": "assets/brand/wordmark-green.jpg",
  "nameAr": "كالاموس",
  "kind": "Coffee shop",
  "kindAr": "مقهى",
  "taglineAr": "بلدة صغيرة، نكهة كبيرة",
  "addressAr": "طريق البحر، قرب سوبرماركت زهرة القلمون، القلمون، لبنان",
  "timezone": "Asia/Beirut",
  "open": "08:00",
  "close": "01:00",
  "logoLight": "assets/brand/wordmark.jpg",
  "lat": 34.38747222587097,
  "lng": 35.78467365074932
};

window.MENU = [
  {
    "id": "food",
    "name": "Food",
    "nameAr": "الطعام",
    "image": "assets/img/e74e0da5745c.jpg",
    "sections": [
      {
        "name": "Appetizers",
        "nameAr": "مقبلات",
        "items": [
          {
            "name": "Fries",
            "nameAr": "بطاطا مقلية",
            "price": 4.0,
            "desc": "Hot fries basket served with ketchup",
            "descAr": "سلّة بطاطا مقلية ساخنة مع الكاتشب",
            "image": "assets/img/f71932984942.jpg"
          },
          {
            "name": "Cheese Fries",
            "nameAr": "بطاطا بالجبنة",
            "price": 5.0,
            "desc": "Fries topped with a melted cheddar cheese sauce, served hot with a cocktail sauce",
            "descAr": "بطاطا مقلية مغطاة بصلصة جبنة الشيدر الذائبة، تُقدَّم ساخنة مع صلصة الكوكتيل",
            "image": "assets/img/5115e55f8783.jpg"
          },
          {
            "name": "Curly Fries",
            "nameAr": "بطاطا كيرلي",
            "price": 5.0,
            "desc": "Crunchy curly fries basket served with cocktail sauce",
            "descAr": "سلّة بطاطا كيرلي مقرمشة مع صلصة الكوكتيل",
            "image": "assets/img/c8fb9db706cc.jpg"
          },
          {
            "name": "Potato Wedges",
            "nameAr": "بطاطا ودجز",
            "price": 4.5,
            "desc": "Crispy potato wedges basket served with cocktail sauce",
            "descAr": "سلّة بطاطا ودجز مقرمشة مع صلصة الكوكتيل",
            "image": "assets/img/5e3c3b65ca82.jpg"
          },
          {
            "name": "Cheese Nachos",
            "nameAr": "ناتشوز بالجبنة",
            "price": 6.0,
            "desc": "Cheese nacho basket topped with extra cheddar cheese sauce, served with cocktail sauce",
            "descAr": "سلّة ناتشوز مع صلصة جبنة شيدر إضافية وصلصة الكوكتيل",
            "image": "assets/img/5f5bb8171757.jpg",
            "featured": true
          },
          {
            "name": "Chicken Nuggets",
            "nameAr": "ناغتس دجاج",
            "price": 7.0,
            "desc": "8 pieces of chicken nuggets served with fries, coleslaw and ketchup",
            "descAr": "٨ قطع ناغتس دجاج مع بطاطا مقلية وكول سلو وكاتشب"
          },
          {
            "name": "Chicken Crispy",
            "nameAr": "دجاج كريسبي",
            "price": 8.0,
            "desc": "Served with fries, cocktail sauce & coleslaw",
            "descAr": "يُقدَّم مع بطاطا مقلية وصلصة الكوكتيل وكول سلو",
            "image": "assets/img/b13c0e70c91e.jpg"
          }
        ]
      },
      {
        "name": "Salads",
        "nameAr": "سلطات",
        "items": [
          {
            "name": "Caesar Salad",
            "nameAr": "سلطة سيزر",
            "price": 7.0,
            "desc": "Iceberg lettuce, crunchy croutons with thyme, parmesan cheese, grilled chicken, served with the Classic Caesar dressing.",
            "descAr": "خس آيسبرغ، خبز محمّص مقرمش بالزعتر، جبنة بارميزان، دجاج مشوي، مع صلصة السيزر الكلاسيكية",
            "image": "assets/img/f5a6f8fbf1f7.jpg"
          },
          {
            "name": "Exotic Shrimp Salad",
            "nameAr": "سلطة القريدس الاستوائية",
            "price": 12.0,
            "desc": "Baby leaves dressed with a honey balsamic glaze topped with grilled shrimp, quinoa, strawberry, mango and pineapple",
            "descAr": "أوراق خضراء صغيرة بصلصة البلسميك بالعسل، مع قريدس مشوي وكينوا وفراولة ومانغا وأناناس",
            "image": "assets/img/4248aa77118e.jpg",
            "featured": true
          },
          {
            "name": "Tuna Pasta Salad",
            "nameAr": "سلطة باستا بالتونة",
            "price": 7.0,
            "desc": "Iceberg lettuce dressed with a lemon mustard sauce topped with tuna, cherry tomatoes, corn, carrot, black olives, red cabbage penne pasta and red beans",
            "descAr": "خس آيسبرغ بصلصة الليمون والخردل، مع تونة وبندورة كرزية وذرة وجزر وزيتون أسود وملفوف أحمر وباستا بيني وفاصوليا حمراء",
            "image": "assets/img/74db5ec49223.jpg"
          },
          {
            "name": "Greek Salad",
            "nameAr": "سلطة يونانية",
            "price": 7.0,
            "desc": "Iceberg lettuce dressed with the original greek lemon balsamic dressing topped with cucumbers, tomatoes and feta cheese",
            "descAr": "خس آيسبرغ بصلصة الليمون والبلسميك اليونانية الأصلية، مع خيار وبندورة وجبنة فيتا",
            "image": "assets/img/7a4479effd4d.jpg"
          },
          {
            "name": "Crab Salad",
            "nameAr": "سلطة السلطعون",
            "price": 7.0,
            "desc": "Crab, iceberg lettuce, cucumber, carrot, peanut, crab dressing.",
            "descAr": "سلطعون، خس آيسبرغ، خيار، جزر، فول سوداني، وصلصة السلطعون",
            "image": "assets/img/d82a59104272.jpg"
          }
        ]
      },
      {
        "name": "Burgers",
        "nameAr": "برغر",
        "items": [
          {
            "name": "Cheese Burger",
            "nameAr": "تشيز برغر",
            "price": 10.0,
            "desc": "Beef, lettuce, tomato, caramelized onions, pickles, cheddar cheese, special sauce. Served with fries, cocktail sauce & coleslaw",
            "descAr": "لحم بقر، خس، بندورة، بصل مكرمل، مخلل، جبنة شيدر، وصلصة خاصة. يُقدَّم مع بطاطا مقلية وصلصة الكوكتيل وكول سلو",
            "image": "assets/img/cef2daf9a3cf.jpg"
          },
          {
            "name": "Mushroom Beef Burger",
            "nameAr": "برغر لحم بالفطر",
            "price": 12.0,
            "desc": "Beef patty, caramelized onions, mozzarella cheese, parmesan cheese, served with our mushroom white sauce alongside a serving of fries and coleslaw",
            "descAr": "قطعة لحم بقر، بصل مكرمل، جبنة موزاريلا وبارميزان، مع صلصة الفطر البيضاء، بطاطا مقلية وكول سلو",
            "image": "assets/img/0c70a080199b.jpg",
            "featured": true
          },
          {
            "name": "Mushroom Chicken Burger",
            "nameAr": "برغر دجاج بالفطر",
            "price": 12.0,
            "desc": "Grilled chicken breast, caramelized onions, mozzarella cheese, parmesan cheese, served with our mushroom white sauce alongside a serving of fries and coleslaw",
            "descAr": "صدر دجاج مشوي، بصل مكرمل، جبنة موزاريلا وبارميزان، مع صلصة الفطر البيضاء، بطاطا مقلية وكول سلو",
            "image": "assets/img/4aecd57384b2.jpg"
          },
          {
            "name": "Classic Beef Burger",
            "nameAr": "برغر لحم كلاسيك",
            "price": 9.0,
            "desc": "Beef, Lettuce, tomato, caramelized onions, pickles, special sauce. Served with fries, cocktail sauce & coleslaw",
            "descAr": "لحم بقر، خس، بندورة، بصل مكرمل، مخلل، وصلصة خاصة. يُقدَّم مع بطاطا مقلية وصلصة الكوكتيل وكول سلو",
            "image": "assets/img/b56e8c7610bd.jpg"
          },
          {
            "name": "Classic Chicken Burger",
            "nameAr": "برغر دجاج كلاسيك",
            "price": 9.0,
            "desc": "Chicken, Lettuce, tomato, caramelized onions, pickles, special sauce. Served with fries, cocktail sauce & coleslaw",
            "descAr": "دجاج، خس، بندورة، بصل مكرمل، مخلل، وصلصة خاصة. يُقدَّم مع بطاطا مقلية وصلصة الكوكتيل وكول سلو",
            "image": "assets/img/8d72fb59bc3d.jpg"
          },
          {
            "name": "Chicken Caesar Burger",
            "nameAr": "برغر دجاج سيزر",
            "price": 7.22,
            "desc": "Grilled Chicken breast, iceberg lettuce, crunchy croutons, parmesan cheese, classic Caesar dressing. Protein Bun",
            "descAr": "صدر دجاج مشوي، خس آيسبرغ، خبز محمّص مقرمش، جبنة بارميزان، صلصة سيزر كلاسيكية. خبز بروتين",
            "image": "assets/img/30b783deedfb.jpg"
          },
          {
            "name": "Crunchy Crispy Burger",
            "nameAr": "برغر كرانشي كريسبي",
            "price": 10.0,
            "desc": "Crispy chicken fillet, lettuce, pickles, tomato, cheddar cheese, garlic mayo sauce. Served with fries, cocktail sauce & coleslaw",
            "descAr": "فيليه دجاج مقرمش، خس، مخلل، بندورة، جبنة شيدر، وصلصة مايونيز بالثوم. يُقدَّم مع بطاطا مقلية وصلصة الكوكتيل وكول سلو",
            "image": "assets/img/006741e4152a.jpg"
          },
          {
            "name": "Shrimp Burger",
            "nameAr": "برغر قريدس",
            "price": 10.0,
            "desc": "Shrimp burger with cheese patty, served with fries",
            "descAr": "برغر قريدس مع قطعة جبنة، يُقدَّم مع بطاطا مقلية",
            "image": "assets/img/fb7dbb4a0077.jpg"
          }
        ]
      },
      {
        "name": "Sandwiches",
        "nameAr": "سندويشات",
        "items": [
          {
            "name": "Chicken Sub",
            "nameAr": "تشيكن ساب",
            "price": 8.5,
            "desc": "Baguette filled with grilled chicken breast, tartar sauce, mozzarella cheese, lettuce and pickles served with fries and coleslaw",
            "descAr": "باغيت محشوة بصدر دجاج مشوي، صلصة التارتار، جبنة موزاريلا، خس ومخلل، مع بطاطا مقلية وكول سلو",
            "image": "assets/img/17f06743021a.jpg"
          },
          {
            "name": "Chicken Fajita",
            "nameAr": "فاهيتا دجاج",
            "price": 8.5,
            "desc": "Classic Lebanese Fajita Sub contains grilled chicken breast, sweet peppers, onions, mozzarella cheese, and a fresh avocado sauce, served with a serving of fries and coleslaw",
            "descAr": "فاهيتا لبنانية كلاسيكية: صدر دجاج مشوي، فليفلة حلوة، بصل، جبنة موزاريلا، وصلصة أفوكادو طازجة، مع بطاطا مقلية وكول سلو",
            "image": "assets/img/9c465265bcdf.jpg"
          },
          {
            "name": "Mexicana",
            "nameAr": "مكسيكانا",
            "price": 8.5,
            "image": "assets/img/fbdb300c5710.jpg"
          }
        ]
      },
      {
        "name": "Baguettes",
        "nameAr": "باغيت",
        "items": [
          {
            "name": "Halloumi & Pesto",
            "nameAr": "حلّوم وبيستو",
            "price": 5.0
          },
          {
            "name": "Labneh",
            "nameAr": "لبنة",
            "price": 3.9
          },
          {
            "name": "Tuna",
            "nameAr": "تونة",
            "price": 5.0
          },
          {
            "name": "Turkey & Cheese",
            "nameAr": "حبش وجبنة",
            "price": 5.0
          }
        ]
      },
      {
        "name": "Main Course",
        "nameAr": "أطباق رئيسية",
        "items": [
          {
            "name": "Chicken Mushroom with Penne",
            "nameAr": "دجاج بالفطر مع بيني",
            "price": 11.0,
            "desc": "Freshly grilled chicken breast served with our specialty mushroom white sauce pasta alongside a serving of potato wedges and a seasonal salad",
            "descAr": "صدر دجاج مشوي طازج مع باستا بصلصة الفطر البيضاء، بطاطا ودجز وسلطة موسمية",
            "image": "assets/img/af9afa49951d.jpg",
            "featured": true
          },
          {
            "name": "Chicken Stroganoff",
            "nameAr": "دجاج ستروغانوف",
            "price": 11.0,
            "desc": "Grilled chicken breast cooked in a white sauce alongside green peppers served with a portion of white rice, potato wedges and our seasonal salad",
            "descAr": "صدر دجاج مشوي مطبوخ بصلصة بيضاء مع الفليفلة الخضراء، يُقدَّم مع أرز أبيض وبطاطا ودجز وسلطة موسمية",
            "image": "assets/img/9185e1f7a0bf.jpg"
          },
          {
            "name": "Grilled Chicken with Vegetables",
            "nameAr": "دجاج مشوي مع خضار",
            "price": 10.0,
            "desc": "Grilled chicken breast served alongside grilled potatoes and sautéed vegetables with our balsamic glaze sauce",
            "descAr": "صدر دجاج مشوي مع بطاطا مشوية وخضار سوتيه وصلصة البلسميك",
            "image": "assets/img/0544ccbadfef.jpg"
          },
          {
            "name": "Chicken Alfredo",
            "nameAr": "دجاج ألفريدو",
            "price": 11.0,
            "image": "assets/img/0a2ffdabd3f8.jpg"
          },
          {
            "name": "Shrimp Pasta Rosée",
            "nameAr": "باستا قريدس روزيه",
            "price": 12.0,
            "image": "assets/img/b70f8a61d2e9.jpg"
          }
        ]
      }
    ]
  },
  {
    "id": "coffee",
    "name": "Coffee & hot drinks",
    "nameAr": "قهوة ومشروبات ساخنة",
    "image": "assets/img/23fd53a4be11.jpg",
    "sections": [
      {
        "name": "Coffee",
        "nameAr": "قهوة",
        "items": [
          {
            "name": "Espresso",
            "nameAr": "إسبريسو",
            "price": 1.0
          },
          {
            "name": "Americano",
            "nameAr": "أمريكانو",
            "price": 2.0
          },
          {
            "name": "Cappuccino",
            "nameAr": "كابتشينو",
            "price": 3.33
          },
          {
            "name": "Classic Latte",
            "nameAr": "لاتيه كلاسيك",
            "price": 3.33
          },
          {
            "name": "Cortado",
            "nameAr": "كورتادو",
            "price": 2.22
          },
          {
            "name": "Double Espresso",
            "nameAr": "دبل إسبريسو",
            "price": 2.0
          },
          {
            "name": "Mocha",
            "nameAr": "موكا",
            "price": 3.88
          },
          {
            "name": "Espresso Decaf",
            "nameAr": "إسبريسو منزوع الكافيين",
            "price": 1.4
          },
          {
            "name": "Flat White",
            "nameAr": "فلات وايت",
            "price": 3.4
          },
          {
            "name": "Flavored Latte",
            "nameAr": "لاتيه بالنكهات",
            "price": 3.9
          },
          {
            "name": "Latte Decaf",
            "nameAr": "لاتيه منزوع الكافيين",
            "price": 4.5
          },
          {
            "name": "Macchiato",
            "nameAr": "ماكياتو",
            "price": 3.4
          },
          {
            "name": "Nescafé",
            "nameAr": "نسكافيه",
            "price": 3.4
          },
          {
            "name": "Nescafé Decaf",
            "nameAr": "نسكافيه منزوع الكافيين",
            "price": 3.9
          },
          {
            "name": "Turkish Coffee (for 2)",
            "nameAr": "قهوة تركية (لشخصين)",
            "price": 3.4,
            "descAr": "ركوة لشخصين"
          },
          {
            "name": "Turkish Coffee (for 4)",
            "nameAr": "قهوة تركية (لأربعة)",
            "price": 5.5,
            "descAr": "ركوة لأربعة أشخاص"
          },
          {
            "name": "Spanish Latte",
            "nameAr": "سبانيش لاتيه",
            "price": 3.9
          },
          {
            "name": "White Mocha",
            "nameAr": "وايت موكا",
            "price": 4.5
          }
        ]
      },
      {
        "name": "Hot Drinks",
        "nameAr": "مشروبات ساخنة",
        "items": [
          {
            "name": "Hot Chocolate",
            "nameAr": "شوكولا ساخنة",
            "price": 3.9,
            "image": "assets/img/be27ea9276ad.jpg"
          },
          {
            "name": "Kalamus",
            "nameAr": "كالاموس",
            "price": 4.5
          },
          {
            "name": "London Fog",
            "nameAr": "لندن فوغ",
            "price": 3.4
          },
          {
            "name": "Lotus",
            "nameAr": "لوتس",
            "price": 3.9,
            "image": "assets/img/b1b5d62fbd57.jpg",
            "featured": true
          },
          {
            "name": "Matcha",
            "nameAr": "ماتشا",
            "price": 4.5
          },
          {
            "name": "Sahlab",
            "nameAr": "سحلب",
            "price": 3.9
          },
          {
            "name": "Hot Chocolate (Small)",
            "nameAr": "شوكولا ساخنة (صغير)",
            "price": 3.4
          },
          {
            "name": "Tea",
            "nameAr": "شاي",
            "price": 1.1,
            "desc": "Green tea / Black tea / Zhourat / Flavored tea",
            "descAr": "شاي أخضر / شاي أسود / زهورات / شاي بالنكهات"
          },
          {
            "name": "Toffee",
            "nameAr": "توفي",
            "price": 3.9
          }
        ]
      }
    ]
  },
  {
    "id": "cold",
    "name": "Cold drinks",
    "nameAr": "مشروبات باردة",
    "image": "assets/img/fdf863962c2d.jpg",
    "sections": [
      {
        "name": "Refreshers",
        "nameAr": "مشروبات منعشة",
        "items": [
          {
            "name": "Kiwi Tropical Mojito",
            "nameAr": "موهيتو كيوي استوائي",
            "price": 3.4,
            "image": "assets/img/017e6f74e974.jpg"
          },
          {
            "name": "Passion Mango Mojito",
            "nameAr": "موهيتو باشن ومانغا",
            "price": 3.4,
            "image": "assets/img/5821750a4f46.jpg"
          },
          {
            "name": "Strawberry Blueberry Mojito",
            "nameAr": "موهيتو فراولة وتوت أزرق",
            "price": 3.4,
            "image": "assets/img/67e8e60509bd.jpg",
            "featured": true
          }
        ]
      },
      {
        "name": "Iced Tea",
        "nameAr": "شاي مثلّج",
        "items": [
          {
            "name": "Lemon Iced Tea",
            "nameAr": "شاي مثلّج بالليمون",
            "price": 2.8
          },
          {
            "name": "Mixed Fruit Iced Tea",
            "nameAr": "شاي مثلّج بالفواكه المشكّلة",
            "price": 2.8
          },
          {
            "name": "Passion Fruit Iced Tea",
            "nameAr": "شاي مثلّج بالباشن فروت",
            "price": 2.8
          },
          {
            "name": "Peach Iced Tea",
            "nameAr": "شاي مثلّج بالدراق",
            "price": 2.8
          }
        ]
      },
      {
        "name": "Smoothies",
        "nameAr": "سموذي",
        "items": [
          {
            "name": "Mango Smoothie",
            "nameAr": "سموذي مانغا",
            "price": 3.9,
            "image": "assets/img/e1ab2c4fe096.jpg"
          },
          {
            "name": "Mixed Smoothie",
            "nameAr": "سموذي مشكّل",
            "price": 3.9,
            "image": "assets/img/1080fa220eba.jpg"
          },
          {
            "name": "Passion Fruit Smoothie",
            "nameAr": "سموذي باشن فروت",
            "price": 3.9,
            "image": "assets/img/b1f5bba12c8a.jpg"
          },
          {
            "name": "Peach Smoothie",
            "nameAr": "سموذي دراق",
            "price": 3.9,
            "image": "assets/img/01d962840bde.jpg"
          },
          {
            "name": "Red Berries Smoothie",
            "nameAr": "سموذي توت أحمر",
            "price": 3.9,
            "image": "assets/img/0949a97b62d4.jpg"
          },
          {
            "name": "Strawberry Smoothie",
            "nameAr": "سموذي فراولة",
            "price": 3.9,
            "image": "assets/img/bd801469cdf3.jpg"
          }
        ]
      },
      {
        "name": "Fresh Juices",
        "nameAr": "عصائر طازجة",
        "items": [
          {
            "name": "Lemon Mint",
            "nameAr": "ليمون ونعنع",
            "price": 3.9
          },
          {
            "name": "Lemonade",
            "nameAr": "ليموناضة",
            "price": 3.4
          },
          {
            "name": "Crush Bloom",
            "nameAr": "كراش بلوم",
            "price": 3.9
          },
          {
            "name": "Frozen Berries",
            "nameAr": "توت مثلّج",
            "price": 3.9,
            "image": "assets/img/18a494b278e3.jpg"
          },
          {
            "name": "Passion Splash",
            "nameAr": "باشن سبلاش",
            "price": 3.9,
            "image": "assets/img/f9dbb9d75674.jpg"
          }
        ]
      },
      {
        "name": "Soft Drinks",
        "nameAr": "مشروبات غازية",
        "items": [
          {
            "name": "Sparkling Water",
            "nameAr": "مياه غازية",
            "price": 2.3
          },
          {
            "name": "Water",
            "nameAr": "مياه",
            "price": 0.34
          },
          {
            "name": "Pepsi",
            "nameAr": "بيبسي",
            "price": 1.34
          },
          {
            "name": "7up",
            "nameAr": "سفن أب",
            "price": 1.34
          },
          {
            "name": "Diet Pepsi",
            "nameAr": "بيبسي دايت",
            "price": 1.34
          },
          {
            "name": "Diet 7up",
            "nameAr": "سفن أب دايت",
            "price": 1.34
          }
        ]
      }
    ]
  },
  {
    "id": "dessert",
    "name": "Desserts",
    "nameAr": "حلويات",
    "image": "assets/img/338b5853c584.jpg",
    "sections": [
      {
        "name": "Desserts",
        "nameAr": "حلويات",
        "items": [
          {
            "name": "Babka",
            "nameAr": "بابكا",
            "price": 4.5,
            "image": "assets/img/9a1f0bd6b409.jpg"
          },
          {
            "name": "Brownie",
            "nameAr": "براوني",
            "price": 3.9
          },
          {
            "name": "Cinnamon Roll",
            "nameAr": "سينامون رول",
            "price": 4.5,
            "image": "assets/img/cc987e2b3243.jpg"
          },
          {
            "name": "Cookies",
            "nameAr": "كوكيز",
            "price": 3.4,
            "image": "assets/img/ab35d8b8267b.jpg"
          },
          {
            "name": "Cooklair",
            "nameAr": "كوكلير",
            "price": 3.9
          },
          {
            "name": "Dubai Bar",
            "nameAr": "لوح دبي",
            "price": 5.0
          },
          {
            "name": "Dubai Cookie",
            "nameAr": "كوكي دبي",
            "price": 5.5
          },
          {
            "name": "Japanese Cheesecake",
            "nameAr": "تشيز كيك ياباني",
            "price": 5.5,
            "image": "assets/img/20ed13fb313e.jpg"
          },
          {
            "name": "San Sebastián Cheesecake",
            "nameAr": "تشيز كيك سان سيباستيان",
            "price": 7.5,
            "image": "assets/img/aec75db78ce3.jpg",
            "featured": true
          },
          {
            "name": "Berry Tart",
            "nameAr": "تارت التوت",
            "price": 5.0,
            "image": "assets/img/0789cd41cd0b.jpg"
          },
          {
            "name": "Chocolate Tart",
            "nameAr": "تارت الشوكولا",
            "price": 4.4
          }
        ]
      }
    ]
  },
  {
    "id": "shisha",
    "name": "Shisha",
    "nameAr": "أرغيلة",
    "image": "assets/img/1e08b4a03ae8.jpg",
    "sections": [
      {
        "name": "Shisha",
        "nameAr": "أرغيلة",
        "items": [
          {
            "name": "Double Apple",
            "nameAr": "تفاحتين",
            "price": 5.0,
            "image": "assets/img/7269a200322d.jpg"
          },
          {
            "name": "Hamod and Na3na3",
            "nameAr": "حامض ونعنع",
            "price": 5.0,
            "image": "assets/img/734dbecd00db.jpg"
          },
          {
            "name": "Lemon",
            "nameAr": "ليمون",
            "price": 6.0,
            "image": "assets/img/cac1dd596e7e.jpg"
          },
          {
            "name": "Enab",
            "nameAr": "عنب",
            "price": 6.0,
            "image": "assets/img/e5aa23b37bd3.jpg"
          },
          {
            "name": "Enab& Na3na3",
            "nameAr": "عنب ونعنع",
            "price": 6.0,
            "image": "assets/img/f9cda1aef522.jpg"
          },
          {
            "name": "3elkeh with( Na3na3,2erfeh,meskeh)",
            "nameAr": "علكة (نعنع، قرفة، مسكة)",
            "price": 6.0,
            "image": "assets/img/cc19c8893180.jpg"
          },
          {
            "name": "Watermelon",
            "nameAr": "بطيخ",
            "price": 6.0,
            "image": "assets/img/f70081a32a1f.jpg"
          },
          {
            "name": "Blueberry",
            "nameAr": "توت أزرق",
            "price": 6.0,
            "image": "assets/img/96bea4c02873.jpg"
          },
          {
            "name": "Kalamus Special",
            "nameAr": "كالاموس سبيشل",
            "price": 7.0,
            "image": "assets/img/f7907bf0cb85.jpg",
            "featured": true
          },
          {
            "name": "Love",
            "nameAr": "لاف",
            "price": 6.0,
            "image": "assets/img/a828d1a8aaf6.jpg"
          },
          {
            "name": "Na3na3",
            "nameAr": "نعنع",
            "price": 6.0,
            "image": "assets/img/d91f42997dfa.jpg"
          },
          {
            "name": "3ajami",
            "nameAr": "عجمي",
            "price": 10.0,
            "image": "assets/img/abd80daf80d5.jpg"
          }
        ]
      }
    ]
  },
  {
    "id": "extras",
    "name": "Extras",
    "nameAr": "إضافات",
    "image": "",
    "sections": [
      {
        "name": "Add-ons",
        "nameAr": "إضافات",
        "items": [
          {
            "name": "Extra Espresso Shot",
            "nameAr": "شوت إسبريسو إضافي",
            "price": 1.0
          },
          {
            "name": "Extra Syrup",
            "nameAr": "سيروب إضافي",
            "price": 0.25
          },
          {
            "name": "Sugar Free",
            "nameAr": "بدون سكر",
            "price": 0.25
          },
          {
            "name": "Lactose-Free Milk",
            "nameAr": "حليب خالٍ من اللاكتوز",
            "price": 0.25
          },
          {
            "name": "Plant-Based Milk",
            "nameAr": "حليب نباتي",
            "price": 0.75
          },
          {
            "name": "Upsize to Large",
            "nameAr": "تكبير إلى حجم كبير",
            "price": 1.1
          },
          {
            "name": "Upsize to Medium",
            "nameAr": "تكبير إلى حجم وسط",
            "price": 0.55
          },
          {
            "name": "Whipped Cream",
            "nameAr": "كريمة مخفوقة",
            "price": 0.55
          }
        ]
      }
    ]
  }
];

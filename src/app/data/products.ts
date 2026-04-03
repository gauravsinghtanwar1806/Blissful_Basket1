export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  items: string[];
  whyLoveIt: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Midnight Chocolate Box",
    price: 3499,
    description: "An indulgent collection of dark artisan chocolates and truffles for the ultimate late-night treat.",
    image: "/images/midnight-chocolate-box.jpg",
    category: "Sweet Treats",
    items: [
      "Assorted Dark Chocolate Truffles",
      "70% Cocoa Artisan Bars",
      "Chocolate-Covered Almonds",
      "Hot Cocoa Mix",
      "Elegant Black Gift Box"
    ],
    whyLoveIt: [
      "Perfect for chocolate connoisseurs",
      "Premium quality cocoa",
      "Elegant midnight-themed presentation",
      "Rich and decadent flavors"
    ]
  },
  {
    id: "2",
    name: "Morning Bliss Basket",
    price: 2999,
    description: "Start each day right with premium coffee blends, artisan honey, and fresh baked goods.",
    image: "/images/morning-bliss-basket.jpg",
    category: "Gourmet",
    items: [
      "Single-Origin Arabica Coffee",
      "Organic Orange Marmalade",
      "Artisanal Biscotti",
      "Ceramic Coffee Mug",
      "Woven Basket"
    ],
    whyLoveIt: [
      "Ideal gift for coffee lovers",
      "Creates a perfect morning ritual",
      "High-quality local ingredients",
      "Beautiful reusable basket"
    ]
  },
  {
    id: "3",
    name: "Festive Celebrations",
    price: 4999,
    description: "A grandiose hamper designed for special occasions, packed with gourmet foods and festive treats.",
    image: "/images/festive-celebrations.jpg",
    category: "Luxury",
    items: [
      "Premium Sparking Juice",
      "Gourmet Cheese Selection",
      "Gourmet Crackers",
      "Roasted Nuts Assortment",
      "Festive Premium Packaging"
    ],
    whyLoveIt: [
      "The ultimate party starter",
      "Impressive presentation",
      "Great variety of savory and sweet",
      "Perfect for family gatherings"
    ]
  },
  {
    id: "4",
    name: "Wellness Retreat",
    price: 3999,
    description: "Bring the spa to your home with relaxing teas, essential oils, and soothing bath products.",
    image: "/images/wellness-retreat.jpg",
    category: "Wellness",
    items: [
      "Herbal Tea Collection",
      "Lavender Essential Oil",
      "Himalayan Bath Salts",
      "Organic Scented Candle",
      "Plush Eye Mask"
    ],
    whyLoveIt: [
      "Promotes relaxation and self-care",
      "Natural and organic ingredients",
      "Calming aromatherapy benefits",
      "Beautifully serene presentation"
    ]
  },
  {
    id: "5",
    name: "Gourmet Extravaganza",
    price: 5499,
    description: "For the ultimate foodie: an unparalleled selection of international cheeses, truffles, and dips.",
    image: "/images/gourmet-extravaganza.jpg",
    category: "Gourmet",
    items: [
      "Truffle Infused Olive Oil",
      "Artisan Cheddar & Gouda",
      "Imported Olives",
      "Premium Cured Meats",
      "Gourmet Fig Jam"
    ],
    whyLoveIt: [
      "Curated for the refined palate",
      "High-end luxury ingredients",
      "Perfect for date nights or hosting",
      "An unforgettable culinary journey"
    ]
  },
  {
    id: "6",
    name: "Sweet Tooth Assortment",
    price: 2499,
    description: "A colorful, joy-filled basket bursting with candies, cookies, and sugary delights.",
    image: "/images/sweet-tooth-assortment.jpg",
    category: "Sweet Treats",
    items: [
      "Gourmet Jelly Beans",
      "Handmade Fudge",
      "Assorted Sugar Cookies",
      "Caramel Popcorn",
      "Colorful Gift Presentation"
    ],
    whyLoveIt: [
      "A guaranteed crowd-pleaser",
      "Vibrant and fun packaging",
      "Perfect for kids and adults alike",
      "Great for birthdays"
    ]
  },
  {
    id: "7",
    name: "Golden Elegance",
    price: 4599,
    description: "An opulent selection of visually stunning baked goods and sweets, wrapped in golden aesthetics.",
    image: "/images/golden-elegance.jpg",
    category: "Luxury",
    items: [
      "Gold-Flecked Macarons",
      "Premium Honeycomb",
      "Gilded Chocolate Truffles",
      "Vanilla Bean Shortbread",
      "Luxury Golden Box"
    ],
    whyLoveIt: [
      "Exudes luxury and class",
      "Visually stunning golden theme",
      "Perfect for anniversaries or weddings",
      "Premium artisan quality"
    ]
  },
  {
    id: "8",
    name: "Classic Romance",
    price: 2899,
    description: "Express your love with this romantic hamper featuring roses, chocolates, and sentimental keepsakes.",
    image: "/images/classic-romance.jpg",
    category: "Sweet Treats",
    items: [
      "Red Rose Arrangement",
      "Heart-Shaped Chocolates",
      "Scented Rose Candle",
      "Romantic Message Card",
      "Velvet Ribbon Wrapping"
    ],
    whyLoveIt: [
      "The classic romantic gesture",
      "Combines florals and sweets",
      "Thoughtful and highly aesthetic",
      "Ideal for Valentine's Day or Anniversaries"
    ]
  },
  {
    id: "9",
    name: "Tea Time Delights",
    price: 2699,
    description: "Everything required for a sophisticated afternoon tea, highlighting rare blends and delicate scones.",
    image: "/images/tea-time-delights.jpg",
    category: "Gourmet",
    items: [
      "Earl Grey & Darjeeling Blends",
      "Artisan Scones",
      "Clotted Cream",
      "Strawberry Preserves",
      "Vintage Style Teacup"
    ],
    whyLoveIt: [
      "Recreates the classic British tea time",
      "Perfect for afternoon relaxation",
      "Delicate and refined flavors",
      "Includes a memorable keepsake teacup"
    ]
  },
  {
    id: "10",
    name: "Spa Day Essentials",
    price: 3499,
    description: "A restorative collection designed to rejuvenate the body and mind with luxury spa goods.",
    image: "/images/spa-day-essentials.jpg",
    category: "Wellness",
    items: [
      "Shea Butter Body Lotion",
      "Exfoliating Sugar Scrub",
      "Charcoal Face Mask",
      "Loofah Sponge",
      "Relaxing Bath Bomb Set"
    ],
    whyLoveIt: [
      "Complete body care package",
      "Rejuvenating and refreshing",
      "Like a holiday in a box",
      "Premium skin-friendly ingredients"
    ]
  },
  {
    id: "11",
    name: "Snack Lover's Dream",
    price: 2299,
    description: "A savory sensation featuring the finest roasted nuts, chips, and satisfying salty treats.",
    image: "/images/snack-lovers-dream.jpg",
    category: "Gourmet",
    items: [
      "Roasted Almonds & Cashews",
      "Gourmet Potato Crisps",
      "Spicy Trail Mix",
      "Savory Pretzels",
      "Rustic Wooden Crate"
    ],
    whyLoveIt: [
      "Perfect for game night or movie marathons",
      "Great savory alternative to sweet gifts",
      "Generous portion sizes",
      "Presented in a reusable wooden crate"
    ]
  },
  {
    id: "12",
    name: "Healthy Harvest",
    price: 2799,
    description: "A mindful selection of organic dried fruits, seeds, and healthy granola for guilt-free snacking.",
    image: "/images/healthy-harvest.jpg",
    category: "Wellness",
    items: [
      "Organic Dried Apricots & Figs",
      "Mixed Seeds & Nuts",
      "Artisan Granola",
      "Vegan Protein Bars",
      "Eco-Friendly Packaging"
    ],
    whyLoveIt: [
      "Ideal for health-conscious individuals",
      "Nutrient-dense and delicious",
      "100% organic and natural",
      "Sustainable and eco-friendly"
    ]
  },
  {
    id: "13",
    name: "Decadent Delights",
    price: 4299,
    description: "Rich, luscious, and entirely decadent, offering the finest pastries, cakes, and fudge.",
    image: "/images/decadent-delights.jpg",
    category: "Luxury",
    items: [
      "Rich Chocolate Brownies",
      "Gourmet Cheesecake Slices",
      "Caramel Drizzle Fudge",
      "Vanilla Bean Mini Cakes",
      "Elegant Tiered Box"
    ],
    whyLoveIt: [
      "The ultimate indulgence",
      "Freshly baked gourmet taste",
      "Luxurious multi-tiered presentation",
      "Perfect for celebrations"
    ]
  },
  {
    id: "14",
    name: "Corporate Premium",
    price: 5999,
    description: "A professional yet impressive gift box tailored for corporate gifting, impressing clients and partners.",
    image: "/images/corporate-premium.jpg",
    category: "Luxury",
    items: [
      "Premium Roasted Coffee",
      "Executive Pen Set",
      "Artisan Chocolate Squares",
      "Custom Branded Mug (Optional)",
      "Sleek Professional Packaging"
    ],
    whyLoveIt: [
      "Professional and sophisticated",
      "Builds strong business relationships",
      "Quality items suitable for an office",
      "Memorable and impactful"
    ]
  },
  {
    id: "15",
    name: "Signature Collection",
    price: 4799,
    description: "Our boutique's flagship hamper, blending our best-selling sweets and savories into one magnificent box.",
    image: "/images/signature-collection.jpg",
    category: "Luxury",
    items: [
      "Best-Selling Chocolate Truffles",
      "Premium Savory Crackers",
      "Artisan Cheese Selection",
      "Locally Sourced Honey",
      "Exclusive Signature Box"
    ],
    whyLoveIt: [
      "The best of both worlds",
      "Handpicked by our founders",
      "Beautiful signature branding",
      "A guaranteed hit for any recipient"
    ]
  },
  {
    id: "16",
    name: "Boutique Exclusive",
    price: 3699,
    description: "A limited-edition hamper featuring seasonal and rare treats not found anywhere else.",
    image: "/images/boutique-exclusive.jpg",
    category: "Gourmet",
    items: [
      "Seasonal Fruit Preserves",
      "Rare Single-Origin Chocolate",
      "Hand-rolled Biscuits",
      "Limited Tea Blend",
      "Collector's Edition Tin"
    ],
    whyLoveIt: [
      "Exclusive and rare",
      "Perfect for the person who has everything",
      "Highly unique flavor profiles",
      "Beautiful collectible tin"
    ]
  },
  {
    id: "17",
    name: "Royal Treats Hamper",
    price: 6499,
    description: "A grand, royal-worthy presentation packed with the absolute sheer luxury of gourmet and wellness goods.",
    image: "/images/royal-treats-hamper.jpg",
    category: "Luxury",
    items: [
      "Premium Cavia & Crackers",
      "24k Gold Flake Chocolates",
      "Imported Truffle Cheese",
      "Crystal Candle Holder",
      "Lavish Velvet Gift Box"
    ],
    whyLoveIt: [
      "The pinnacle of luxury gifting",
      "Extraordinary presentation",
      "Unforgettable unboxing experience",
      "Ideal for monumental occasions"
    ]
  }
];

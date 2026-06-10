export const chefs = [
  {
    id: 1,
    name: "Radha Nair",
    specialty: "Traditional Kerala Cuisine",
    story: "With 20 years of culinary experience, Radha brings authentic Kerala flavors to every dish. Her secret is using locally sourced ingredients and traditional cooking methods passed down through generations.",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=500&q=80&fit=crop",
    featured: true,
    experience: "20 years",
    specialties: ["Appam", "Stew", "Coconut Curry"],
  },
  {
    id: 2,
    name: "Asha Menon",
    specialty: "Homemade Idlies & Dosas",
    story: "Asha is known for her perfectly fluffy idlies and crispy dosas. She starts her day at 4 AM to prepare fresh batter using organic ingredients, ensuring quality in every bite.",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=500&q=80&fit=crop",
    featured: true,
    experience: "15 years",
    specialties: ["Idlies", "Dosas", "Sambhar"],
  },
  {
    id: 3,
    name: "Priya Kumaran",
    specialty: "Fusion Snacks & Bakes",
    story: "Priya combines traditional recipes with modern twists, creating innovative snacks that delight everyone. Her passion for experimentation has made her a favorite among health-conscious customers.",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80&fit=crop",
    featured: true,
    experience: "12 years",
    specialties: ["Protein Snacks", "Whole Grain Bakes", "Sugar-Free Treats"],
  },
  {
    id: 4,
    name: "Lakshmi Iyer",
    specialty: "South Indian Sweets",
    story: "A master of traditional South Indian sweets, Lakshmi uses only premium ingredients and time-honored recipes. Her payasams and laddoos are made fresh every day.",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=80&fit=crop",
    featured: false,
    experience: "18 years",
    specialties: ["Payasam", "Laddoos", "Halwa"],
  },
  {
    id: 5,
    name: "Anjali Sharma",
    specialty: "Continental & Indian Fusion",
    story: "Anjali brings a global perspective to Indian cuisine, creating dishes that appeal to modern palates while maintaining authentic flavors and nutritional value.",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500&q=80&fit=crop",
    featured: false,
    experience: "10 years",
    specialties: ["Wraps", "Bowls", "Light Mains"],
  },
  {
    id: 6,
    name: "Divya Pillai",
    specialty: "Beverages & Chai Blends",
    story: "Divya's specialty chai blends have become Chaikaari's signature. She sources premium teas and creates custom blends that warm the soul and delight the senses.",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1565600515792-e4d2d16cb12a?w=500&q=80&fit=crop",
    featured: false,
    experience: "8 years",
    specialties: ["Chai Blends", "Herbal Teas", "Masala Drinks"],
  }
];

export const menuItems = [
  // Signature Idlies
  {
    id: 101,
    name: "Classic Idly",
    category: "Signature Idlies",
    description: "Soft and fluffy steamed rice cakes served with sambhar and chutney",
    price: 50,
    image: "https://images.unsplash.com/photo-1645002066862-91d7a9fb3e33?w=400&h=300&fit=crop",
    availability: true,
    chef: "Asha Menon"
  },
  {
    id: 102,
    name: "Paneer Idly",
    category: "Signature Idlies",
    description: "Soft idlies infused with cottage cheese for extra nutrition and flavor",
    price: 70,
    image: "https://images.unsplash.com/photo-1645002066862-91d7a9fb3e33?w=400&h=300&fit=crop",
    availability: true,
    chef: "Asha Menon"
  },
  {
    id: 103,
    name: "Spinach Idly",
    category: "Signature Idlies",
    description: "Healthy green idlies made with spinach and fresh spices",
    price: 60,
    image: "https://images.unsplash.com/photo-1645002066862-91d7a9fb3e33?w=400&h=300&fit=crop",
    availability: true,
    chef: "Asha Menon"
  },

  // Breakfast Specials
  {
    id: 201,
    name: "Masala Dosa",
    category: "Breakfast Specials",
    description: "Crispy dosa filled with spiced potato curry, served with sambhar and chutney",
    price: 80,
    image: "https://images.unsplash.com/photo-1585238341710-4dd0cc169f31?w=400&h=300&fit=crop",
    availability: true,
    chef: "Asha Menon"
  },
  {
    id: 202,
    name: "Cheese Dosa",
    category: "Breakfast Specials",
    description: "Crispy dosa loaded with melted cheese and vegetables",
    price: 100,
    image: "https://images.unsplash.com/photo-1585238341710-4dd0cc169f31?w=400&h=300&fit=crop",
    availability: true,
    chef: "Priya Kumaran"
  },
  {
    id: 203,
    name: "Appam with Stew",
    category: "Breakfast Specials",
    description: "Fluffy appam served with creamy coconut vegetable stew",
    price: 90,
    image: "https://images.unsplash.com/photo-1585238341710-4dd0cc169f31?w=400&h=300&fit=crop",
    availability: true,
    chef: "Radha Nair"
  },

  // Homemade Snacks
  {
    id: 301,
    name: "Banana Chips",
    category: "Homemade Snacks",
    description: "Crispy home-fried banana chips with a touch of salt and spices",
    price: 60,
    image: "https://images.unsplash.com/photo-1599599810694-f3ee8f83664e?w=400&h=300&fit=crop",
    availability: true,
    chef: "Priya Kumaran"
  },
  {
    id: 302,
    name: "Murukku",
    category: "Homemade Snacks",
    description: "Crunchy spiral-shaped snack made with rice flour and lentils",
    price: 70,
    image: "https://images.unsplash.com/photo-1599599810694-f3ee8f83664e?w=400&h=300&fit=crop",
    availability: true,
    chef: "Radha Nair"
  },
  {
    id: 303,
    name: "Sweet Potato Chakli",
    category: "Homemade Snacks",
    description: "Nutritious spiral snack made with sweet potato and gram flour",
    price: 75,
    image: "https://images.unsplash.com/photo-1599599810694-f3ee8f83664e?w=400&h=300&fit=crop",
    availability: true,
    chef: "Priya Kumaran"
  },

  // Traditional Kerala Dishes
  {
    id: 401,
    name: "Coconut Curry",
    category: "Traditional Kerala Dishes",
    description: "Rich and creamy curry made with fresh coconut, vegetables, and traditional spices",
    price: 120,
    image: "https://images.unsplash.com/photo-1596694145788-71d440b7fb30?w=400&h=300&fit=crop",
    availability: true,
    chef: "Radha Nair"
  },
  {
    id: 402,
    name: "Erissery",
    category: "Traditional Kerala Dishes",
    description: "Pumpkin and lentil curry with roasted coconut and cumin seeds",
    price: 110,
    image: "https://images.unsplash.com/photo-1596694145788-71d440b7fb30?w=400&h=300&fit=crop",
    availability: true,
    chef: "Radha Nair"
  },
  {
    id: 403,
    name: "Kerala Fish Curry",
    category: "Traditional Kerala Dishes",
    description: "Fish cooked in coconut broth with traditional Kerala spices",
    price: 150,
    image: "https://images.unsplash.com/photo-1596694145788-71d440b7fb30?w=400&h=300&fit=crop",
    availability: false,
    chef: "Radha Nair"
  },

  // Tea & Beverages
  {
    id: 501,
    name: "Chaikaari Special Chai",
    category: "Tea & Beverages",
    description: "Our signature blend with perfectly balanced spices and premium tea",
    price: 40,
    image: "https://images.unsplash.com/photo-1597318972674-0fd46e2e8c9f?w=400&h=300&fit=crop",
    availability: true,
    chef: "Divya Pillai"
  },
  {
    id: 502,
    name: "Ginger Turmeric Tea",
    category: "Tea & Beverages",
    description: "Warm and healing herbal tea with ginger, turmeric, and black pepper",
    price: 45,
    image: "https://images.unsplash.com/photo-1597318972674-0fd46e2e8c9f?w=400&h=300&fit=crop",
    availability: true,
    chef: "Divya Pillai"
  },
  {
    id: 503,
    name: "Fresh Lemonade",
    category: "Tea & Beverages",
    description: "Refreshing freshly squeezed lemon juice with a touch of honey",
    price: 35,
    image: "https://images.unsplash.com/photo-1597318972674-0fd46e2e8c9f?w=400&h=300&fit=crop",
    availability: true,
    chef: "Divya Pillai"
  },

  // Desserts
  {
    id: 601,
    name: "Mango Payasam",
    category: "Desserts",
    description: "Creamy traditional payasam made with fresh mangoes and khoya",
    price: 85,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    availability: true,
    chef: "Lakshmi Iyer"
  },
  {
    id: 602,
    name: "Coconut Laddoo",
    category: "Desserts",
    description: "Sweet coconut balls made with fresh coconut and jaggery",
    price: 60,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    availability: true,
    chef: "Lakshmi Iyer"
  },
  {
    id: 603,
    name: "Chocolate Halwa",
    category: "Desserts",
    description: "Rich chocolate halwa made with whole wheat flour and dry fruits",
    price: 70,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
    availability: true,
    chef: "Lakshmi Iyer"
  }
];

export const reviews = [
  {
    id: 1,
    name: "Rajesh Kumar",
    rating: 5,
    comment: "The idlies at Chaikaari are absolutely perfect! Soft, fluffy, and just the right amount of flavor. The chai is also amazing. Highly recommended!",
    date: "June 2024"
  },
  {
    id: 2,
    name: "Priya Singh",
    rating: 5,
    comment: "Finally found authentic homemade food that tastes just like my grandmother's cooking. The chefs here are truly talented. Will definitely visit again!",
    date: "May 2024"
  },
  {
    id: 3,
    name: "Arun Nair",
    rating: 4,
    comment: "Great concept of supporting home chefs. The food quality is excellent and the prices are very reasonable. Love the community vibe here.",
    date: "May 2024"
  },
  {
    id: 4,
    name: "Neha Gupta",
    rating: 5,
    comment: "Visited Chaikaari last week and was impressed by the fusion snacks. Priya's creativity with traditional recipes is commendable. Loved it!",
    date: "April 2024"
  },
  {
    id: 5,
    name: "Vikram Sharma",
    rating: 4,
    comment: "Good experience overall. The dosa was crispy and the sambhar was flavorful. Service was friendly. Will recommend to friends.",
    date: "April 2024"
  },
  {
    id: 6,
    name: "Anjali Menon",
    rating: 5,
    comment: "I'm impressed by how Chaikaari supports local talent. Every dish tells a story. The appam with stew is a must-try. Best cafe in Trivandrum!",
    date: "March 2024"
  },
  {
    id: 7,
    name: "Ravi Prasad",
    rating: 4,
    comment: "Nice ambience and authentic food. The chai blends are unique and refreshing. Prices are pocket-friendly.",
    date: "March 2024"
  },
  {
    id: 8,
    name: "Sneha Reddy",
    rating: 5,
    comment: "This place has become my regular spot. The payasam is to die for, and the chefs are so welcoming. Truly a gem in Trivandrum!",
    date: "February 2024"
  }
];

export const offers = [
  {
    id: 1,
    title: "Weekend Special – Buy 2 Get 1 Free",
    description: "Order any 2 snacks on weekends and get a third one free. Mix and match from our snacks menu.",
    discount: "BUY 2 GET 1",
    validity: "Valid till 30 June",
    image: "https://images.unsplash.com/photo-1556741738-b6a63e27c4df?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Chai Lover's Bundle",
    description: "Buy any chai with a snack and get 20% discount on the total bill",
    discount: "20% OFF",
    validity: "Valid till 15 July",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Chef Spotlight - Radha's Special",
    description: "Try Radha Nair's special coconut curry with rice and get a free chai",
    discount: "FREE CHAI",
    validity: "Valid till 22 June",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Morning Glory - Early Bird Discount",
    description: "Visit before 8 AM and enjoy 25% off on breakfast items",
    discount: "25% OFF",
    validity: "Valid till 30 July",
    image: "https://images.unsplash.com/photo-1533521252744-7acc3ac36309?w=400&h=300&fit=crop"
  }
];

export const galleryImages = [
  {
    id: 1,
    title: "Signature Idlies",
    category: "Food",
    image: "https://images.unsplash.com/photo-1645002066862-91d7a9fb3e33?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Cafe Ambience",
    category: "Ambience",
    image: "https://images.unsplash.com/photo-1514432324607-2e467f4af445?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Chef at Work",
    category: "Chefs",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Dosa Preparation",
    category: "Food",
    image: "https://images.unsplash.com/photo-1585238341710-4dd0cc169f31?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Customer Experience",
    category: "Community",
    image: "https://images.unsplash.com/photo-1552566652-dbe3b36ba3c7?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    title: "Fresh Ingredients",
    category: "Food",
    image: "https://images.unsplash.com/photo-1488459716781-6c1d4646fee5?w=400&h=300&fit=crop"
  },
  {
    id: 7,
    title: "Team Moment",
    category: "Chefs",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=300&fit=crop"
  },
  {
    id: 8,
    title: "Evening Vibes",
    category: "Ambience",
    image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=300&fit=crop"
  },
  {
    id: 9,
    title: "Special Event",
    category: "Events",
    image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=400&h=300&fit=crop"
  }
];
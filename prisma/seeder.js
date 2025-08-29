// prisma/seeder.js
// Seeder script for campus-market: creates at least 20 products with categories and featured flags
// Run with: node prisma/seeder.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const categories = [
  'Electronics', 'Books', 'Clothing', 'Home', 'Toys', 'Sports', 'Beauty', 'Garden',
  'Automotive', 'Music', 'Health', 'Office', 'Pets', 'Groceries', 'Shoes', 'Jewelry',
  'Games', 'Outdoors', 'Baby', 'Tools'
];

const products = [
  {
    name: 'Wireless Headphones',
    description: 'Noise-cancelling over-ear headphones with Bluetooth connectivity.',
    price: 12999,
    image: 'https://source.unsplash.com/featured/?headphones',
    stock: 25,
    category: 'Electronics',
    featured: true
  },
  {
    name: 'Smart LED Lamp',
    description: 'Color-changing LED lamp with app control.',
    price: 3999,
    image: 'https://source.unsplash.com/featured/?lamp',
    stock: 40,
    category: 'Home',
    featured: false
  },
  {
    name: 'Yoga Mat',
    description: 'Eco-friendly, non-slip yoga mat for all levels.',
    price: 2499,
    image: 'https://source.unsplash.com/featured/?yoga',
    stock: 60,
    category: 'Sports',
    featured: true
  },
  {
    name: 'Classic Novel',
    description: 'A timeless piece of literature for your collection.',
    price: 1599,
    image: 'https://source.unsplash.com/featured/?book',
    stock: 100,
    category: 'Books',
    featured: false
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable speaker with deep bass and long battery life.',
    price: 4999,
    image: 'https://source.unsplash.com/featured/?speaker',
    stock: 35,
    category: 'Electronics',
    featured: true
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight shoes designed for comfort and speed.',
    price: 6999,
    image: 'https://source.unsplash.com/featured/?shoes',
    stock: 50,
    category: 'Shoes',
    featured: false
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Keeps drinks cold for 24 hours or hot for 12.',
    price: 1999,
    image: 'https://source.unsplash.com/featured/?bottle',
    stock: 80,
    category: 'Outdoors',
    featured: false
  },
  {
    name: 'Board Game',
    description: 'Fun for the whole family, ages 8 and up.',
    price: 3499,
    image: 'https://source.unsplash.com/featured/?boardgame',
    stock: 30,
    category: 'Games',
    featured: true
  },
  {
    name: 'Organic Face Cream',
    description: 'Hydrating cream with natural ingredients.',
    price: 2999,
    image: 'https://source.unsplash.com/featured/?facecream',
    stock: 45,
    category: 'Beauty',
    featured: false
  },
  {
    name: 'Pet Bed',
    description: 'Soft and cozy bed for small to medium pets.',
    price: 2599,
    image: 'https://source.unsplash.com/featured/?petbed',
    stock: 20,
    category: 'Pets',
    featured: false
  },
  {
    name: 'Electric Drill',
    description: 'Cordless drill with multiple speed settings.',
    price: 7999,
    image: 'https://source.unsplash.com/featured/?drill',
    stock: 15,
    category: 'Tools',
    featured: true
  },
  {
    name: 'Baby Stroller',
    description: 'Lightweight and foldable stroller for easy travel.',
    price: 15999,
    image: 'https://source.unsplash.com/featured/?stroller',
    stock: 10,
    category: 'Baby',
    featured: false
  },
  {
    name: 'Acoustic Guitar',
    description: 'Full-size guitar with rich sound for beginners and pros.',
    price: 11999,
    image: 'https://source.unsplash.com/featured/?guitar',
    stock: 12,
    category: 'Music',
    featured: true
  },
  {
    name: 'Office Chair',
    description: 'Ergonomic chair with lumbar support.',
    price: 8999,
    image: 'https://source.unsplash.com/featured/?officechair',
    stock: 18,
    category: 'Office',
    featured: false
  },
  {
    name: 'Diamond Necklace',
    description: 'Elegant necklace with certified diamonds.',
    price: 49999,
    image: 'https://source.unsplash.com/featured/?necklace',
    stock: 5,
    category: 'Jewelry',
    featured: true
  },
  {
    name: 'Garden Tools Set',
    description: 'Complete set for all your gardening needs.',
    price: 3499,
    image: 'https://source.unsplash.com/featured/?gardentools',
    stock: 22,
    category: 'Garden',
    featured: false
  },
  {
    name: 'Organic Coffee Beans',
    description: 'Freshly roasted, fair-trade coffee beans.',
    price: 1799,
    image: 'https://source.unsplash.com/featured/?coffee',
    stock: 60,
    category: 'Groceries',
    featured: false
  },
  {
    name: 'Car Vacuum Cleaner',
    description: 'Portable vacuum for car interiors.',
    price: 2999,
    image: 'https://source.unsplash.com/featured/?carvacuum',
    stock: 25,
    category: 'Automotive',
    featured: false
  },
  {
    name: 'Adjustable Dumbbells',
    description: 'Space-saving weights for home workouts.',
    price: 10999,
    image: 'https://source.unsplash.com/featured/?dumbbells',
    stock: 14,
    category: 'Health',
    featured: true
  },
  {
    name: 'Kids Toy Car',
    description: 'Ride-on car for kids ages 3-6.',
    price: 5999,
    image: 'https://source.unsplash.com/featured/?toycar',
    stock: 16,
    category: 'Toys',
    featured: false
  }
];

async function main() {
  console.log('Seeding products...');
  await prisma.product.deleteMany(); // Clear existing products
  for (const data of products) {
    await prisma.product.create({ data });
  }
  console.log('Seed complete!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

// prisma/seed.ts
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: "Classic Sneakers",
        description: "Comfortable and stylish sneakers for everyday wear.",
        price: 4999,
        stock: 15,
        image: "https://images.unsplash.com/photo-1517260911205-8a3b66e1f7b2?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Leather Backpack",
        description: "Durable leather backpack for work or travel.",
        price: 7999,
        stock: 8,
        image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Wireless Headphones",
        description: "Noise-cancelling over-ear headphones with long battery life.",
        price: 12999,
        stock: 20,
        image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Smart Watch",
        description: "Track your fitness and notifications on the go.",
        price: 9999,
        stock: 12,
        image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Mountain Bike",
        description: "Rugged mountain bike for all terrains.",
        price: 24999,
        stock: 5,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Coffee Maker",
        description: "Brew the perfect cup every morning.",
        price: 2999,
        stock: 18,
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Yoga Mat",
        description: "Non-slip yoga mat for all your workouts.",
        price: 1999,
        stock: 30,
        image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Sunglasses",
        description: "UV-protected stylish sunglasses.",
        price: 2999,
        stock: 25,
        image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Bluetooth Speaker",
        description: "Portable speaker with deep bass.",
        price: 3499,
        stock: 22,
        image: "https://images.unsplash.com/photo-1512446733611-9099a758e082?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Desk Lamp",
        description: "LED desk lamp with adjustable brightness.",
        price: 1599,
        stock: 14,
        image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Running Shoes",
        description: "Lightweight shoes for running.",
        price: 5999,
        stock: 17,
        image: "https://images.unsplash.com/photo-1515548212235-6f2c8c7b2a6b?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Travel Mug",
        description: "Insulated mug for hot and cold drinks.",
        price: 1299,
        stock: 40,
        image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Gaming Mouse",
        description: "High precision mouse for gaming.",
        price: 3999,
        stock: 10,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Wireless Charger",
        description: "Fast wireless charging pad.",
        price: 2499,
        stock: 28,
        image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Fitness Tracker",
        description: "Track your daily activity and health.",
        price: 6999,
        stock: 19,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Laptop Stand",
        description: "Ergonomic stand for laptops.",
        price: 2199,
        stock: 16,
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Water Bottle",
        description: "Reusable stainless steel bottle.",
        price: 999,
        stock: 35,
        image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Portable Fan",
        description: "USB rechargeable mini fan.",
        price: 1799,
        stock: 23,
        image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Notebook",
        description: "Hardcover ruled notebook.",
        price: 799,
        stock: 50,
        image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
      },
      {
        name: "Desk Organizer",
        description: "Keep your desk tidy and organized.",
        price: 1899,
        stock: 12,
        image: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=400&q=80",
      },
    ],
  });
  console.log("Seeded 20 products");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

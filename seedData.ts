import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/database';
import Product from '../models/Product';

dotenv.config();

const products = [
  {
    id: 'dy-banana',
    category: 'drinking-yoghurt',
    name: 'Drinking Yoghurt',
    flavor: 'Banana',
    sizes: [
      { size: '35cl', price: 2000, stock: 100 },
      { size: '50cl', price: 2500, stock: 80 },
      { size: '1 Liter', price: 4500, stock: 50 },
    ],
    image: 'https://example.com/images/dy-banana.jpg',
    description: 'Creamy drinking yoghurt with banana flavor.',
    benefits: ['Probiotics', 'Calcium-rich', 'Great taste'],
    featured: true,
  },
  {
    id: 'gy-plain',
    category: 'greek-yoghurt',
    name: 'Greek Yoghurt',
    flavor: 'Plain',
    sizes: [
      { size: '35cl', price: 2200, stock: 120 },
      { size: '50cl', price: 2800, stock: 100 },
    ],
    image: 'https://example.com/images/gy-plain.jpg',
    description: 'Thick, rich Greek yoghurt with no added sugar.',
    benefits: ['High protein', 'Low sugar'],
    featured: false,
  },
  {
    id: 'sp-fruit-parfait',
    category: 'specialty',
    name: 'Fruit Parfait',
    flavor: 'Mixed Fruit',
    sizes: [
      { size: '50cl', price: 3500, stock: 60 },
    ],
    image: 'https://example.com/images/sp-fruit-parfait.jpg',
    description: 'Yoghurt layered with granola and mixed fruits.',
    benefits: ['Energy boost', 'Balanced snack'],
    featured: true,
  },
];

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    const inserted = await Product.insertMany(products);
    console.log(`Seeded ${inserted.length} products`);
  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

seed();
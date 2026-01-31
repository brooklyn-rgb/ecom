// lib/db/debugData.ts
import mongoose from 'mongoose';
import Product from '@/lib/models/Product';
import Category from '@/lib/models/Category';
import connectDB from '@/lib/db/mongodb';

async function debugDatabase() {
  try {
    console.log('🔍 Debugging database...');
    
    await connectDB();
    
    // Check categories
    const categories = await Category.find({});
    console.log(`📚 Categories found: ${categories.length}`);
    categories.forEach(cat => {
      console.log(`  - ${cat.name} (${cat.slug})`);
    });
    
    // Check products with different queries
    console.log('\n🔎 Checking products...');
    
    // 1. Total products
    const totalProducts = await Product.countDocuments();
    console.log(`📦 Total products: ${totalProducts}`);
    
    // 2. Check specific queries
    const featuredProducts = await Product.find({ isFeatured: true });
    console.log(`⭐ Featured products: ${featuredProducts.length}`);
    
    const activeProducts = await Product.find({ status: 'active' });
    console.log(`✅ Active products: ${activeProducts.length}`);
    
    const inStockProducts = await Product.find({ stock: { $gt: 0 } });
    console.log(`📊 In-stock products: ${inStockProducts.length}`);
    
    // Combined query
    const combinedQuery = await Product.find({
      isFeatured: true,
      status: 'active',
      stock: { $gt: 0 }
    });
    console.log(`🎯 Combined query results: ${combinedQuery.length}`);
    
    // Show sample of featured products
    if (featuredProducts.length > 0) {
      console.log('\n📝 Sample featured products:');
      featuredProducts.slice(0, 3).forEach((product, i) => {
        console.log(`  ${i + 1}. ${product.name}`);
        console.log(`     Featured: ${product.isFeatured}, Status: ${product.status}, Stock: ${product.stock}`);
        console.log(`     Category: ${product.category}`);
      });
    } else {
      console.log('\n⚠️ No featured products found! Checking all products...');
      const allProducts = await Product.find({}).limit(3);
      allProducts.forEach((product, i) => {
        console.log(`  ${i + 1}. ${product.name}`);
        console.log(`     Featured: ${product.isFeatured}, Status: ${product.status}, Stock: ${product.stock}`);
        console.log(`     Category: ${product.category}`);
      });
    }
    
    // Check if there are any products at all
    if (totalProducts === 0) {
      console.log('\n❌ No products in database!');
      console.log('Make sure your seed script is creating products.');
    }
    
    await mongoose.disconnect();
    console.log('\n✅ Debug complete!');
    
  } catch (error) {
    console.error('❌ Debug error:', error);
    process.exit(1);
  }
}

debugDatabase();
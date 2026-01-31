// fix-indexes.js - Place this in your project root
const { MongoClient } = require('mongodb');

async function fixIndexes() {
  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    console.error('❌ MONGODB_URI is not set. Run with: MONGODB_URI=your_uri node fix-indexes.js');
    process.exit(1);
  }

  console.log('🔗 Connecting to MongoDB...');
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('✅ Connected successfully');
    
    const db = client.db();
    const collection = db.collection('products');
    
    // Get current indexes
    console.log('📊 Getting current indexes...');
    const indexes = await collection.indexes();
    
    console.log('\n📋 Current indexes on "products" collection:');
    indexes.forEach((idx, i) => {
      console.log(`${i + 1}. ${idx.name}:`, idx.key);
    });
    
    // Check for duplicate slug indexes
    const slugIndexes = indexes.filter(idx => idx.key.slug === 1);
    console.log(`\n🔍 Found ${slugIndexes.length} slug index(es)`);
    
    if (slugIndexes.length > 1) {
      console.log('⚠️  Found duplicate slug indexes. Removing duplicates...');
      // Keep the first one (usually "_id_"), drop others
      for (let i = 1; i < slugIndexes.length; i++) {
        const indexName = slugIndexes[i].name;
        try {
          await collection.dropIndex(indexName);
          console.log(`✓ Dropped duplicate index: ${indexName}`);
        } catch (err) {
          console.log(`⚠️  Could not drop index ${indexName}:`, err.message);
        }
      }
    } else if (slugIndexes.length === 1) {
      console.log('✅ No duplicate slug indexes found.');
    } else {
      console.log('ℹ️  No slug indexes found.');
    }
    
    // Also check for other common duplicates
    console.log('\n🧹 Checking for other potential duplicates...');
    const indexMap = new Map();
    indexes.forEach(idx => {
      const key = JSON.stringify(idx.key);
      if (indexMap.has(key)) {
        console.log(`⚠️  Duplicate index found for key ${key}`);
        console.log(`   - ${indexMap.get(key).name}`);
        console.log(`   - ${idx.name}`);
      } else {
        indexMap.set(key, idx);
      }
    });
    
    console.log('\n✅ Index fix completed!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.close();
    console.log('🔒 Connection closed');
  }
}

// Run the function
fixIndexes().catch(console.error);
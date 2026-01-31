// lib/db/migrations/index.ts - Database Migrations
import { connectDatabase } from '../index';
import { Product, Category, Order, User } from '../models';

export interface Migration {
  id: string;
  name: string;
  description: string;
  up: () => Promise<void>;
  down: () => Promise<void>;
  createdAt: Date;
}

class MigrationManager {
  private migrations: Migration[] = [];
  
  constructor() {
    this.loadMigrations();
  }
  
  private loadMigrations(): void {
    this.migrations = [
      {
        id: '001_initial_schema',
        name: 'Initial Database Schema',
        description: 'Create initial database schema with indexes',
        createdAt: new Date('2024-01-01'),
        up: async () => {
          console.log('Running migration: Initial Database Schema');
          
          // Create indexes for all models
          await Product.createIndexes();
          await Category.createIndexes();
          await Order.createIndexes();
          await User.createIndexes();
          
          console.log('✅ Created initial indexes');
        },
        down: async () => {
          console.log('Rolling back: Initial Database Schema');
          
          // Drop all collections
          const collections = ['products', 'categories', 'orders', 'users'];
          for (const collection of collections) {
            await mongoose.connection.db.collection(collection).drop();
          }
          
          console.log('✅ Dropped all collections');
        },
      },
      {
        id: '002_add_wishlist_feature',
        name: 'Add Wishlist Feature',
        description: 'Add wishlist functionality to users',
        createdAt: new Date('2024-01-15'),
        up: async () => {
          console.log('Running migration: Add Wishlist Feature');
          
          // Add wishlist field to users
          await mongoose.connection.db.collection('users').updateMany(
            {},
            { $set: { wishlist: [] } }
          );
          
          console.log('✅ Added wishlist field to users');
        },
        down: async () => {
          console.log('Rolling back: Add Wishlist Feature');
          
          // Remove wishlist field
          await mongoose.connection.db.collection('users').updateMany(
            {},
            { $unset: { wishlist: '' } }
          );
          
          console.log('✅ Removed wishlist field from users');
        },
      },
      {
        id: '003_add_product_views',
        name: 'Add Product Views Tracking',
        description: 'Add view count tracking to products',
        createdAt: new Date('2024-01-20'),
        up: async () => {
          console.log('Running migration: Add Product Views Tracking');
          
          // Add views field to products
          await mongoose.connection.db.collection('products').updateMany(
            {},
            { $set: { views: 0 } }
          );
          
          console.log('✅ Added views tracking to products');
        },
        down: async () => {
          console.log('Rolling back: Add Product Views Tracking');
          
          // Remove views field
          await mongoose.connection.db.collection('products').updateMany(
            {},
            { $unset: { views: '' } }
          );
          
          console.log('✅ Removed views tracking from products');
        },
      },
      // Add more migrations here...
    ];
  }
  
  async runMigrations(): Promise<void> {
    console.log('🚀 Running database migrations...');
    
    await connectDatabase();
    
    const appliedMigrations = await this.getAppliedMigrations();
    
    for (const migration of this.migrations) {
      if (!appliedMigrations.includes(migration.id)) {
        console.log(`\n▶️ Running migration: ${migration.name}`);
        console.log(`📝 ${migration.description}`);
        
        try {
          await migration.up();
          await this.recordMigration(migration.id);
          console.log(`✅ Migration ${migration.id} completed successfully`);
        } catch (error) {
          console.error(`❌ Migration ${migration.id} failed:`, error);
          throw error;
        }
      }
    }
    
    console.log('\n✅ All migrations completed successfully!');
  }
  
  async rollbackMigration(migrationId: string): Promise<void> {
    console.log(`🔄 Rolling back migration: ${migrationId}`);
    
    await connectDatabase();
    
    const migration = this.migrations.find(m => m.id === migrationId);
    if (!migration) {
      throw new Error(`Migration ${migrationId} not found`);
    }
    
    try {
      await migration.down();
      await this.removeMigrationRecord(migrationId);
      console.log(`✅ Migration ${migrationId} rolled back successfully`);
    } catch (error) {
      console.error(`❌ Rollback of ${migrationId} failed:`, error);
      throw error;
    }
  }
  
  private async getAppliedMigrations(): Promise<string[]> {
    try {
      const collection = mongoose.connection.db.collection('migrations');
      const records = await collection.find().toArray();
      return records.map(r => r.migrationId);
    } catch {
      return [];
    }
  }
  
  private async recordMigration(migrationId: string): Promise<void> {
    const collection = mongoose.connection.db.collection('migrations');
    await collection.insertOne({
      migrationId,
      appliedAt: new Date(),
    });
  }
  
  private async removeMigrationRecord(migrationId: string): Promise<void> {
    const collection = mongoose.connection.db.collection('migrations');
    await collection.deleteOne({ migrationId });
  }
  
  async getMigrationStatus(): Promise<{
    applied: Migration[];
    pending: Migration[];
  }> {
    const appliedIds = await this.getAppliedMigrations();
    
    return {
      applied: this.migrations.filter(m => appliedIds.includes(m.id)),
      pending: this.migrations.filter(m => !appliedIds.includes(m.id)),
    };
  }
}

export const migrationManager = new MigrationManager();
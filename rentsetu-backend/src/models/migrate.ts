import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

// Get database URL from environment
function getDatabaseUrl(): string | null {
  const dbUrl = process.env.DATABASE_URL;

  if (!dbUrl || dbUrl.includes('[YOUR-PASSWORD]')) {
    return null;
  }

  return dbUrl;
}

// Schema SQL - Creates all tables
const SCHEMA_SQL = `
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================
-- CATEGORIES TABLE
-- =====================
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  name_hi VARCHAR(100),
  slug VARCHAR(100) UNIQUE NOT NULL,
  icon VARCHAR(50),
  parent_id UUID REFERENCES categories(id),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- VENDORS TABLE
-- =====================
CREATE TABLE IF NOT EXISTS vendors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID,
  business_name VARCHAR(255) NOT NULL,
  business_name_hi VARCHAR(255),
  description TEXT,
  description_hi TEXT,
  gstin VARCHAR(15),
  pan_number VARCHAR(10),
  upi_id VARCHAR(100),
  bank_account_number VARCHAR(20),
  bank_ifsc VARCHAR(11),
  bank_name VARCHAR(100),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(6),
  is_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- USERS TABLE
-- =====================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT, -- Made nullable for legacy/Supabase users, but we will use it for custom auth
  phone VARCHAR(15),
  full_name VARCHAR(255),
  company_name VARCHAR(255),
  gstin VARCHAR(15),
  role VARCHAR(20) DEFAULT 'customer',
  preferred_language VARCHAR(5) DEFAULT 'en',
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- PRODUCTS TABLE
-- =====================
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vendor_id UUID REFERENCES vendors(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id),
  name VARCHAR(255) NOT NULL,
  name_hi VARCHAR(255),
  description TEXT,
  description_hi TEXT,
  slug VARCHAR(255) UNIQUE NOT NULL,
  hourly_rate DECIMAL(10,2),
  daily_rate DECIMAL(10,2) NOT NULL,
  weekly_rate DECIMAL(10,2),
  monthly_rate DECIMAL(10,2),
  security_deposit DECIMAL(10,2) DEFAULT 0,
  quantity_total INTEGER DEFAULT 1,
  quantity_available INTEGER DEFAULT 1,
  images JSONB DEFAULT '[]',
  specifications JSONB DEFAULT '{}',
  is_published BOOLEAN DEFAULT FALSE,
  is_featured BOOLEAN DEFAULT FALSE,
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(6),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- RENTAL ORDERS TABLE
-- =====================
CREATE TABLE IF NOT EXISTS rental_orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_number VARCHAR(20) UNIQUE NOT NULL,
  customer_id UUID REFERENCES users(id),
  vendor_id UUID REFERENCES vendors(id),
  rental_start TIMESTAMP WITH TIME ZONE NOT NULL,
  rental_end TIMESTAMP WITH TIME ZONE NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  cgst_amount DECIMAL(10,2) DEFAULT 0,
  sgst_amount DECIMAL(10,2) DEFAULT 0,
  igst_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  security_deposit DECIMAL(10,2) DEFAULT 0,
  payment_method VARCHAR(20),
  payment_status VARCHAR(20) DEFAULT 'pending',
  status VARCHAR(30) DEFAULT 'draft',
  delivery_address JSONB,
  pickup_location JSONB,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- ORDER ITEMS TABLE
-- =====================
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES rental_orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INTEGER DEFAULT 1,
  rate_type VARCHAR(10),
  unit_price DECIMAL(10,2) NOT NULL,
  duration INTEGER NOT NULL,
  line_total DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- PAYMENTS TABLE
-- =====================
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES rental_orders(id),
  amount DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(20) NOT NULL,
  utr_number VARCHAR(50),
  screenshot_url TEXT,
  status VARCHAR(20) DEFAULT 'pending',
  verified_by UUID,
  verified_at TIMESTAMP WITH TIME ZONE,
  verification_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- INVOICES TABLE
-- =====================
CREATE TABLE IF NOT EXISTS invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES rental_orders(id),
  invoice_number VARCHAR(20) UNIQUE NOT NULL,
  subtotal DECIMAL(10,2) NOT NULL,
  cgst_amount DECIMAL(10,2) DEFAULT 0,
  sgst_amount DECIMAL(10,2) DEFAULT 0,
  igst_amount DECIMAL(10,2) DEFAULT 0,
  total_amount DECIMAL(10,2) NOT NULL,
  paid_amount DECIMAL(10,2) DEFAULT 0,
  balance_due DECIMAL(10,2),
  status VARCHAR(20) DEFAULT 'draft',
  due_date DATE,
  paid_date DATE,
  pdf_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- REVIEWS TABLE
-- =====================
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  order_id UUID REFERENCES rental_orders(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title VARCHAR(255),
  comment TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- WISHLIST TABLE
-- =====================
CREATE TABLE IF NOT EXISTS wishlist (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- =====================
-- RESERVATIONS TABLE
-- =====================
CREATE TABLE IF NOT EXISTS reservations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id),
  order_id UUID REFERENCES rental_orders(id),
  quantity INTEGER DEFAULT 1,
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  end_date TIMESTAMP WITH TIME ZONE NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================
-- INDEXES
-- =====================
CREATE INDEX IF NOT EXISTS idx_products_vendor ON products(vendor_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_published ON products(is_published) WHERE is_published = TRUE;
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON rental_orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_vendor ON rental_orders(vendor_id);
`;

// Seed data SQL - Uses valid hex UUIDs (a=vendor, b=product, c=category)
const SEED_SQL = `
-- Insert categories (c is valid hex)
INSERT INTO categories (id, name, name_hi, slug, icon) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Cameras', 'कैमरा', 'cameras', 'camera'),
  ('c1000000-0000-0000-0000-000000000002', 'Electronics', 'इलेक्ट्रॉनिक्स', 'electronics', 'laptop'),
  ('c1000000-0000-0000-0000-000000000003', 'Event Equipment', 'इवेंट उपकरण', 'event-equipment', 'speaker'),
  ('c1000000-0000-0000-0000-000000000004', 'Tools', 'औजार', 'tools', 'wrench'),
  ('c1000000-0000-0000-0000-000000000005', 'Furniture', 'फर्नीचर', 'furniture', 'sofa'),
  ('c1000000-0000-0000-0000-000000000006', 'Vehicles', 'वाहन', 'vehicles', 'car'),
  ('c1000000-0000-0000-0000-000000000007', 'Sports', 'खेल', 'sports', 'dumbbell'),
  ('c1000000-0000-0000-0000-000000000008', 'Musical Instruments', 'वाद्य यंत्र', 'musical-instruments', 'music')
ON CONFLICT (slug) DO NOTHING;

-- Insert demo vendors (a is valid hex - replacing v)
INSERT INTO vendors (id, business_name, business_name_hi, description, upi_id, city, state, pincode, is_verified, is_active) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'RentSetu Demo Store', 'रेंटसेतु डेमो स्टोर', 'Demo vendor for testing', 'demo@upi', 'Mumbai', 'Maharashtra', '400001', true, true),
  ('a1000000-0000-0000-0000-000000000002', 'Delhi Camera Rentals', 'दिल्ली कैमरा रेंटल', 'Professional camera equipment rentals in Delhi', 'delhi.camera@upi', 'New Delhi', 'Delhi', '110001', true, true),
  ('a1000000-0000-0000-0000-000000000003', 'Bangalore Tech Hub', 'बैंगलोर टेक हब', 'Electronics and gadgets for rent in Bangalore', 'blr.tech@upi', 'Bangalore', 'Karnataka', '560001', true, true)
ON CONFLICT (id) DO NOTHING;

-- Insert sample products (b is valid hex - replacing p)
INSERT INTO products (id, vendor_id, category_id, name, name_hi, description, slug, hourly_rate, daily_rate, weekly_rate, security_deposit, quantity_total, quantity_available, images, is_published, is_featured, city, state) VALUES
('b1000000-0000-0000-0000-000000000001', 
 'a1000000-0000-0000-0000-000000000002', 
 'c1000000-0000-0000-0000-000000000001',
 'Canon EOS R5 Camera',
 'कैनन EOS R5 कैमरा',
 'Professional 45MP full-frame mirrorless camera with 8K video recording.',
 'canon-eos-r5-camera',
 500, 3000, 18000, 10000, 5, 3,
 '["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800"]',
 true, true, 'New Delhi', 'Delhi'),

('b1000000-0000-0000-0000-000000000002', 
 'a1000000-0000-0000-0000-000000000002', 
 'c1000000-0000-0000-0000-000000000001',
 'Sony A7 IV Mirrorless',
 'सोनी A7 IV मिररलेस',
 'Full-frame 33MP mirrorless camera with excellent low-light performance.',
 'sony-a7-iv-mirrorless',
 400, 2500, 15000, 8000, 3, 2,
 '["https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800"]',
 true, true, 'New Delhi', 'Delhi'),

('b1000000-0000-0000-0000-000000000003', 
 'a1000000-0000-0000-0000-000000000001', 
 'c1000000-0000-0000-0000-000000000001',
 'DJI Mavic 3 Pro Drone',
 'DJI मेविक 3 प्रो ड्रोन',
 'Professional drone with Hasselblad camera and 43-min flight time.',
 'dji-mavic-3-pro-drone',
 800, 5000, 30000, 20000, 2, 2,
 '["https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800"]',
 true, true, 'Mumbai', 'Maharashtra'),

('b1000000-0000-0000-0000-000000000004', 
 'a1000000-0000-0000-0000-000000000003', 
 'c1000000-0000-0000-0000-000000000002',
 'MacBook Pro 16-inch M3 Max',
 'मैकबुक प्रो 16-इंच M3 मैक्स',
 'Apple M3 Max chip, 36GB RAM. Perfect for video editing.',
 'macbook-pro-16-m3-max',
 NULL, 1500, 9000, 15000, 4, 2,
 '["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800"]',
 true, true, 'Bangalore', 'Karnataka'),

('b1000000-0000-0000-0000-000000000005', 
 'a1000000-0000-0000-0000-000000000003', 
 'c1000000-0000-0000-0000-000000000002',
 'iPad Pro 12.9" with M2',
 'आईपैड प्रो 12.9" M2 के साथ',
 'Latest iPad Pro with Liquid Retina XDR display.',
 'ipad-pro-12-9-m2',
 NULL, 800, 5000, 8000, 5, 4,
 '["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800"]',
 true, false, 'Bangalore', 'Karnataka'),

('b1000000-0000-0000-0000-000000000006', 
 'a1000000-0000-0000-0000-000000000001', 
 'c1000000-0000-0000-0000-000000000003',
 'JBL Professional PA System',
 'JBL प्रोफेशनल PA सिस्टम',
 'Complete PA system with speakers, subwoofer, and wireless mics.',
 'jbl-professional-pa-system',
 1000, 6000, 35000, 15000, 3, 2,
 '["https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800"]',
 true, true, 'Mumbai', 'Maharashtra'),

('b1000000-0000-0000-0000-000000000007', 
 'a1000000-0000-0000-0000-000000000002', 
 'c1000000-0000-0000-0000-000000000003',
 'LED Video Wall 10x6 ft',
 'LED वीडियो वॉल 10x6 फुट',
 'High-resolution indoor LED video wall with processor.',
 'led-video-wall-10x6',
 2000, 15000, 80000, 50000, 2, 1,
 '["https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800"]',
 true, true, 'New Delhi', 'Delhi'),

('b1000000-0000-0000-0000-000000000008', 
 'a1000000-0000-0000-0000-000000000001', 
 'c1000000-0000-0000-0000-000000000004',
 'Bosch Power Tools Kit',
 'बॉश पावर टूल्स किट',
 'Complete power tools set with drill, grinder, and accessories.',
 'bosch-power-tools-kit',
 NULL, 400, 2500, 2000, 10, 8,
 '["https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800"]',
 true, false, 'Mumbai', 'Maharashtra'),

('b1000000-0000-0000-0000-000000000009', 
 'a1000000-0000-0000-0000-000000000003', 
 'c1000000-0000-0000-0000-000000000007',
 'Camping Tent 6-Person',
 'कैम्पिंग टेंट 6-व्यक्ति',
 'Waterproof 6-person tent perfect for family camping trips.',
 'camping-tent-6-person',
 NULL, 600, 3500, 3000, 8, 6,
 '["https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800"]',
 true, false, 'Bangalore', 'Karnataka'),

('b1000000-0000-0000-0000-000000000010', 
 'a1000000-0000-0000-0000-000000000001', 
 'c1000000-0000-0000-0000-000000000002',
 'Dell 4K Monitor 32"',
 'डेल 4K मॉनिटर 32"',
 'Professional 32-inch 4K UHD monitor with USB-C hub.',
 'dell-4k-monitor-32',
 NULL, 500, 3000, 5000, 6, 5,
 '["https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800"]',
 true, false, 'Mumbai', 'Maharashtra')

ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  daily_rate = EXCLUDED.daily_rate,
  is_published = EXCLUDED.is_published;
`;

export async function runMigrations(): Promise<boolean> {
  const dbUrl = getDatabaseUrl();

  if (!dbUrl) {
    console.log('⚠️  DATABASE_URL not configured - skipping migrations');
    console.log('   Add DATABASE_URL to .env file');
    return false;
  }

  const pool = new Pool({
    connectionString: dbUrl,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 15000,
  });

  try {
    console.log('🔧 Running database migrations...');
    const maskedUrl = dbUrl.replace(/:[^:@]+@/, ':****@');
    console.log(`   Connecting to: ${maskedUrl}`);

    // Test connection
    const client = await pool.connect();
    console.log('   ✓ Connected to database');
    client.release();

    // Run schema SQL
    await pool.query(SCHEMA_SQL);

    // Ensure password_hash exists (for existing tables)
    await pool.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS password_hash TEXT;');

    // DISABLE RLS on all tables (to support Custom Auth without Supabase Tokens)
    const tables = [
      'users', 'vendors', 'products', 'categories', 'rental_orders',
      'order_items', 'payments', 'invoices', 'reservations', 'reviews', 'wishlist'
    ];
    for (const table of tables) {
      await pool.query(`ALTER TABLE ${table} DISABLE ROW LEVEL SECURITY;`);
    }

    console.log('✅ Database schema updated & RLS disabled for custom auth');

    // Run seed SQL
    await pool.query(SEED_SQL);
    console.log('   ✓ Seed data inserted');

    // Verify
    const result = await pool.query('SELECT COUNT(*) FROM products WHERE is_published = true');
    console.log(`   ✓ ${result.rows[0].count} products available`);

    console.log('✅ Database migrations complete!');
    return true;
  } catch (error: any) {
    console.error('❌ Migration failed:', error.message);
    if (error.code) {
      console.error('   Error code:', error.code);
    }
    return false;
  } finally {
    await pool.end();
  }
}

export { SCHEMA_SQL, SEED_SQL, getDatabaseUrl };

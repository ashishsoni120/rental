// Models barrel export
// Auto-initializes database on import

import { runMigrations, SCHEMA_SQL, SEED_SQL } from './migrate';
import { supabase } from '../config/supabase';

// Export all types
export * from './types';

// Export migration functions
export { runMigrations, SCHEMA_SQL, SEED_SQL };

// Database initialization function - runs on backend startup
export async function initializeDatabase(): Promise<void> {
    console.log('');
    console.log('🗄️  Database Initialization');
    console.log('─'.repeat(40));

    // Check if Supabase is configured
    if (!supabase) {
        console.log('⚠️  Supabase not configured');
        console.log('   Backend will use mock data');
        console.log('─'.repeat(40));
        return;
    }

    // Run migrations (creates schema + seeds data)
    const success = await runMigrations();

    if (!success) {
        console.log('');
        console.log('📌 To enable auto-migrations:');
        console.log('   Add DATABASE_URL to .env file');
        console.log('   Format: postgresql://user:pass@host:port/db');
        console.log('');
        console.log('📌 Or run SQL manually in Supabase:');
        console.log('   1. Go to Supabase Dashboard → SQL Editor');
        console.log('   2. Run database/01_schema.sql');
        console.log('   3. Run database/04_seed_data.sql');
        console.log('');
        console.log('   Using mock data for now.');
    }

    console.log('─'.repeat(40));
    console.log('');
}

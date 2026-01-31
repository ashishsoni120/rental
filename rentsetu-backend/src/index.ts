import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productRoutes from './routes/product.routes';
import authRoutes from './routes/auth.routes';
import { initializeDatabase } from './models';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Database
initializeDatabase();

// Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Basic route for testing server
app.get('/', (req, res) => {
    res.send('RentSetu Backend API is running');
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Start server with database initialization
async function startServer() {
    try {
        // Initialize database (check schema + seed)
        await initializeDatabase();

        // Start Express server
        app.listen(PORT, () => {
            console.log(`🚀 Server is running on port ${PORT}`);
            console.log(`   API: http://localhost:${PORT}/api/products`);
            console.log('');
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}

startServer();

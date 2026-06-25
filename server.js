require('dotenv').config();

const express = require('express');
const cors = require('cors');

// DB
require('./config/db');

// Routes
const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes=require('./routes/order.routes');
const paymentRoutes=require('./routes/payment.routes');
const productRoutes=require('./routes/productRoutes');
const subcategorieRoutes= require('./routes/subcategorie');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Cafe Backend API Running'
    });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payment',paymentRoutes);
app.use('/api/product',productRoutes);
app.use('/api/subcategorie',subcategorieRoutes);
// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
// Import necessary modules 
require('dotenv').config(); 
const express = require('express');
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const productRoutes = require('./routes/productRoutes')
const cartRoutes = require('./routes/cartRoutes')
const cors = require('cors');

// Load environment variables from .env file 

const app = express(); 
const PORT = process.env.PORT || 5000; 

// Use environment variable or default to 5000  

// Connect to Database
connectDB();

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
}));

//Middleware to parse JSON request bodies 

app.use(express.json());  

//Mount Routes

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)

// Basic route for testing 

app.get('/', (req, res) => {   res.send('Welcome to the E-commerce Backend API!'); });  

// 404 handler for unmatched routes
app.use((req, res) => {
    res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});


// Error Handling Middleware

const errorHandler = (err, req, res, next) => {
    // Log the error for server-side debugging

    console.error(`${err.name}: ${err.message} - ${req.originalUrl}`);
    // Determine status code and message
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    let message = err.message;
    // Handle specific Mongoose errors 

    if(err.name === 'CastError' || err.kind === 'ObjectId') {
        statusCode = 400;
        message = 'Resource not found (Invalid ID)';
    }
    if (err.code === 11000) {
        // MongoDB duplicate key error
        statusCode = 400;
        const field = Object.keys(err.keyValue)[0];
        message = `Duplicate field value entered for ${field}`;
    }
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors).map(val => val.message).join(', ');
    }
    // Send response 
    res.status(statusCode).json({ message: message })
};
app.use(errorHandler);

// Start the server 

app.listen(PORT, () => {   console.log(`Server is running on port ${PORT} in ${process.env.NODE_ENV} mode`); });

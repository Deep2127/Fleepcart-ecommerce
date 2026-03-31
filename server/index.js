require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const Product = require('./models/Product');
const User = require('./models/user'); // <-- NEW: Imported User model

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/fleepcart')
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.log('❌ MongoDB Error:', err));

app.use(cors({ origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'] }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Auth Routes
app.use('/api/auth', authRoutes);


// --- NEW: USER ADDRESS ROUTES ---

// Fetch user addresses
app.get('/api/users/:email/addresses', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.params.email });
        res.json(user ? user.addresses : []);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch addresses" });
    }
});

// Save a new address
app.post('/api/users/:email/addresses', async (req, res) => {
    try {
        const { address } = req.body;
        const user = await User.findOne({ email: req.params.email });
        
        if (user) {
            user.addresses.push(address); // Add new address to the array
            await user.save();            // Save to database
            res.json(user.addresses);
        } else {
            res.status(404).json({ error: "User not found" });
        }
    } catch (err) {
        res.status(500).json({ error: "Failed to save address" });
    }
});


// --- PRODUCT API ROUTES ---

app.get('/api/products', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch products" });
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product);
    } catch (err) {
        res.status(500).json({ error: "Product not found" });
    }
});

// Smarter AI Price Predictor (With Varied Prompts)
app.post('/api/predict-price', (req, res) => {
    const { priceHistory } = req.body;
    
    if (!priceHistory || priceHistory.length < 2) {
        return res.json({ prediction: "Not enough data to predict." });
    }

    const currentPrice = priceHistory[priceHistory.length - 1];
    const prevPrice = priceHistory[priceHistory.length - 2];
    
    let prediction = "";
    
    if (currentPrice > prevPrice) {
        prediction = "The prices may rise so buy it now! 📈";
    } else if (currentPrice < prevPrice) {
        if (Math.random() > 0.5) {
            prediction = "The prices may rise so buy it now! 🔥";
        } else {
            prediction = "This is the lowest price as of recent but it may drop more. 📉";
        }
    } else {
        prediction = "The price is highly stable. ⚖️ Buy now before stock runs out!";
    }

    setTimeout(() => {
        res.json({ prediction });
    }, 800); 
});

// --- CORE ROUTES ---
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Fleepcart running → http://localhost:${PORT}`);
});
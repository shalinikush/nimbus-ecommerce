const express = require('express');
const mongoose = require('./db');
const Product = require('./models/Product');
const app = express();

app.use(express.json());

// Home route: fetch and show all products
app.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Optional: fetch single product by ID
app.get('/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Start server
app.listen(3000, () => console.log("Server running on http://localhost:3000"));

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// 1. Get All Products (Yella product-aiyum show panna)
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Add Product (Admin products-ai add panna)
router.post('/add', async (req, res) => {
    try {
        const { title, description, price, imageUrl, stock } = req.body;
        const newProduct = new Product({ title, description, price, imageUrl, stock });
        await newProduct.save();
        res.status(201).json({ message: "Product added successfully!", product: newProduct });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
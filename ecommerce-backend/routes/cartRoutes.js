const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

// --- @desc   Get user's cart ---
// --- @route  GET /api/cart ---
// --- @access Private ---

router.get("/", protect, async (req, res) => {
    try {
        // Find the cart for the logged-in user. Populate product details.
        let cart = await Cart.findOne({ user: req.user._id }).populate(
            "items.product",
            "name price imageUrl",
        );

        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
            await cart.save();
        }

        // Drop any items whose referenced product no longer exists,
        // and persist the cleanup so it doesn't keep happening.

        const validItems = cart.items.filter((item) => item.product !== null);
        if(validItems.length !== cart.items.length) {
            cart.items = validItems;
            await cart.save()
        }

        res.json(cart);
    } catch (error) {
        console.error("Get Cart Error: ", error);
        res.status(500).json({ message: "Server Error Fetching Cart" });
    }
});

// --- @desc   Add item to cart ---
// --- @route  POST /api/cart/add ---
// --- @access Private ---

router.post("/add", protect, async (req, res) => {
    const { productId, qty } = req.body;

    if (!productId || qty === undefined || qty <= 0) {
        return res.status(400).json({ message: "productId and a positive qty are required" });
    }

    try {
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            cart = new Cart({ user: req.user._id, items: [] });
        }

        // Check if item already exists in cart
        const existingItemIndex = cart.items.findIndex(
            (item) => item.product.toString() === productId,
        );

        if (existingItemIndex > -1) {
            // Update quantity if item exists
            const newQty = cart.items[existingItemIndex].qty + qty;
            if (newQty > product.countInStock) {
                return res.status(400).json({
                    message: `Cannot add ${qty} more of this item. Only ${product.countInStock - cart.items[existingItemIndex].qty} left in stock`,
                });
            }
            cart.items[existingItemIndex].qty = newQty;
        } else {
            if (qty > product.countInStock) {
                return res.status(400).json({
                    message: `Cannot add ${qty} items. Only ${product.countInStock} available in stock`,
                });
            }
            cart.items.push({
                product: productId,
                name: product.name,
                qty: qty,
                price: product.price,
                image: product.imageUrl,
            });
        }
        // Update cart's updated timestamp
        cart.updatedAt = Date.now();

        const updatedCart = await cart.save();
        await updatedCart.populate("items.product", "name price imageUrl");
        res.status(201).json(updatedCart);
    } catch (error) {
        console.error("Add to Cart Error :", error);
        if (error.kind === "ObjectId" || error.name === "CastError") {
            return res.status(400).json({ message: "Invalid Product ID Format" });
        }
        res.status(400).json({ message: "Error adding item to cart!" });
    }
});

// --- @desc   Remove item from cart ---
// --- @route  DELETE /api/cart/remove/:productId ---
// --- @access Private ---

router.delete("/remove/:productId", protect, async (req, res) => {
    const { productId } = req.params;

    try {
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ message: "Cart not found!" });
        }
        // Filter out the item to be removed
        const initialLength = cart.items.length;
        cart.items = cart.items.filter(
            (item) => item.product.toString() !== productId,
        );

        if (cart.items.length === initialLength) {
            // Item was not found in the cart
            return res.status(404).json({ message: "Item not Found in Cart!" });
        }

        cart.updatedAt = Date.now();

        const updatedCart = await cart.save();
        await updatedCart.populate("items.product", "name price imageUrl");
        res.json(updatedCart);
    } catch (error) {
        console.error("Remove from Cart Error:", error);
        if (error.kind === "ObjectId" || error.name === "CastError") {
            return res.status(400).json({ message: "Invalid Product ID format" });
        }
        res.status(500).json({ message: "Server Error removing item from cart" });
    }
});

// --- @desc   Update item quantity in cart ---
// --- @route  PUT /api/cart/update/:productId ---
// --- @access Private ---
router.put("/update/:productId", protect, async (req, res) => {
    const { productId } = req.params;
    const { qty } = req.body;

    if (qty === undefined || qty <= 0) {
        return res
            .status(400)
            .json({ message: "Quantity must be a positive number" });
    }

    try {
        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }

        const itemIndex = cart.items.findIndex(
            (item) => item.product.toString() === productId,
        );

        if (itemIndex === -1) {
            return res.status(404).json({ message: "Item not found in cart" });
        }

        // Check against product stock
        const product = await Product.findById(productId);
        if (!product) {
            return res
                .status(404)
                .json({ message: "Product associated with this cart item not found" });
        }

        if (qty > product.countInStock) {
            return res
                .status(400)
                .json({
                    message: `Quantity exceeds available stock (${product.countInStock})`,
                });
        }

        cart.items[itemIndex].qty = qty;
        cart.updatedAt = Date.now();

        const updatedCart = await cart.save();
        await updatedCart.populate("items.product", "name price imageUrl");
        res.json(updatedCart);
    } catch (error) {
        console.error("Update Cart Item Error:", error);
        if (error.kind === "ObjectId" || error.name === 'CastError') {
            return res.status(400).json({ message: "Invalid Product ID format" });
        }
        res.status(500).json({ message: "Server Error updating cart item" });
    }
});

// --- @desc   Clear entire cart ---
// --- @route  DELETE /api/cart/clear ---
// --- @access Private ---
router.delete("/clear", protect, async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            return res.status(404).json({ message: "Cart not found" });
        }
        cart.items = [];
        cart.updatedAt = Date.now();
        const updatedCart = await cart.save();
        res.json(updatedCart);
    } catch (error) {
        console.error("Clear Cart Error:", error);
        res.status(500).json({ message: "Server Error clearing cart" });
    }
});

module.exports = router;
import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axiosInstance from '../api/axiosInstance';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../store/cartSlice';
import { selectIsAuthenticated } from '../store/authSlice';

function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [addError, setAddError] = useState(null);
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);
    const isAuthenticated = useSelector(selectIsAuthenticated);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const response = await axiosInstance.get(`/products/${id}`)
                setProduct(response.data)
                setError(null)
            } catch (err) {
                setError('Failed to load product details.')
                setProduct(null)
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id])

    const handleAddToCart = async () => {
        if (!product) return;

        if (!isAuthenticated) {
            setAddError('Please log in to add items to your cart.');
            return;
        }

        const existingItem = cartItems.find(item => item.product._id === product._id);
        if (existingItem) {
            alert(`${product.name} is already in your cart. You can adjust quantity in the cart page.`);
            return;
        }

        const result = await dispatch(addToCart({ productId: product._id, qty: 1 }));
        if (addToCart.fulfilled.match(result)) {
            alert(`${product.name} added to Cart!`);
        } else {
            setAddError(result.payload || 'Failed to add item to cart.');
        }
    };

    if (loading) return <div className='text-center py-10'>Loading product...</div>;
    if (error) return <div className='text-center py-10 text-red-500'>{error}</div>;
    if (!product) return <div className='text-center py-10'>Product not found.</div>;

    return (
        <div className='container mx-auto p-4 flex flex-col md:flex-row items-center'>
            <img src={product.imageUrl || 'https://via.placeholder.com/500x400'} alt={product.name} className='w-full md:w-1/2 h-auto object-cover rounded-lg shadow-md mb-6 md:mb-0 md:mr-8' />
            <div className='md:w-1/2'>
                <h2 className='text-3xl font-bold mb-4'>{product.name}</h2>
                <p className='text-xl text-green-600 font-bold mb-6'>${product.price.toFixed(2)}</p>
                <p className='text-gray-700 mb-6 leading-relaxed'>{product.description}</p>
                {addError && <p className='text-red-500 mb-4'>{addError}</p>}
                <button
                    onClick={handleAddToCart}
                    className='bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
                    disabled={!product}>
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default ProductDetail
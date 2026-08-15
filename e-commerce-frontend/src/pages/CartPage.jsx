import React, { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import {
    selectCartItems,
    selectCartTotalPrice,
    selectCartStatus,
    selectCartError,
    fetchCart,
    removeCartItem,
    updateCartItemQty,
    emptyCart,
} from '../store/cartSlice'

function CartPage() {
    const cartItems = useSelector(selectCartItems);
    const totalPrice = useSelector(selectCartTotalPrice);
    const status = useSelector(selectCartStatus);
    const error = useSelector(selectCartError);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchCart());
    }, [dispatch]);

    const handleQuantityChange = (productId, newQuantity) => {
        dispatch(updateCartItemQty({ productId, qty: newQuantity }))
    }

    const handleRemoveItem = (productId) => {
        dispatch(removeCartItem(productId));
    }

    const handleClearCart = () => {
        dispatch(emptyCart());
    }

    const handleCheckout = () => {
        alert('Proceeding to checkout! (This feature is simulated)');
        navigate('/checkout')
    };

    if (status === 'loading' && cartItems.length === 0) {
        return <div className='text-center py-20'>Loading your cart...</div>;
    }

    return (
        <div className='container mx-auto p-4'>
            <h1 className='text-4xl font-bold text-center my-8'>Shopping Cart</h1>
            {error && <p className='text-red-500 text-center mb-4'>{error}</p>}
            {cartItems.length === 0 ? (
                <div className='text-center py-20'>
                    <p className='text-xl mb-4'>Your cart is empty.</p>
                    <Link to='/products' className='text-blue-600 hover:underline'>
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
                        <div className='font-semibold text-lg col-span-2'>Product</div>
                        <div className='font-semibold text-lg text-right'>Price</div>
                    </div>

                    {cartItems.map(item => (
                        <div key={item.product._id} className='grid grid-cols-1 md:grid-cols-3 gap-6 items-center mb-6 border-b pb-4'>
                            <div className='flex items-center col-span-2'>
                                <img src={item.product.imageUrl || 'https://via.placeholder.com/80x80'} alt={item.product.name} className='w-20 h-20 object-cover rounded mr-4' />
                                <div>
                                    <h3 className='font-semibold'>{item.product.name}</h3>
                                    <p className='text-sm text-gray-600'>${item.product.price.toFixed(2)}</p>
                                    <div className='flex items-center mt-2'>
                                        <button
                                            onClick={() => handleQuantityChange(item.product._id, item.qty - 1)}
                                            className='px-2 py-1 border rounded-l hover:bg-gray-200'
                                        >-</button>
                                        <input
                                            type='number'
                                            value={item.qty}
                                            onChange={(e) => {
                                                const value = parseInt(e.target.value, 10)
                                                if (!Number.isNaN(value)) {
                                                    handleQuantityChange(item.product._id, value)
                                                }
                                            }}
                                            className='w-16 text-center border-t border-b mx-1'
                                            min='1'
                                        />
                                        <button
                                            onClick={() => handleQuantityChange(item.product._id, item.qty + 1)}
                                            className='px-2 py-1 border rounded-r hover:bg-gray-200'
                                        >+</button>
                                    </div>
                                </div>
                            </div>
                            <div className='text-right font-semibold'>
                                ${(item.product.price * item.qty).toFixed(2)}
                            </div>
                            <button
                                onClick={() => handleRemoveItem(item.product._id)}
                                className='text-red-600 hover:text-red-800 font-semibold text-sm md:text-right col-span-full md:col-span-1'
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <div className='text-right mt-8 border-t pt-4'>
                        <h2 className='text-2xl font-bold'>Total: ${totalPrice.toFixed(2)}</h2>
                        <div className='mt-4 flex justify-end gap-3'>
                            <button
                                onClick={handleClearCart}
                                className='bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors duration-300'
                            >
                                Empty Cart
                            </button>
                            <button
                                onClick={handleCheckout}
                                className='bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-300'
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CartPage
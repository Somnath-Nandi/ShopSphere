import React, { useState, useEffect } from 'react'
import { mockOrders } from '../mockData/orders'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../store/authSlice'


// Helper component to display individual order items
function OrderItem({ order }) {
    const formattedDate = new Date(order.orderDate).toLocaleDateString();

    return (
        <div className='border rounded-lg p-4 mb-6 shadow hover:shadow-lg transition-shadow duration-300'>
            <div className='flex justify-between items-center mb-4'>
                <span className='font-semibold'>Order ID: #{order._id.substring(4)}</span>
                <span className='text-sm text-gray-600'>{formattedDate}</span>
            </div>
            <div className='mb-4'>
                {order.items.map(item => (
                    <p key={item.productId} className='text-sm text-gray-700'>
                        {item.quantity} x {item.name} - ${item.price.toFixed(2)}
                    </p>
                ))}
            </div>
            <div className='flex justify-between items-center pt-4 border-t'>
                <span className='font-semibold'>Total: ${order.totalAmount.toFixed(2)}</span>
                <span className='text-sm font-medium py-1 px-3 rounded-full bg-green-100 text-green-800'>{order.status}</span>
            </div>
        </div>
    );
}

function OrderHistoryPage() {

    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const isAuthenticated = useSelector(selectIsAuthenticated)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchOrders = async () => {
            setLoading(true);
            try {
                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 500));
                setOrders(mockOrders);
            } catch (err) {
                console.error('Failed to fetch orders:', err);
                // Handle error appropriately
            } finally {
                setLoading(false);
            }
        };
        if (!isAuthenticated) {
            navigate('/login')
        } else {
            fetchOrders();
        }
    }, [isAuthenticated, navigate])

    if (loading) {
        return <div className='text-center py-20'>Loading your orders...</div>;
    }

    return (
        <div className='container mx-auto p-4'>
            <h1 className='text-4xl font-bold text-center my-8'>Order History</h1>
            {orders.length === 0 ? (
                <p className='text-center text-xl'>You have no past orders.</p>
            ) : (
                orders.map(order => (
                    <OrderItem key={order._id} order={order} />
                ))
            )}
        </div>
    )
}

export default OrderHistoryPage

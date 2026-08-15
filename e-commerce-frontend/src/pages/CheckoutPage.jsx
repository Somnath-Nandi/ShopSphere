import React from 'react'
import { Link } from 'react-router-dom'

function CheckoutPage() {
    return (
        <div className='container mx-auto p-4 text-center py-24'>
            <h1 className='text-4xl font-bold mb-4'>Checkout</h1>
            <p className='text-gray-600 mb-8'>Checkout isn't wired up to a payment provider yet — coming soon.</p>
            <Link to='/products' className='text-blue-600 hover:underline'>
                Back to Products
            </Link>
        </div>
    )
}

export default CheckoutPage
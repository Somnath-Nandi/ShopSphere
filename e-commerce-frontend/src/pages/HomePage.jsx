import React from 'react'
import { Link } from 'react-router-dom'

function HomePage() {
    return (
        <div className='container mx-auto p-4'>
            <div className='text-center py-24'>
                <h1 className='text-5xl font-bold mb-4'>Welcome to the Store</h1>
                <p className='text-xl text-gray-600 mb-8'>
                    Quality products, simple checkout, no fuss.
                </p>
                <Link
                    to='/products'
                    className='bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300'
                >
                    Shop Now
                </Link>
            </div>
        </div>
    )
}

export default HomePage
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout, selectIsAuthenticated } from '../store/authSlice'
import { selectCartTotalItems } from '../store/cartSlice'

function Navbar() {
    const isAuthenticated = useSelector(selectIsAuthenticated)
    const cartCount = useSelector(selectCartTotalItems)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logout())
        navigate('/login')
    }

    return (
        <nav className='bg-white shadow px-6 py-4 flex items-center justify-between'>
            <Link to='/' className='text-xl font-bold text-blue-600'>
                E-Shop
            </Link>
            <div className='flex items-center gap-6'>
                <Link to='/products' className='hover:text-blue-600'>Products</Link>
                <Link to='/cart' className='hover:text-blue-600 relative'>
                    Cart
                    {cartCount > 0 && (
                        <span className='absolute -top-2 -right-3 bg-blue-600 text-white text-xs rounded-full px-1.5 py-0.5'>
                            {cartCount}
                        </span>
                    )}
                </Link>
                {isAuthenticated ? (
                    <>
                        <Link to='/order-history' className='hover:text-blue-600'>Orders</Link>
                        <button onClick={handleLogout} className='text-red-600 hover:text-red-800 font-medium'>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to='/login' className='hover:text-blue-600'>Login</Link>
                        <Link to='/register' className='hover:text-blue-600'>Register</Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar
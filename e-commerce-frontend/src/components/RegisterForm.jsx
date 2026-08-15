import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../api/axiosInstance'
import { setCredentials } from '../store/authSlice'

function RegisterForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      const response = await axiosInstance.post('/auth/register', { name, email, password })
      const { token, ...user } = response.data

      localStorage.setItem('jwtToken', token)
      dispatch(setCredentials({ token, user }))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    }
  }

  return (
    <div className='max-w-sm mx-auto mt-10 p-6 border rounded-lg shadow-md'>
      <h2 className='text-2xl font-bold mb-4 text-center'>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <div className='mb-4'>
          <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='name'>Name</label>
          <input
            className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            id='name' type='text' value={name}
            onChange={(e) => setName(e.target.value)} required
          />
        </div>
        <div className='mb-4'>
          <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='email'>Email</label>
          <input
            className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            id='email' type='email' value={email}
            onChange={(e) => setEmail(e.target.value)} required
          />
        </div>
        <div className='mb-6'>
          <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password'>Password</label>
          <input
            className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            id='password' type='password' value={password}
            onChange={(e) => setPassword(e.target.value)} required minLength={6}
          />
        </div>
        {error && <p className='text-red-500 text-xs italic mb-4'>{error}</p>}
        <button
          className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full'
          type='submit'
        >
          Sign Up
        </button>
      </form>
    </div>
  )
}

export default RegisterForm
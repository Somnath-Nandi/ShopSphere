import axios from 'axios';
import { logout } from '../store/authSlice';
import { resetLocalCart } from '../store/cartSlice';
import store from '../store/store';

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5000/api'
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('jwtToken');

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            console.error('Unauthorized access - Token might be expired.');
            store.dispatch(logout());
            store.dispatch(resetLocalCart())
            window.location.href = '/login';
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;
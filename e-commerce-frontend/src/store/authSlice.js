import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    token: localStorage.getItem('jwtToken') || null,
    user: (() => {
        try {
            const stored = localStorage.getItem('user');
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    })(),
    isAuthenticated: !!localStorage.getItem('jwtToken')
};

const authSlice = createSlice({
    name: 'Auth',
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            state.token = action.payload.token;
            state.user = action.payload.user;
            state.isAuthenticated = Boolean(action.payload.token);

            if (action.payload.token) {
                localStorage.setItem('jwtToken', action.payload.token);
            }
            if(action.payload.user) {
                localStorage.setItem('user', JSON.stringify(action.payload.user))
            }
        },
        logout: (state) => {
            state.token = null;
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem('jwtToken');
            localStorage.removeItem('user')
        }
    }
});

export const { setCredentials, logout } = authSlice.actions;

export const selectIsAuthenticated = (state) => state.auth?.isAuthenticated ?? false;

export default authSlice.reducer;
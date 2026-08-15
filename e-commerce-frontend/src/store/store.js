import { configureStore } from '@reduxjs/toolkit';
import { createListenerMiddleware } from '@reduxjs/toolkit';
import authReducer, { logout } from './authSlice';
import cartReducer, { resetLocalCart } from './cartSlice';

const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
    actionCreator: logout,
    effect: async (action, listenerApi) => {
        listenerApi.dispatch(resetLocalCart());
    },
});

const store = configureStore({
    reducer: {
        auth: authReducer,
        cart: cartReducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export default store;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../api/axiosInstance";

export const fetchCart = createAsyncThunk(
    "cart/fetchCart",
    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.get("/cart");
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to load cart");
        }
    }
);

export const addToCart = createAsyncThunk(
    "cart/addToCart",
    async ({ productId, qty = 1 }, thunkAPI) => {
        try {
            const response = await axiosInstance.post("/cart/add", { productId, qty });
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to add item");
        }
    }
);

export const updateCartItemQty = createAsyncThunk(
    "cart/updateCartItemQty",
    async ({ productId, qty }, thunkAPI) => {
        try {
            const response = await axiosInstance.put(`/cart/update/${productId}`, { qty });
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to update item");
        }
    }
);

export const removeCartItem = createAsyncThunk(
    "cart/removeCartItem",
    async (productId, thunkAPI) => {
        try {
            const response = await axiosInstance.delete(`/cart/remove/${productId}`);
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to remove item");
        }
    }
);

export const emptyCart = createAsyncThunk(
    "cart/emptyCart",
    async (_, thunkAPI) => {
        try {
            const response = await axiosInstance.delete("/cart/clear");
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed to clear cart");
        }
    }
);

const initialState = {
    items: [],
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // Used on logout: clears LOCAL state only. Does NOT touch the
        // server cart, so it's still there the next time this user logs in.
        resetLocalCart: (state) => {
            state.items = [];
            state.status = "idle";
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        const setFromServer = (state, action) => {
            state.items = action.payload.items || [];
            state.status = "succeeded";
            state.error = null;
        };
        const setLoading = (state) => {
            state.status = "loading";
            state.error = null;
        };
        const setFailed = (state, action) => {
            state.status = "failed";
            state.error = action.payload;
        };

        builder
            .addCase(fetchCart.pending, setLoading)
            .addCase(fetchCart.fulfilled, setFromServer)
            .addCase(fetchCart.rejected, setFailed)

            .addCase(addToCart.pending, setLoading)
            .addCase(addToCart.fulfilled, setFromServer)
            .addCase(addToCart.rejected, setFailed)

            .addCase(updateCartItemQty.pending, setLoading)
            .addCase(updateCartItemQty.fulfilled, setFromServer)
            .addCase(updateCartItemQty.rejected, setFailed)

            .addCase(removeCartItem.pending, setLoading)
            .addCase(removeCartItem.fulfilled, setFromServer)
            .addCase(removeCartItem.rejected, setFailed)

            .addCase(emptyCart.pending, setLoading)
            .addCase(emptyCart.fulfilled, setFromServer)
            .addCase(emptyCart.rejected, setFailed);
    },
});

export const { resetLocalCart } = cartSlice.actions;

export const selectCartItems = (state) => state.cart?.items ?? [];
export const selectCartStatus = (state) => state.cart?.status ?? "idle";
export const selectCartError = (state) => state.cart?.error ?? null;
export const selectCartTotalItems = (state) =>
    (state.cart?.items ?? []).reduce((total, item) => total + item.qty, 0);
export const selectCartTotalPrice = (state) =>
    (state.cart?.items ?? []).reduce((total, item) => total + item.price * item.qty, 0);

export default cartSlice.reducer;
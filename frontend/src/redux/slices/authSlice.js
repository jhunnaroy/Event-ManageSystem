import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "../../services/authService.js";

// Initial State
const initialState = {
    organization: null,
    isAuthenticated: false,
    authInitialized: false,

    isLoading: false,
    isSuccess: false,
    isError: false,
    message: "",
};

// Register Organization
export const registerOrganization = createAsyncThunk(
    "auth/register",
    async (userData, thunkAPI) => {
        try {
            return await authService.register(userData);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Login Organization
export const loginOrganization = createAsyncThunk(
    "auth/login",
    async (credentials, thunkAPI) => {
        try {
            return await authService.login(credentials);
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Logout Organization
export const logoutOrganization = createAsyncThunk(
    "auth/logout",
    async (_, thunkAPI) => {
        try {
            return await authService.logout();
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Get Organization Profile
export const getOrganizationProfile = createAsyncThunk(
    "auth/profile",
    async (_, thunkAPI) => {
        try {
            return await authService.getProfile();
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
);

// Auth Slice
const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        resetAuthState: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = "";
        },
    },

    extraReducers: (builder) => {
        builder

            // Register
            .addCase(registerOrganization.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.message = "";
            })
            .addCase(registerOrganization.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.message =
                    action.payload.message || "Registration successful";
            })
            .addCase(registerOrganization.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })

            // Login
            .addCase(loginOrganization.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.message = "";
            })
            .addCase(loginOrganization.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.isAuthenticated = true;

                state.organization =
                    action.payload.organization ||
                    action.payload.data?.organization ||
                    null;

                state.message =
                    action.payload.message || "Login successful";
            })
            .addCase(loginOrganization.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.isAuthenticated = false;
                state.organization = null;
                state.message = action.payload;
            })

            // Logout
            .addCase(logoutOrganization.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(logoutOrganization.fulfilled, (state) => {
                state.organization = null;
                state.isAuthenticated = false;
                state.isLoading = false;
                state.isSuccess = false;
                state.isError = false;
                state.message = "";
            })
            .addCase(logoutOrganization.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })

            // Get Organization Profile
            .addCase(getOrganizationProfile.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getOrganizationProfile.fulfilled, (state, action) => {
                state.isLoading = false;
                state.authInitialized = true;
                state.isAuthenticated = true;

                state.organization =
                    action.payload.organization ||
                    action.payload.data?.organization ||
                    action.payload.data ||
                    null;

                if (!state.organization) {
                    state.isAuthenticated = false;
                }
            })
            .addCase(getOrganizationProfile.rejected, (state) => {
                state.isLoading = false;
                state.authInitialized = true;
                state.isAuthenticated = false;
                state.organization = null;
            });
    },
});

export const { resetAuthState } = authSlice.actions;

export default authSlice.reducer;
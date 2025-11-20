import { createSlice } from '@reduxjs/toolkit';
import { logout, setAuthLoading, setAuthError } from './reducer';
import { loginThunk } from './actions';

export const authSliceInitialState: AuthSliceType = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: authSliceInitialState,
  reducers: {
    logout,
    setAuthLoading,
    setAuthError,
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Login failed';
      });
  },
});

export default authSlice;
export const authActions = authSlice.actions;

// TYPES
export type AuthSliceType = {
  user: {
    id: number;
    name: string;
    email: string;
    avatar: string;
  } | null;
  token: string | null;
  loading: boolean;
  error: string | null;
};

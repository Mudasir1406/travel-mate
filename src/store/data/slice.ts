import { createSlice } from '@reduxjs/toolkit';
import { fetchPopularDestinationsThunk, fetchFavoritesThunk } from './actions';

export const dataSliceInitialState: DataSliceType = {
  poupularDestinations: [],
  destinations: [],
  favorites: [],
  loading: false,
};

const dataSlice = createSlice({
  name: 'data',
  initialState: dataSliceInitialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchPopularDestinationsThunk.pending, state => {
        state.loading = true;
      })
      .addCase(fetchPopularDestinationsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.poupularDestinations = action.payload;
      })
      .addCase(fetchFavoritesThunk.pending, state => {
        state.loading = true;
      })
      .addCase(fetchFavoritesThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.favorites = action.payload;
      })
      .addCase(fetchFavoritesThunk.rejected, state => {
        state.loading = false;
      });
  },
});

export default dataSlice;
export const dataActions = dataSlice.actions;

// TYPES
export type DestinationType = {
  cityName: string;
  country: string;
  image: string;
};

export type FavoriteType = {
  cityName: string;
  country: string;
  image: string;
  desc: string;
  tag: string;
};

export type DataSliceType = {
  poupularDestinations: DestinationType[];
  destinations: DestinationType[];
  favorites: FavoriteType[];
  loading: boolean;
};

import { createAsyncThunk } from '@reduxjs/toolkit';
import { AsyncThunkConfig } from '../redux-store';
import { mockAPI } from '../../mock/apis';
import { DestinationType, FavoriteType } from './slice';

const DataThunks = {
  FetchPopularDestinations: 'data/fetchPopularDestinations',
  FetchFavorites: 'data/fetchFavorites',
};

export const fetchPopularDestinationsThunk = createAsyncThunk<
  DestinationType[],
  void,
  AsyncThunkConfig
>(DataThunks.FetchPopularDestinations, async (_, { getState }) => {
  const { token } = getState().auth;
  if (!token) {
    throw new Error('No authentication token');
  }
  return await mockAPI.getPopularDestinations(token);
});

export const fetchFavoritesThunk = createAsyncThunk<
  FavoriteType[],
  void,
  AsyncThunkConfig
>(DataThunks.FetchFavorites, async (_, { getState }) => {
  const { token } = getState().auth;
  if (!token) {
    throw new Error('No authentication token');
  }
  return await mockAPI.getFavorites(token);
});

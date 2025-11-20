import { createAsyncThunk } from '@reduxjs/toolkit';
import { AsyncThunkConfig } from '../redux-store';
import { mockAPI } from '../../mock/apis';

const AuthThunks = {
  Login: 'auth/login',
};

export const loginThunk = createAsyncThunk<
  {
    token: string;
    user: {
      id: number;
      name: string;
      email: string;
      avatar: string;
    };
  },
  {
    email: string;
    password: string;
  },
  AsyncThunkConfig
>(AuthThunks.Login, async ({ email, password }, { dispatch, getState }) => {
  const response = await mockAPI.login(email, password);
  return response;
});

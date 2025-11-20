import { PayloadAction } from '@reduxjs/toolkit';
import { AuthSliceType } from './slice';

type stateType = AuthSliceType;

export const logout = (state: stateType) => {
  state.user = null;
  state.token = null;
  state.error = null;
};

export const setAuthLoading = (
  state: stateType,
  action: PayloadAction<boolean>,
) => {
  state.loading = action.payload;
};

export const setAuthError = (
  state: stateType,
  action: PayloadAction<string | null>,
) => {
  state.error = action.payload;
};

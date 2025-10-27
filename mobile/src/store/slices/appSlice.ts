import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AppState {
  isLoading: boolean;
  error: string | null;
  lastUpdate: string | null;
  isOnline: boolean;
}

const initialState: AppState = {
  isLoading: false,
  error: null,
  lastUpdate: null,
  isOnline: true,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setLastUpdate: (state, action: PayloadAction<string>) => {
      state.lastUpdate = action.payload;
    },
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setError, setLastUpdate, setOnlineStatus, clearError } = appSlice.actions;
export default appSlice.reducer;
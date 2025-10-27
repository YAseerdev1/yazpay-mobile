import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: string;
  phone: string;
  email?: string;
  kycStatus: 'none' | 'basic' | 'verified' | 'full';
  tier: 1 | 2 | 3;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  pinSet: boolean;
  biometricEnabled: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  pinSet: false,
  biometricEnabled: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setPin: (state, action: PayloadAction<boolean>) => {
      state.pinSet = action.payload;
    },
    setBiometric: (state, action: PayloadAction<boolean>) => {
      state.biometricEnabled = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.pinSet = false;
      state.biometricEnabled = false;
    },
    updateKycStatus: (state, action: PayloadAction<User['kycStatus']>) => {
      if (state.user) {
        state.user.kycStatus = action.payload;
      }
    },
  },
});

export const { setUser, setLoading, setPin, setBiometric, logout, updateKycStatus } = authSlice.actions;
export default authSlice.reducer;
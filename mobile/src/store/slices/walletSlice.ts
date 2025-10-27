import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CryptoBalance {
  asset: string;
  balance: string;
  valueInNaira: number;
}

interface WalletState {
  nairaBalance: number;
  cryptoBalances: CryptoBalance[];
  transactions: any[];
  exchangeRates: {
    USDT: number;
    BTC: number;
    ETH: number;
  };
  seedPhrase: string | null;
  walletAddress: string | null;
}

const initialState: WalletState = {
  nairaBalance: 0,
  cryptoBalances: [
    { asset: 'BTC', balance: '0', valueInNaira: 0 },
    { asset: 'ETH', balance: '0', valueInNaira: 0 },
    { asset: 'USDT', balance: '0', valueInNaira: 0 },
  ],
  transactions: [],
  exchangeRates: {
    USDT: 1500,
    BTC: 25000000,
    ETH: 1800000,
  },
  seedPhrase: null,
  walletAddress: null,
};

const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setNairaBalance: (state, action: PayloadAction<number>) => {
      state.nairaBalance = action.payload;
    },
    setCryptoBalance: (state, action: PayloadAction<{ asset: string; balance: string; valueInNaira?: number }>) => {
      const index = state.cryptoBalances.findIndex(cb => cb.asset === action.payload.asset);
      if (index !== -1) {
        state.cryptoBalances[index] = { ...state.cryptoBalances[index], ...action.payload };
      }
    },
    setSeedPhrase: (state, action: PayloadAction<string>) => {
      state.seedPhrase = action.payload;
    },
    setWalletAddress: (state, action: PayloadAction<string>) => {
      state.walletAddress = action.payload;
    },
    addTransaction: (state, action: PayloadAction<any>) => {
      state.transactions.unshift(action.payload);
    },
    setExchangeRates: (state, action: PayloadAction<WalletState['exchangeRates']>) => {
      state.exchangeRates = action.payload;
    },
    resetWallet: (state) => {
      state.nairaBalance = 0;
      state.cryptoBalances = initialState.cryptoBalances;
      state.seedPhrase = null;
      state.walletAddress = null;
      state.transactions = [];
    },
  },
});

export const {
  setNairaBalance,
  setCryptoBalance,
  setSeedPhrase,
  setWalletAddress,
  addTransaction,
  setExchangeRates,
  resetWallet,
} = walletSlice.actions;
export default walletSlice.reducer;
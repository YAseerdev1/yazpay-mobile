export interface Transaction {
  id: string;
  type: 'send' | 'receive' | 'swap';
  amount: string;
  currency: string;
  description: string;
  date: string;
  status: 'pending' | 'completed' | 'failed';
  hash?: string;
}

export interface CryptoBalance {
  asset: string;
  balance: string;
  valueInNaira: number;
  price: number;
}

export interface SwapQuote {
  fromAmount: string;
  toAmount: string;
  rate: number;
  fee: number;
  total: string;
}

export interface WalletAddress {
  address: string;
  asset: string;
  qrCode: string;
}
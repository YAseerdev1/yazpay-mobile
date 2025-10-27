export const APP_NAME = 'YAZPAY';
export const APP_VERSION = '1.0.0';

export const TRANSACTION_LIMITS = {
  TIER_1: 50000,
  TIER_2: 500000,
  TIER_3: 5000000,
};

export const CRYPTO_ASSETS = {
  BTC: { name: 'Bitcoin', symbol: 'BTC', decimals: 8 },
  ETH: { name: 'Ethereum', symbol: 'ETH', decimals: 18 },
  USDT: { name: 'Tether', symbol: 'USDT', decimals: 6 },
};

export const SUPPORTED_PSPS = ['Flutterwave', 'Paystack', 'Remita'];

export const DEFAULT_EXCHANGE_RATES = {
  USDT: 1500,
  BTC: 25000000,
  ETH: 1800000,
};

export const TRANSACTION_FEES = {
  SWAP: 0.005, // 0.5%
  SEND_NG: 25, // Flat fee for Naira sends
  CARD: 100, // Virtual card issuance
};
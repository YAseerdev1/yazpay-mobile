export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface User {
  id: string;
  phone: string;
  email?: string;
  kycStatus: 'none' | 'basic' | 'verified' | 'full';
  tier: 1 | 2 | 3;
  createdAt: string;
  updatedAt: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface SwapRequest {
  fromAsset: string;
  toAsset: string;
  fromAmount: string;
  toAmount: string;
  rate: number;
  fee: number;
}

export interface SwapResponse {
  id: string;
  status: 'pending' | 'completed' | 'failed';
  transactionHash?: string;
}
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(?:\+234|0)[789][01]\d{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const validateBVN = (bvn: string): boolean => {
  return /^\d{11}$/.test(bvn);
};

export const validateAmount = (amount: string, min: number = 1, max: number = 10000000): boolean => {
  const num = parseFloat(amount);
  return !isNaN(num) && num >= min && num <= max;
};

export const validateWalletAddress = (address: string): boolean => {
  // Basic Ethereum address validation
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};

export const validatePin = (pin: string): boolean => {
  return /^\d{6}$/.test(pin);
};
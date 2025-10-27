// Simulated Naira wallet service
// In production, this would integrate with PSPs like Flutterwave, Paystack

export class NairaWalletService {
  private balance: number = 0;

  async getBalance(): Promise<number> {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.balance);
      }, 500);
    });
  }

  async addMoney(amount: number, method: 'bank' | 'card'): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.balance += amount;
        resolve(true);
      }, 1000);
    });
  }

  async sendMoney(amount: number, recipient: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (amount > this.balance) {
          reject(new Error('Insufficient balance'));
          return;
        }
        
        this.balance -= amount;
        resolve(true);
      }, 1000);
    });
  }

  async withdrawToBank(amount: number, bankAccount: string): Promise<boolean> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (amount > this.balance) {
          reject(new Error('Insufficient balance'));
          return;
        }
        
        this.balance -= amount;
        resolve(true);
      }, 2000);
    });
  }
}

export const nairaWalletService = new NairaWalletService();
import axios from 'axios';

export const mockDepositAPI = async (amount: number, method: string) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: "TXN" + Math.floor(Math.random() * 999999),
        paymentMethod: method,
        amount,
      });
    }, 1500);
  });
};

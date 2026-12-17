// src/services/paymentService.ts
import { authFetch } from "./authFetch";

export const createCheckoutSession = async (
  productId: string,
  email: string,
  id: string,
) => {
  const response = await authFetch("/payments/paypal/create-session", {
    method: "POST",
    body: {
      productId,
      email,
      id,
      quantity: 1,
    },
  });

  return response.json();
};

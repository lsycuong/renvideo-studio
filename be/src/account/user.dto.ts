// src/account/dto/user.dto.ts
export class UserDto {
  id: number;
  fullName: string;
  userName: string;
  firstName: string;
  lastName: string;
  tier: string;
  email: string;
  phone?: string;
  credits: number;
  avatar?: string;
  billingCycle?: string;
  isAutoRenew?: boolean;
}

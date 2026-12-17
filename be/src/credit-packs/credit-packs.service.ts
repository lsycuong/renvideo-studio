// src/credit-packs/credit-packs.service.ts
import { Injectable } from '@nestjs/common';
import { CREDIT_PACKS } from './constants/credit-packs.constant';

@Injectable()
export class CreditPacksService {
  getCreditPacks() {
    return {
      success: true,
      data: CREDIT_PACKS,
    };
  }
}

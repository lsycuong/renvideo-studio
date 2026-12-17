// src/credit-packs/credit-packs.controller.ts
import { Controller, Get } from '@nestjs/common';
import { CreditPacksService } from './credit-packs.service';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('credit-packs')
export class CreditPacksController {
  constructor(private readonly creditPacksService: CreditPacksService) {}

  @Get('list')
  @Public()
  getCreditPacks() {
    return this.creditPacksService.getCreditPacks();
  }
}

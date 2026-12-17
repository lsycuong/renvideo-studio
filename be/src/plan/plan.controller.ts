// BE/src/plan/plan.controller.ts
import { Controller, Get, Param } from '@nestjs/common';
import { PlanService } from './plan.service';
import { Public } from 'src/common/decorators/public.decorator';

@Controller('plans')
export class PlanController {
  constructor(private readonly planService: PlanService) {}

  @Get()
  @Public()
  async getAllPlans() {
    return await this.planService.findAll();
  }

  @Get(':key')
  @Public()
  async getPlanByKey(@Param('key') key: string) {
    return await this.planService.findByKey(key);
  }
}

// BE/src/plan/plan.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan } from './plan.entity';

@Injectable()
export class PlanService {
  constructor(
    @InjectRepository(Plan)
    private readonly planRepo: Repository<Plan>,
  ) {}

  async findAll() {
    return await this.planRepo.find({
      order: { price_monthly: 'ASC' },
    });
  }

  async findByKey(key: string) {
    const plan = await this.planRepo.findOne({ where: { key } });
    if (!plan) throw new NotFoundException('Gói cước không tồn tại');
    return plan;
  }
}

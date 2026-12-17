// BE/src/plan/plan.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('plan')
export class Plan {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, nullable: true })
  key: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  tagline: string;

  @Column({ type: 'int', default: 0 })
  monthly_credits: number;

  @Column({ type: 'int', default: 1 })
  max_parallel_tasks: number;

  @Column({ type: 'boolean', default: true })
  has_watermark: boolean;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  price_monthly: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  price_annual: number;

  @Column({ type: 'jsonb', nullable: true })
  features: string[];

  @CreateDateColumn()
  created_at: Date;
}

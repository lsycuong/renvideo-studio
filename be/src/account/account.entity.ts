import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity()
export class Account {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    nullable: true,
  })
  firstName: string;

  @Column({
    nullable: true,
  })
  lastName: string;

  @Column({
    nullable: true,
  })
  fullName: string;

  @Column({
    nullable: true,
  })
  userName: string;

  @Column({
    type: 'varchar',
    nullable: true,
  })
  password?: string | null;

  @Index()
  @Column()
  email: string;

  @Column({ default: 0 })
  credits: number;

  @Column({ default: 0 })
  lock: number;

  @Column({ nullable: true, type: 'text' })
  avatar?: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  googleId?: string;

  @Column({
    type: 'varchar',
    nullable: true,
  })
  verificationCode?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  verificationExpires?: Date | null;

  @Column({
    type: 'varchar',
    nullable: true,
  })
  forgotToken?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  updatePass?: Date | null;

  @Column({ type: 'text', nullable: true })
  refreshToken?: string | null;

  @Column({ nullable: true })
  tier: string;

  @Column({
    type: 'enum',
    enum: ['monthly', 'annual', 'none'],
    default: 'none',
  })
  billingCycle: string;

  @Column({ type: 'timestamp', nullable: true })
  planStartDate: Date;

  @Column({ type: 'timestamp', nullable: true })
  planExpiresAt: Date;

  @Column({ type: 'boolean', default: false })
  isAutoRenew: boolean;

  @CreateDateColumn()
  created: Date;

  @UpdateDateColumn()
  updated: Date;
}

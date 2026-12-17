import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('payment_events')
export class PaymentEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Index({ unique: true })
  @Column()
  externalId: string; // payment_id from Dodo or PayPal transaction id

  @Column()
  provider: string; // 'dodo' or 'paypal'

  @Column()
  userId: number;

  @Column('float')
  amount: number;

  @Column()
  currency: string;

  @Column()
  status: string;

  @Column({ type: 'json', nullable: true })
  fullPayload: any;

  @CreateDateColumn()
  createdAt: Date;
}

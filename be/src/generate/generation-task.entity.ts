import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

export enum TaskType {
  VIDEO = 'video',
  IMAGE = 'image',
}

@Entity('generation_tasks') // Tên bảng trong DB
export class GenerationTask {
  @PrimaryGeneratedColumn('uuid') // Hoặc 'increment' tùy setup cũ của bạn
  id: string;

  @Index()
  @Column({ nullable: true })
  userId: number;

  @Column({ unique: true, nullable: true })
  task_id: string;

  @Column({
    type: 'enum',
    enum: TaskType,
    default: TaskType.VIDEO,
  })
  type: TaskType; // Cột mới để phân loại Video/Image

  @Column({ nullable: true })
  generate: string; // text2video, reference2image, etc.

  @Column({ nullable: true })
  provider: string; // vidu, kling, sora...

  @Column({ nullable: true })
  model: string;

  @Index()
  @Column({ nullable: true })
  status: string; // pending, processing, success, failed

  @Column('float', { default: 0 })
  cost: number;

  @Column({ type: 'text', nullable: true })
  prompt: string;

  @Column({ nullable: true })
  seed: number;

  @Column({ nullable: true })
  resolution: string;

  @Column({ nullable: true })
  aspect_ratio: string;

  @Column({ nullable: true })
  duration: number; // Có thể null với Image task

  @Column({ nullable: true })
  style: string;

  // Input URLs
  @Column({ nullable: true })
  source_input_url: string; // URL ảnh/video gốc đầu vào

  @Column({ nullable: true })
  target_object: string; // Dùng cho tính năng Replace

  // Output URLs
  @Column({ nullable: true })
  video_url: string; // Kết quả Video

  @Column({ nullable: true })
  image_url: string; // Kết quả Image (Cột mới)

  @Column({ nullable: true })
  cover_url: string; // Thumbnail của video

  @Column({ type: 'json', nullable: true })
  payload: any; // Lưu full response log

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

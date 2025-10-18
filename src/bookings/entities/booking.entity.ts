import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Event } from './event.entity';

@Entity('bookings')
export class Booking {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: string;

  @ManyToOne(() => Event, (event) => event.bookings)
  event: Event;

  @Column()
  eventId: number;

  @CreateDateColumn()
  created_at: Date;
}

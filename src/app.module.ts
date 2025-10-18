import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingsModule } from './bookings/bookings.module';
import * as dotenv from 'dotenv';
import { Booking } from './bookings/entities/booking.entity';
import { Event } from './bookings/entities/event.entity';

dotenv.config();

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_HOSTDB_PORT ?? 5432),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'admin',
      database: process.env.DB_DATABASE || 'test_db',
      entities: [Booking, Event],
      synchronize: true, 
    }),
    BookingsModule,
  ],
})
export class AppModule {}

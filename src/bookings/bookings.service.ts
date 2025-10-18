import { Injectable, BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Booking } from './entities/booking.entity';
import { Event } from './entities/event.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingRepo: Repository<Booking>,
    @InjectRepository(Event)
    private eventRepo: Repository<Event>,
  ) {}

  async reserve(event_id: number, user_id: string) {
  let event = await this.eventRepo.findOne({
    where: { id: event_id },
    relations: ['bookings'],
  });

  if (!event) {
    event = this.eventRepo.create({
      id: event_id,
      name: `Event ${event_id}`,
      total_seats: 50,
      bookings: [], // обязательно инициализируем пустой массив
    });
    await this.eventRepo.save(event);
  }

  const alreadyBooked = await this.bookingRepo.findOne({
    where: { eventId: event.id, user_id },
  });

  if (alreadyBooked) throw new BadRequestException('User already booked for this event');

  if ((event.bookings?.length || 0) >= event.total_seats) {
    throw new BadRequestException('No available seats');
  }

  const booking = this.bookingRepo.create({
    eventId: event.id,
    user_id,
  });

  return this.bookingRepo.save(booking);
}

}

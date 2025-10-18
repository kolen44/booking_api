import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { BookingsService } from './bookings.service';

@Controller('api/bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post('reserve')
  async reserve(@Body() body: { event_id?: number; user_id?: string }) {
    if (!body?.event_id || !body?.user_id) {
      throw new BadRequestException('event_id and user_id are required');
    }

    return this.bookingsService.reserve(body.event_id, body.user_id);
  }
}

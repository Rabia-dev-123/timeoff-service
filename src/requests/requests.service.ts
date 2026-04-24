import { Injectable, BadRequestException , NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Request } from './request.entity';

@Injectable()
export class RequestsService {
  constructor(
    @InjectRepository(Request)
    private requestRepository: Repository<Request>,
  ) {}

  async create(data: Partial<Request>) {
    const { startDate, endDate } = data;
      if (!startDate || !endDate) {
    throw new BadRequestException('Dates are required');
  }

    const start = new Date(startDate);
    const end = new Date(endDate);

    // ❌ Invalid date
    if (end < start) {
      throw new BadRequestException(
        'End date cannot be before start date',
      );
    }

    // 📅 Calculate days
    const diffTime = end.getTime() - start.getTime();
    const days = diffTime / (1000 * 60 * 60 * 24) + 1;

    // ❌ Balance check
    const MAX_DAYS = 10;

    if (days > MAX_DAYS) {
      throw new BadRequestException('Insufficient leave balance');
    }

    // ✅ Save request
    const request = this.requestRepository.create({
      ...data,
      status: 'pending',
    });

    return this.requestRepository.save(request);
  }
async approve(id: number) {
  const request = await this.requestRepository.findOne({ where: { id } });

  if (!request) {
    throw new NotFoundException('Request not found');
  }

  if (request.status !== 'pending') {
    throw new BadRequestException('Request already processed');
  }

  request.status = 'approved';
  return this.requestRepository.save(request);
}

async reject(id: number) {
  const request = await this.requestRepository.findOne({ where: { id } });

  if (!request) {
    throw new NotFoundException('Request not found');
  }

  if (request.status !== 'pending') {
    throw new BadRequestException('Request already processed');
  }

  request.status = 'rejected';
  return this.requestRepository.save(request);
}
  async findAll() {
    return this.requestRepository.find();
  }
}
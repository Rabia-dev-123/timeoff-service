import { Controller, Post, Patch,Param, Body, Get, BadRequestException } from '@nestjs/common';
import { RequestsService } from './requests.service';

@Controller('requests')
export class RequestsController {
  constructor(private readonly requestsService: RequestsService) {}

  @Post()
  create(@Body() body: any) {
    const { employeeId, leaveType, startDate, endDate } = body;

    if (!employeeId || !leaveType || !startDate || !endDate) {
      throw new BadRequestException('Missing required fields');
    }

    return this.requestsService.create(body);
  }
  @Patch('approve/:id')
approve(@Param('id') id: string) {
  return this.requestsService.approve(Number(id));
}

@Patch('reject/:id')
reject(@Param('id') id: string) {
  return this.requestsService.reject(Number(id));
}

  @Get()
  findAll() {
    return this.requestsService.findAll();
  }
}
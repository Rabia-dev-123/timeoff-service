import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { EmployeesController } from './employees/employees.controller';
import { EmployeesService } from './employees/employees.service';

import { BalanceController } from './balance/balance.controller';
import { BalanceService } from './balance/balance.service';

import { HcmController } from './hcm/hcm.controller';
import { HcmService } from './hcm/hcm.service';

import { RequestsModule } from './requests/requests.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'db.sqlite',
      autoLoadEntities: true,
      synchronize: true,
    }),
    RequestsModule, // ✅ correct
  ],
  controllers: [
    AppController,
    EmployeesController,
    BalanceController,
    HcmController,
  ],
  providers: [
    AppService,
    EmployeesService,
    BalanceService,
    HcmService,
  ],
})
export class AppModule {}
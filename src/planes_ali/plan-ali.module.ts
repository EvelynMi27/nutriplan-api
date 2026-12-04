import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlanAli } from './entities/plan-ali.entity.js';
import { PlanAliService } from './plan-ali.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([PlanAli])],
  providers: [PlanAliService],
  exports: [PlanAliService, TypeOrmModule],
})
export class PlanAliModule {}
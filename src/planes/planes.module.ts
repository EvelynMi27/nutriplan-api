import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Plan } from './entities/plan.entity.js';
import { PlanesService } from './planes.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Plan])],
  providers: [PlanesService],
  exports: [PlanesService, TypeOrmModule],
})
export class PlanesModule {}
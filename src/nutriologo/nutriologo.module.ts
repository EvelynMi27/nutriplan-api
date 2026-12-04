import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nutriologo } from './entities/nutriologo.entity.js';
import { NutriologoController } from './nutriologo.controller.js';
import { NutriologoService } from './nutriologo.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Nutriologo])],
  controllers: [NutriologoController],
  providers: [NutriologoService],
  exports: [NutriologoService, TypeOrmModule],
})
export class NutriologoModule {}
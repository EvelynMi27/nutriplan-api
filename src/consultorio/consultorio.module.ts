import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsultorioController } from './consultorio.controller.js';
import { ConsultorioService } from './consultorio.service.js';
import { Consultorio } from './entities/consultorio.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Consultorio])],
  controllers: [ConsultorioController],
  providers: [ConsultorioService],
  exports: [ConsultorioService],
})
export class ConsultorioModule {}

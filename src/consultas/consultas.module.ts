import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Consulta } from './entities/consulta.entity.js';
import { ConsultasController } from './consulta.controller.js';
import { ConsultasService } from './consultas.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Consulta])],
  controllers: [ConsultasController],
  providers: [ConsultasService],
  exports: [ConsultasService, TypeOrmModule],
})
export class ConsultasModule {}
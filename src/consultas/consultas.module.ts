import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Consulta } from './entities/consulta.entity.js';
import { ConsultasService } from './consultas.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Consulta])],
  providers: [ConsultasService],
  exports: [ConsultasService, TypeOrmModule],
})
export class ConsultasModule {}

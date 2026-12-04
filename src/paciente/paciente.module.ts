import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Paciente } from './entities/paciente.entity.js';
import { PacienteService } from './paciente.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Paciente])],
  providers: [PacienteService],
  exports: [PacienteService, TypeOrmModule],
})
export class PacienteModule {}
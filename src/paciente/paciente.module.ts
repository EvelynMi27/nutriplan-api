import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Paciente } from './entities/paciente.entity.js';
import { PacienteController } from './paciente.controller.js';
import { PacienteService } from './paciente.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Paciente])],
  controllers: [PacienteController],
  providers: [PacienteService],
  exports: [PacienteService, TypeOrmModule],
})
export class PacienteModule {}
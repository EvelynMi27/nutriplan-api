import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';
import { CreatePacienteDto } from './create-paciente.dto.js';

export class UpdatePacienteDto extends PartialType(CreatePacienteDto) {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrMod?: number;
}
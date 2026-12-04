import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';
import { CreateConsultaDto } from './create-consulta.dto.js';

export class UpdateConsultaDto extends PartialType(CreateConsultaDto) {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrMod?: number;
}

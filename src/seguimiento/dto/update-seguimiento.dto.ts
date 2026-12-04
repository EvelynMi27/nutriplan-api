import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';
import { CreateSeguimientoDto } from './create-seguimiento.dto.js';

export class UpdateSeguimientoDto extends PartialType(CreateSeguimientoDto) {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrMod?: number;
}
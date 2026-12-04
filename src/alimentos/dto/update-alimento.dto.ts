import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';
import { CreateAlimentoDto } from './create-alimento.dto.js';

export class UpdateAlimentoDto extends PartialType(CreateAlimentoDto) {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrMod?: number;
}

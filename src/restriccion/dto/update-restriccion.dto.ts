import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';
import { CreateRestriccionDto } from './create-restriccion.dto.js';

export class UpdateRestriccionDto extends PartialType(CreateRestriccionDto) {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrMod?: number;
}

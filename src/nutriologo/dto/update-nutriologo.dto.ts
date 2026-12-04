import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';
import { CreateNutriologoDto } from './create-nutriologo.dto.js';

export class UpdateNutriologoDto extends PartialType(CreateNutriologoDto) {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrMod?: number;
}

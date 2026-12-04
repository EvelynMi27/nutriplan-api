import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';
import { CreatePlanDto } from './create-plan.dto.js';

export class UpdatePlanDto extends PartialType(CreatePlanDto) {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrMod?: number;
}
import { Type } from 'class-transformer';
import {
  IsEnum, IsInt, IsNumber, IsOptional, IsString, Max, MaxLength, Min,
} from 'class-validator';
import { Comida } from '../entities/plan-ali.entity.js';

export class CreatePlanAliDto {
  @Type(() => Number)
  @IsInt()
  idPlan: number;

  @Type(() => Number)
  @IsInt()
  idAl: number;

  @IsEnum(Comida)
  comida: Comida;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(7)
  diaSemana: number;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(9999.99)
  cantidad: number;

  @IsOptional()
  @IsString()
  @MaxLength(15)
  unidad?: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  notas?: string;
}
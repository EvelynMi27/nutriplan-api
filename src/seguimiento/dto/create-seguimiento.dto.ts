import { Type } from 'class-transformer';
import {
  IsDate, IsInt, IsNumber, IsOptional, IsString, Max, MaxLength, Min,
} from 'class-validator';

export class CreateSeguimientoDto {
  @Type(() => Number)
  @IsInt()
  idPlan: number;

  @Type(() => Date)
  @IsDate()
  fechaMed: Date;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(999.99)
  peso?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9.99)
  estatura?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(999.99)
  circCint?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(100)
  porcGrasa?: number;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  comentarios?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrCrea?: number;
}
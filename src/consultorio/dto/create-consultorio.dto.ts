import { Type } from 'class-transformer';
import {
  IsDate,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateConsultorioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  nombre: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  ubicacion?: string;

  @IsOptional()
  @IsString()
  @MaxLength(15)
  telefono?: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  horarioAper?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  horarioCie?: Date;

  // Si usas autenticación, toma este valor del token y no del body
  @IsOptional()
  @IsInt()
  @Min(1)
  usrCrea?: number;
}

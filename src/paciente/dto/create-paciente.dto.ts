import { Type } from 'class-transformer';
import {
  IsDate, IsIn, IsInt, IsNumber, IsOptional, IsString, Max, MaxLength, Min,
} from 'class-validator';

export class CreatePacienteDto {
  @Type(() => Number)
  @IsInt()
  idUsr: number;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  fechaNac?: Date;

  @IsOptional()
  @IsIn(['M', 'F'])
  sexo?: 'M' | 'F';

  @IsOptional()
  @IsString()
  @MaxLength(15)
  telefono?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(999.99)
  pesoIni?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(9.99)
  estIni?: number;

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
  anteced?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrCrea?: number;
}
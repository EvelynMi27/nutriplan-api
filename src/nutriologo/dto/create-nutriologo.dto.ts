import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateNutriologoDto {
  @Type(() => Number)
  @IsInt()
  idUsr: number;

  @Type(() => Number)
  @IsInt()
  idCon: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  cedula: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  especialidad?: string;

  @IsOptional()
  @IsString()
  @MaxLength(15)
  telefono?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrCrea?: number;
}

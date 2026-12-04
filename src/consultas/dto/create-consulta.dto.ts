import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { EstadoConsulta, TipoConsulta } from '../entities/consulta.entity.js';

export class CreateConsultaDto {
  @Type(() => Number)
  @IsInt()
  idPa: number;

  @Type(() => Number)
  @IsInt()
  idNu: number;

  @Type(() => Date)
  @IsDate()
  fechaHora: Date;

  @IsEnum(TipoConsulta)
  tipo: TipoConsulta;

  @IsOptional()
  @IsEnum(EstadoConsulta)
  estado?: EstadoConsulta;

  @IsOptional()
  @IsString()
  notas?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  usrCrea?: number;
}

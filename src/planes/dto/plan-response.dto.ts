import { ResumenDto } from '../../common/resumen.mapper.js';
import { PacienteResponseDto } from '../../paciente/dto/paciente-response.dto.js';
import { EstadoPlan } from '../entities/plan.entity.js';

export class PlanResponseDto {
  id: number;
  idNu: number;
  idTipo: number;
  idPa: number;
  fechaIni?: Date;
  fechaFin?: Date;
  objetivo?: string;
  caloriasDiarias?: number;
  estado: EstadoPlan;
  observaciones?: string;
  paciente?: PacienteResponseDto;
  nutriologo?: ResumenDto;
  tipo?: ResumenDto;
}

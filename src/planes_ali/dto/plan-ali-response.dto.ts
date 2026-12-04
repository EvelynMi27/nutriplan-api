import { ResumenDto } from '../../common/resumen.mapper.js';
import { PlanResponseDto } from '../../planes/dto/plan-response.dto.js';
import { Comida } from '../entities/plan-ali.entity.js';

export class PlanAliResponseDto {
  id: number;
  idPlan: number;
  idAl: number;
  comida: Comida;
  diaSemana: number;
  cantidad: number;
  unidad?: string;
  notas?: string;
  plan?: PlanResponseDto;
  alimento?: ResumenDto;
}

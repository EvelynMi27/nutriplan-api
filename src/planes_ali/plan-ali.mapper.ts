import { PlanAli } from './entities/plan-ali.entity.js';
import { PlanAliResponseDto } from './dto/plan-ali-response.dto.js';
import { toResumen } from '../common/resumen.mapper.js';
import { toPlanResponse } from '../planes/plan.mapper.js';

export function toPlanAliResponse(e: PlanAli): PlanAliResponseDto {
  return {
    id: e.id,
    idPlan: e.idPlan,
    idAl: e.idAl,
    comida: e.comida,
    diaSemana: e.diaSemana,
    cantidad: e.cantidad,
    unidad: e.unidad,
    notas: e.notas,
    plan: e.plan ? toPlanResponse(e.plan) : undefined,
    alimento: toResumen(e.alimento),
  };
}

import { Seguimiento } from './entities/seguimiento.entity.js';
import { SeguimientoResponseDto } from './dto/seguimiento-response.dto.js';
import { toPlanResponse } from '../planes/plan.mapper.js';

export function toSeguimientoResponse(e: Seguimiento): SeguimientoResponseDto {
  return {
    id: e.id,
    idPlan: e.idPlan,
    fechaMed: e.fechaMed,
    peso: e.peso,
    estatura: e.estatura,
    circCint: e.circCint,
    porcGrasa: e.porcGrasa,
    comentarios: e.comentarios,
    plan: e.plan ? toPlanResponse(e.plan) : undefined,
  };
}

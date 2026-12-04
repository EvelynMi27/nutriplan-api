import { Plan } from './entities/plan.entity.js';
import { PlanResponseDto } from './dto/plan-response.dto.js';
import { toResumen } from '../common/resumen.mapper.js';
import { toPacienteResponse } from '../paciente/paciente.mapper.js';

export function toPlanResponse(e: Plan): PlanResponseDto {
  return {
    id: e.id,
    idNu: e.idNu,
    idTipo: e.idTipo,
    idPa: e.idPa,
    fechaIni: e.fechaIni,
    fechaFin: e.fechaFin,
    objetivo: e.objetivo,
    caloriasDiarias: e.caloriasDiarias,
    estado: e.estado,
    observaciones: e.observaciones,
    paciente: e.paciente ? toPacienteResponse(e.paciente) : undefined,
    nutriologo: toResumen(e.nutriologo),
    tipo: toResumen(e.tipo),
  };
}

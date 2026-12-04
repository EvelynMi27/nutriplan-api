import { Consulta } from './entities/consulta.entity.js';
import { ConsultaResponseDto } from './dto/consulta-response.dto.js';
import { toResumen } from '../common/resumen.mapper.js';
import { toPacienteResponse } from '../paciente/paciente.mapper.js';

export function toConsultaResponse(e: Consulta): ConsultaResponseDto {
  return {
    id: e.id,
    idPa: e.idPa,
    idNu: e.idNu,
    fechaHora: e.fechaHora,
    tipo: e.tipo,
    estado: e.estado,
    notas: e.notas,
    paciente: e.paciente ? toPacienteResponse(e.paciente) : undefined,
    nutriologo: toResumen(e.nutriologo),
  };
}

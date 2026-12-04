import { TpoRest } from './entities/tpo-rest.entity.js';
import { TpoRestResponseDto } from './dto/tpo-rest-response.dto.js';
import { toResumen } from '../common/resumen.mapper.js';

export function toTpoRestResponse(e: TpoRest): TpoRestResponseDto {
  return {
    id: e.id,
    idRes: e.idRes,
    idTipo: e.idTipo,
    restriccion: toResumen(e.restriccion),
    tipo: toResumen(e.tipo),
  };
}

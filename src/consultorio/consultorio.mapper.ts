import { Consultorio } from './entities/consultorio.entity.js';
import { ConsultorioResponseDto } from './dto/consultorio-response.dto.js';

export function toConsultorioResponse(e: Consultorio): ConsultorioResponseDto {
  return {
    id: e.id,
    nombre: e.nombre,
    ubicacion: e.ubicacion,
    telefono: e.telefono,
    horarioAper: e.horarioAper,
    horarioCie: e.horarioCie,
  };
}

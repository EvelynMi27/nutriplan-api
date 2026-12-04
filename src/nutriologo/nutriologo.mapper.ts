import { Nutriologo } from './entities/nutriologo.entity.js';
import { NutriologoResponseDto } from './dto/nutriologo-response.dto.js';
import { toResumen } from '../common/resumen.mapper.js';

export function toNutriologoResponse(e: Nutriologo): NutriologoResponseDto {
  return {
    id: e.id,
    idUsr: e.idUsr,
    idCon: e.idCon,
    cedula: e.cedula,
    especialidad: e.especialidad,
    telefono: e.telefono,
    usuario: toResumen(e.usuario),
    consultorio: toResumen(e.consultorio),
  };
}

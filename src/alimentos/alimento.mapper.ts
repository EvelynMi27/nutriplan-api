import { Alimento } from './entities/alimento.entity.js';
import { AlimentoResponseDto } from './dto/alimento-response.dto.js';
import { toResumen } from '../common/resumen.mapper.js';

export function toAlimentoResponse(e: Alimento): AlimentoResponseDto {
  return {
    id: e.id,
    idCat: e.idCat,
    nombre: e.nombre,
    calo100g: e.calo100g,
    prote100g: e.prote100g,
    carbo100g: e.carbo100g,
    grasas100g: e.grasas100g,
    unidadBase: e.unidadBase,
    categoria: toResumen(e.categoria),
  };
}

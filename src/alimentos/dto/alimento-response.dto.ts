import { ResumenDto } from '../../common/resumen.mapper.js';

export class AlimentoResponseDto {
  id: number;
  idCat: number;
  nombre: string;
  calo100g?: number;
  prote100g?: number;
  carbo100g?: number;
  grasas100g?: number;
  unidadBase?: string;
  categoria?: ResumenDto;
}

import { ResumenDto } from '../../common/resumen.mapper.js';

export class TpoRestResponseDto {
  id: number;
  idRes: number;
  idTipo: number;
  restriccion?: ResumenDto;
  tipo?: ResumenDto;
}

import { ResumenDto } from '../../common/resumen.mapper.js';

export class PacienteResponseDto {
  id: number;
  idUsr: number;
  fechaNac?: Date;
  sexo?: string;
  telefono?: string;
  pesoIni?: number;
  estIni?: number;
  circCint?: number;
  porcGrasa?: number;
  anteced?: string;
  usuario?: ResumenDto;
}

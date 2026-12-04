import { Paciente } from './entities/paciente.entity.js';
import { PacienteResponseDto } from './dto/paciente-response.dto.js';
import { toResumen } from '../common/resumen.mapper.js';

export function toPacienteResponse(e: Paciente): PacienteResponseDto {
  return {
    id: e.id,
    idUsr: e.idUsr,
    fechaNac: e.fechaNac,
    sexo: e.sexo,
    telefono: e.telefono,
    pesoIni: e.pesoIni,
    estIni: e.estIni,
    circCint: e.circCint,
    porcGrasa: e.porcGrasa,
    anteced: e.anteced,
    usuario: toResumen(e.usuario),
  };
}

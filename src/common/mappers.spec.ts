import { describe, expect, it } from 'vitest';
import { auditoria } from './test-utils.js';
import { toResumen } from './resumen.mapper.js';
import { toUsuarioResponse } from '../usuarios/usuario.mapper.js';
import { toAlimentoResponse } from '../alimentos/alimento.mapper.js';
import { toNutriologoResponse } from '../nutriologo/nutriologo.mapper.js';
import { toConsultorioResponse } from '../consultorio/consultorio.mapper.js';
import { toCatAlimentoResponse } from '../cat-alimento/cat-alimento.mapper.js';
import { toTipoResponse } from '../tipo/tipo.mapper.js';
import { toRolResponse } from '../rol/rol.mapper.js';
import { toRestriccionResponse } from '../restriccion/restriccion.mapper.js';

const INTERNOS = /passw|password|status|usrCrea|feCrea|usrMod|feMod/;
const usuario = { id: 2, nombre: 'Laura', apellido: 'Martínez', correo: 'laura@nutriplan.test', passw: '$2b$hash', ...auditoria };

describe('mappers de entidad a DTO', () => {
  it('usuario: no incluye passw ni auditoría', () => {
    const dto = toUsuarioResponse(usuario as any);
    expect(dto).toEqual({ id: 2, nombre: 'Laura', apellido: 'Martínez', correo: 'laura@nutriplan.test' });
    expect(JSON.stringify(dto)).not.toMatch(INTERNOS);
  });

  it('alimento: resume la categoría y omite auditoría', () => {
    const dto = toAlimentoResponse({ id: 1, idCat: 3, nombre: 'Avena', calo100g: 389, categoria: { id: 3, nombre: 'CEREALES' }, ...auditoria } as any);
    expect(dto).toMatchObject({ id: 1, nombre: 'Avena', categoria: { id: 3, nombre: 'CEREALES' } });
    expect(JSON.stringify(dto)).not.toMatch(INTERNOS);
  });

  it('nutriólogo: resume usuario y consultorio sin passw', () => {
    const dto = toNutriologoResponse({ id: 1, idUsr: 2, idCon: 1, cedula: 'CED1', usuario, consultorio: { id: 1, nombre: 'Centro', ...auditoria }, ...auditoria } as any);
    expect(dto.usuario).toEqual({ id: 2, nombre: 'Laura', apellido: 'Martínez', correo: 'laura@nutriplan.test' });
    expect(dto.consultorio).toEqual({ id: 1, nombre: 'Centro' });
    expect(JSON.stringify(dto)).not.toMatch(INTERNOS);
  });

  it('consultorio, categoría y tipo: sin columnas internas', () => {
    const dtos = [
      toConsultorioResponse({ id: 1, nombre: 'Centro', ubicacion: null, telefono: null, horarioAper: null, horarioCie: null, ...auditoria } as any),
      toCatAlimentoResponse({ id: 1, nombre: 'FRUTAS', ...auditoria } as any),
      toTipoResponse({ id: 1, nombre: 'PERDIDA_PESO', descr: 'x', obj_gen: 'y', ...auditoria } as any),
      toRolResponse({ id: 1, nombre: 'ADMIN', descr: 'x' } as any),
      toRestriccionResponse({ id: 1, nombre: 'SIN_GLUTEN', descr: 'x', ...auditoria } as any),
    ];
    for (const dto of dtos) expect(JSON.stringify(dto)).not.toMatch(INTERNOS);
  });

  it('toResumen incluye el apellido del usuario', () => {
    expect(toResumen(usuario)).toMatchObject({ apellido: 'Martínez' });
  });
});

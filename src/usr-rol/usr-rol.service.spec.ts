import { NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it } from 'vitest';
import { mockRepo, auditoria, usuarioCrudo } from '../common/test-utils.js';
import { UsrRolService } from './usr-rol.service.js';

const fila = { id: 1, idUsr: 9, idRol: 2, usuario: usuarioCrudo, rol: { id: 2, nombre: 'PACIENTE', descr: 'x' } };

// Ni password ni columnas internas, tampoco en objetos anidados
function sinInternos(dto: unknown) {
  expect(JSON.stringify(dto)).not.toMatch(/password|passw|status|usrCrea|feCrea|usrMod|feMod/);
}

function esperaJoins(mock: ReturnType<typeof mockRepo>) {
  expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.usuario$/), 'usuario');
  expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.rol$/), 'rol');
}

describe('UsrRolService (peticiones con INNER JOIN)', () => {
  let mock: ReturnType<typeof mockRepo>;
  let service: UsrRolService;

  beforeEach(() => {
    mock = mockRepo();
    service = new UsrRolService(mock.repo as any);
  });

  describe('findAll', () => {
    it('éxito: hace INNER JOIN con USUARIOS y ROL y devuelve el DTO', async () => {
      mock.qb.getMany.mockResolvedValue([{ ...fila, usuario: { ...usuarioCrudo, ...auditoria } }]);

      const res = await service.findAll();

      esperaJoins(mock);
      expect(res).toEqual([{ id: 1, idUsr: 9, idRol: 2, usuario: { id: 9, nombre: 'Ana' }, rol: { id: 2, nombre: 'PACIENTE' } }]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findAll()).rejects.toThrow('ORA-03113');
    });
  });

  describe('findByUsuario', () => {
    it('éxito: filtra por usuario', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findByUsuario(9);

      esperaJoins(mock);
      expect(mock.qb.andWhere).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ idUsr: 9 }));
      expect(res).toMatchObject([{ idUsr: 9 }]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findByUsuario(9)).rejects.toThrow('ORA-03113');
    });
  });

  describe('findByRol', () => {
    it('éxito: filtra por rol', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findByRol(2);

      esperaJoins(mock);
      expect(mock.qb.andWhere).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ idRol: 2 }));
      expect(res).toMatchObject([{ idRol: 2 }]);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findByRol(2)).rejects.toThrow('ORA-03113');
    });
  });

  describe('findOne', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getOne.mockResolvedValue(fila);

      const res = await service.findOne(1);

      esperaJoins(mock);
      expect(mock.qb.andWhere).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ id: 1 }));
      expect(res).toMatchObject({ id: 1 });
      sinInternos(res);
    });

    it('error: lanza NotFoundException si no existe', async () => {
      mock.qb.getOne.mockResolvedValue(null);

      await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
    });
  });
});

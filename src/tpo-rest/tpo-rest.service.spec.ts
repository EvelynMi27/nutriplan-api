import { NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it } from 'vitest';
import { mockRepo, auditoria } from '../common/test-utils.js';
import { TpoRestService } from './tpo-rest.service.js';

const fila = {
  id: 1,
  idRes: 3,
  idTipo: 4,
  restriccion: { id: 3, nombre: 'SIN_GLUTEN', descr: 'x', ...auditoria },
  tipo: { id: 4, nombre: 'PERDIDA_PESO', descr: 'y', obj_gen: 'z' },
};

// Ni columnas internas, tampoco en objetos anidados
function sinInternos(dto: unknown) {
  expect(JSON.stringify(dto)).not.toMatch(/password|passw|status|usrCrea|feCrea|usrMod|feMod/);
}

function esperaJoins(mock: ReturnType<typeof mockRepo>) {
  expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.restriccion$/), 'restriccion');
  expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.tipo$/), 'tipo');
}

describe('TpoRestService (peticiones con INNER JOIN)', () => {
  let mock: ReturnType<typeof mockRepo>;
  let service: TpoRestService;

  beforeEach(() => {
    mock = mockRepo();
    service = new TpoRestService(mock.repo as any);
  });

  describe('findAll', () => {
    it('éxito: hace INNER JOIN con RESTRICCION y TIPO y devuelve el DTO', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findAll();

      esperaJoins(mock);
      expect(res).toEqual([
        { id: 1, idRes: 3, idTipo: 4, restriccion: { id: 3, nombre: 'SIN_GLUTEN' }, tipo: { id: 4, nombre: 'PERDIDA_PESO' } },
      ]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findAll()).rejects.toThrow('ORA-03113');
    });
  });

  describe('findByTipo', () => {
    it('éxito: filtra por tipo de plan', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findByTipo(4);

      esperaJoins(mock);
      expect(mock.qb.andWhere).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ idTipo: 4 }));
      expect(res).toMatchObject([{ idTipo: 4 }]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findByTipo(4)).rejects.toThrow('ORA-03113');
    });
  });

  describe('findByRestriccion', () => {
    it('éxito: filtra por restricción', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findByRestriccion(3);

      esperaJoins(mock);
      expect(mock.qb.andWhere).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ idRes: 3 }));
      expect(res).toMatchObject([{ idRes: 3 }]);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findByRestriccion(3)).rejects.toThrow('ORA-03113');
    });
  });

  describe('findOne', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getOne.mockResolvedValue(fila);

      const res = await service.findOne(1);

      esperaJoins(mock);
      expect(res).toMatchObject({ id: 1 });
      sinInternos(res);
    });

    it('error: lanza NotFoundException si no existe', async () => {
      mock.qb.getOne.mockResolvedValue(null);

      await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
    });
  });
});

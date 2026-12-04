import { NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it } from 'vitest';
import { mockRepo, auditoria } from '../common/test-utils.js';
import { PlanAliService } from './plan-ali.service.js';

const fila = { id: 1, idPlan: 5, idAl: 6, plan: { id: 5, ...auditoria }, alimento: { id: 6, nombre: 'Avena', ...auditoria } };

// Ni password ni columnas internas, tampoco en objetos anidados
function sinInternos(dto: unknown) {
  expect(JSON.stringify(dto)).not.toMatch(/password|status|usrCrea|feCrea|usrMod|feMod/);
}

describe('PlanAliService (peticiones con INNER JOIN)', () => {
  let mock: ReturnType<typeof mockRepo>;
  let service: PlanAliService;

  beforeEach(() => {
    mock = mockRepo();
    service = new PlanAliService(mock.repo as any);
  });

  describe('findAll', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findAll();

      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.plan$/), 'plan');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.alimento$/), 'alimento');
      expect(res).toMatchObject([{ id: 1 }]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findAll()).rejects.toThrow('ORA-03113');
    });
  });

  describe('findByPlan', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findByPlan(5);

      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.alimento$/), 'alimento');
      expect(mock.qb.where).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ idPlan: 5 }));
      expect(res).toMatchObject([{ id: 1 }]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findByPlan(5)).rejects.toThrow('ORA-03113');
    });
  });

  describe('findOne', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getOne.mockResolvedValue(fila);

      const res = await service.findOne(1);

      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.plan$/), 'plan');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.alimento$/), 'alimento');
      expect(mock.qb.where).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ id: 1 }));
      expect(res).toMatchObject({ id: 1 });
      sinInternos(res);
    });

    it('error: lanza NotFoundException si no existe', async () => {
      mock.qb.getOne.mockResolvedValue(null);

      await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
    });
  });
});

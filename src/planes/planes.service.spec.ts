import { NotFoundException } from '@nestjs/common';
import { beforeEach, describe, expect, it } from 'vitest';
import { mockRepo, auditoria, usuarioCrudo } from '../common/test-utils.js';
import { PlanesService } from './planes.service.js';

const fila = { id: 1, idPa: 2, idNu: 3, idTipo: 4, paciente: { id: 2, idUsr: 9, usuario: usuarioCrudo, ...auditoria }, nutriologo: usuarioCrudo, tipo: { id: 4, nombre: 'Base', ...auditoria }, ...auditoria };

// Ni password ni columnas internas, tampoco en objetos anidados
function sinInternos(dto: unknown) {
  expect(JSON.stringify(dto)).not.toMatch(/password|status|usrCrea|feCrea|usrMod|feMod/);
}

describe('PlanesService (peticiones con INNER JOIN)', () => {
  let mock: ReturnType<typeof mockRepo>;
  let service: PlanesService;

  beforeEach(() => {
    mock = mockRepo();
    service = new PlanesService(mock.repo as any);
  });

  describe('findAll', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findAll();

      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.paciente$/), 'paciente');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.nutriologo$/), 'nutriologo');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.tipo$/), 'tipo');
      expect(res).toMatchObject([{ id: 1 }]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findAll()).rejects.toThrow('ORA-03113');
    });
  });

  describe('findByPaciente', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findByPaciente(2);

      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.paciente$/), 'paciente');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.nutriologo$/), 'nutriologo');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.tipo$/), 'tipo');
      expect(mock.qb.where).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ idPa: 2 }));
      expect(res).toMatchObject([{ id: 1 }]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findByPaciente(2)).rejects.toThrow('ORA-03113');
    });
  });

  describe('findByNutriologo', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getMany.mockResolvedValue([fila]);

      const res = await service.findByNutriologo(3);

      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.paciente$/), 'paciente');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.nutriologo$/), 'nutriologo');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.tipo$/), 'tipo');
      expect(mock.qb.where).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({ idNu: 3 }));
      expect(res).toMatchObject([{ id: 1 }]);
      sinInternos(res);
    });

    it('error: propaga el fallo de la base de datos', async () => {
      mock.qb.getMany.mockRejectedValue(new Error('ORA-03113'));

      await expect(service.findByNutriologo(3)).rejects.toThrow('ORA-03113');
    });
  });

  describe('findOne', () => {
    it('éxito: hace INNER JOIN y devuelve el DTO', async () => {
      mock.qb.getOne.mockResolvedValue(fila);

      const res = await service.findOne(1);

      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.paciente$/), 'paciente');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.nutriologo$/), 'nutriologo');
      expect(mock.qb.innerJoinAndSelect).toHaveBeenCalledWith(expect.stringMatching(/\.tipo$/), 'tipo');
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

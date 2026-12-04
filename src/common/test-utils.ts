import { vi } from 'vitest';

// QueryBuilder falso: cada método encadena y getMany/getOne se configuran en cada prueba
export function mockRepo() {
  const qb = {
    innerJoinAndSelect: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    andWhere: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    addOrderBy: vi.fn().mockReturnThis(),
    getMany: vi.fn(),
    getOne: vi.fn(),
  };
  const repo = { createQueryBuilder: vi.fn(() => qb) };
  return { repo, qb };
}

export const usuarioCrudo = { id: 9, nombre: 'Ana', password: 'secreto', status: 'O' };
export const auditoria = { status: 'O', usrCrea: 1, feCrea: new Date(), usrMod: 1, feMod: new Date() };

import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TpoRest } from './entities/tpo-rest.entity.js';
import { CreateTpoRestDto } from './dto/create-tpo-rest.dto.js';
import { UpdateTpoRestDto } from './dto/update-tpo-rest.dto.js';
import { toTpoRestResponse } from './tpo-rest.mapper.js';
import { traducirErrorOracle } from '../common/oracle-errors.js';

const MENSAJES = {
  fk: 'La restricción o el tipo de plan indicado no existe',
  unique: 'El tipo de plan ya tiene esa restricción',
};

@Injectable()
export class TpoRestService {
  constructor(
    @InjectRepository(TpoRest) private readonly repo: Repository<TpoRest>,
  ) {}

  // UNIQUE (id_tipo, id_res): se valida antes para dar un 409 claro
  private async validarParLibre(idRes: number, idTipo: number, idActual?: number) {
    const existente = await this.repo.findOne({ where: { idRes, idTipo } });
    if (existente && existente.id !== idActual) {
      throw new ConflictException(MENSAJES.unique);
    }
  }

  private async guardar(entidad: TpoRest) {
    try {
      const guardada = await this.repo.save(entidad);
      return toTpoRestResponse(await this.findEntity(guardada.id));
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      traducirErrorOracle(error, MENSAJES);
    }
  }

  async create(dto: CreateTpoRestDto) {
    await this.validarParLibre(dto.idRes, dto.idTipo);
    return this.guardar(this.repo.create(dto));
  }

  // INNER JOIN: TPO_REST ⋈ RESTRICCION ⋈ TIPO (solo restricciones activas)
  private query() {
    return this.repo
      .createQueryBuilder('tr')
      .innerJoinAndSelect('tr.restriccion', 'restriccion')
      .innerJoinAndSelect('tr.tipo', 'tipo')
      .where('restriccion.status = :status', { status: 'O' });
  }

  async findAll() {
    const filas = await this.query()
      .orderBy('tipo.nombre', 'ASC')
      .getMany();
    return filas.map(toTpoRestResponse);
  }

  // Restricciones de un tipo de plan
  async findByTipo(idTipo: number) {
    const filas = await this.query()
      .andWhere('tr.idTipo = :idTipo', { idTipo })
      .orderBy('restriccion.nombre', 'ASC')
      .getMany();
    return filas.map(toTpoRestResponse);
  }

  // Tipos de plan que tienen una restricción
  async findByRestriccion(idRes: number) {
    const filas = await this.query()
      .andWhere('tr.idRes = :idRes', { idRes })
      .orderBy('tipo.nombre', 'ASC')
      .getMany();
    return filas.map(toTpoRestResponse);
  }

  async findOne(id: number) {
    return toTpoRestResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const item = await this.query().andWhere('tr.id = :id', { id }).getOne();
    if (!item) throw new NotFoundException(`Asignación tipo-restricción ${id} no encontrada`);
    return item;
  }

  async update(id: number, dto: UpdateTpoRestDto) {
    const actual = await this.findEntity(id);
    await this.validarParLibre(dto.idRes ?? actual.idRes, dto.idTipo ?? actual.idTipo, id);
    const item = await this.repo.preload({ id, ...dto });
    if (!item) throw new NotFoundException(`Asignación tipo-restricción ${id} no encontrada`);
    return this.guardar(item);
  }

  // Esta tabla no tiene STATUS, el borrado es físico
  async remove(id: number) {
    const item = await this.findEntity(id);
    await this.repo.remove(item);
    return { message: `Asignación tipo-restricción ${id} eliminada` };
  }
}

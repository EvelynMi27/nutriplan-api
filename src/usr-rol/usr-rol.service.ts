import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsrRol } from './entities/usr-rol.entity.js';
import { CreateUsrRolDto } from './dto/create-usr-rol.dto.js';
import { UpdateUsrRolDto } from './dto/update-usr-rol.dto.js';
import { toUsrRolResponse } from './usr-rol.mapper.js';
import { traducirErrorOracle } from '../common/oracle-errors.js';

const MENSAJES = {
  fk: 'El usuario o el rol indicado no existe',
  unique: 'El usuario ya tiene ese rol',
};

@Injectable()
export class UsrRolService {
  constructor(
    @InjectRepository(UsrRol) private readonly repo: Repository<UsrRol>,
  ) {}

  // UNIQUE (id_usr, id_rol): se valida antes para dar un 409 claro
  private async validarParLibre(idUsr: number, idRol: number, idActual?: number) {
    const existente = await this.repo.findOne({ where: { idUsr, idRol } });
    if (existente && existente.id !== idActual) {
      throw new ConflictException(MENSAJES.unique);
    }
  }

  private async guardar(entidad: UsrRol) {
    try {
      const guardada = await this.repo.save(entidad);
      return toUsrRolResponse(await this.findEntity(guardada.id));
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      traducirErrorOracle(error, MENSAJES);
    }
  }

  async create(dto: CreateUsrRolDto) {
    await this.validarParLibre(dto.idUsr, dto.idRol);
    return this.guardar(this.repo.create(dto));
  }

  // INNER JOIN: USR_ROL ⋈ USUARIOS ⋈ ROL (solo usuarios activos)
  private query() {
    return this.repo
      .createQueryBuilder('ur')
      .innerJoinAndSelect('ur.usuario', 'usuario')
      .innerJoinAndSelect('ur.rol', 'rol')
      .where('usuario.status = :status', { status: 'O' });
  }

  async findAll() {
    const filas = await this.query()
      .orderBy('usuario.nombre', 'ASC')
      .getMany();
    return filas.map(toUsrRolResponse);
  }

  // Roles de un usuario
  async findByUsuario(idUsr: number) {
    const filas = await this.query()
      .andWhere('ur.idUsr = :idUsr', { idUsr })
      .orderBy('rol.nombre', 'ASC')
      .getMany();
    return filas.map(toUsrRolResponse);
  }

  // Usuarios que tienen un rol
  async findByRol(idRol: number) {
    const filas = await this.query()
      .andWhere('ur.idRol = :idRol', { idRol })
      .orderBy('usuario.nombre', 'ASC')
      .getMany();
    return filas.map(toUsrRolResponse);
  }

  async findOne(id: number) {
    return toUsrRolResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const item = await this.query().andWhere('ur.id = :id', { id }).getOne();
    if (!item) throw new NotFoundException(`Asignación usuario-rol ${id} no encontrada`);
    return item;
  }

  async update(id: number, dto: UpdateUsrRolDto) {
    const actual = await this.findEntity(id);
    await this.validarParLibre(dto.idUsr ?? actual.idUsr, dto.idRol ?? actual.idRol, id);
    const item = await this.repo.preload({ id, ...dto });
    if (!item) throw new NotFoundException(`Asignación usuario-rol ${id} no encontrada`);
    return this.guardar(item);
  }

  // Esta tabla no tiene STATUS, el borrado es físico
  async remove(id: number) {
    const item = await this.findEntity(id);
    await this.repo.remove(item);
    return { message: `Asignación usuario-rol ${id} eliminada` };
  }
}

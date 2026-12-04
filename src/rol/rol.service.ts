import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rol } from './entities/rol.entity.js';
import { CreateRolDto } from './dto/create-rol.dto.js';
import { UpdateRolDto } from './dto/update-rol.dto.js';
import { toRolResponse } from './rol.mapper.js';

@Injectable()
export class RolService {
  constructor(@InjectRepository(Rol) private readonly repo: Repository<Rol>) {}

  // nombre es UNIQUE en la tabla: se valida antes para dar un 409 claro
  private async validarNombreLibre(nombre: string, idActual?: number) {
    const existente = await this.repo.findOne({ where: { nombre } });
    if (existente && existente.id !== idActual) {
      throw new ConflictException(`El rol "${nombre}" ya existe`);
    }
  }

  async create(dto: CreateRolDto) {
    await this.validarNombreLibre(dto.nombre);
    return toRolResponse(await this.repo.save(this.repo.create(dto)));
  }

  async findAll() {
    const filas = await this.repo.find({ order: { nombre: 'ASC' } });
    return filas.map(toRolResponse);
  }

  async findOne(id: number) {
    return toRolResponse(await this.findEntity(id));
  }

  private async findEntity(id: number) {
    const rol = await this.repo.findOne({ where: { id } });
    if (!rol) throw new NotFoundException(`Rol ${id} no encontrado`);
    return rol;
  }

  async update(id: number, dto: UpdateRolDto) {
    if (dto.nombre) await this.validarNombreLibre(dto.nombre, id);
    const rol = await this.repo.preload({ id, ...dto });
    if (!rol) throw new NotFoundException(`Rol ${id} no encontrado`);
    return toRolResponse(await this.repo.save(rol));
  }

  // Esta tabla no tiene STATUS, el borrado es físico
  async remove(id: number) {
    const rol = await this.findEntity(id);
    try {
      await this.repo.remove(rol);
    } catch (error: any) {
      // ORA-02292: hay usuarios con este rol
      if (error?.driverError?.errorNum === 2292) {
        throw new ConflictException('No se puede eliminar: hay usuarios con este rol');
      }
      throw error;
    }
    return { message: `Rol ${id} eliminado` };
  }
}

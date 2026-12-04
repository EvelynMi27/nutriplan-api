import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Restriccion } from './entities/restriccion.entity.js';
import { CreateRestriccionDto } from './dto/create-restriccion.dto.js';
import { UpdateRestriccionDto } from './dto/update-restriccion.dto.js';
import { toRestriccionResponse } from './restriccion.mapper.js';

@Injectable()
export class RestriccionService {
  constructor(
    @InjectRepository(Restriccion) private readonly repo: Repository<Restriccion>,
  ) {}

  // nombre es UNIQUE en la tabla (incluye las dadas de baja): se valida antes para dar un 409 claro
  private async validarNombreLibre(nombre: string, idActual?: number) {
    const existente = await this.repo.findOne({ where: { nombre } });
    if (existente && existente.id !== idActual) {
      throw new ConflictException(`La restricción "${nombre}" ya existe`);
    }
  }

  async create(dto: CreateRestriccionDto) {
    await this.validarNombreLibre(dto.nombre);
    return toRestriccionResponse(await this.repo.save(this.repo.create(dto)));
  }

  async findAll() {
    const filas = await this.repo.find({ where: { status: 'O' }, order: { nombre: 'ASC' } });
    return filas.map(toRestriccionResponse);
  }

  async findOne(id: number) {
    return toRestriccionResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const restriccion = await this.repo.findOne({ where: { id, status: 'O' } });
    if (!restriccion) throw new NotFoundException(`Restricción ${id} no encontrada`);
    return restriccion;
  }

  async update(id: number, dto: UpdateRestriccionDto) {
    await this.findEntity(id); // 404 si no existe o está dada de baja
    if (dto.nombre) await this.validarNombreLibre(dto.nombre, id);
    const restriccion = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!restriccion) throw new NotFoundException(`Restricción ${id} no encontrada`);
    return toRestriccionResponse(await this.repo.save(restriccion));
  }

  // Borrado lógico: STATUS = 'X'
  async remove(id: number, usrMod?: number) {
    const restriccion = await this.findEntity(id);
    restriccion.status = 'X';
    restriccion.feMod = new Date();
    if (usrMod) restriccion.usrMod = usrMod;
    await this.repo.save(restriccion);
    return { message: `Restricción ${id} dada de baja` };
  }
}

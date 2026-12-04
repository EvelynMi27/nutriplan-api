import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seguimiento } from './entities/seguimiento.entity.js';
import { CreateSeguimientoDto } from './dto/create-seguimiento.dto.js';
import { UpdateSeguimientoDto } from './dto/update-seguimiento.dto.js';
import { toSeguimientoResponse } from './seguimiento.mapper.js';

@Injectable()
export class SeguimientoService {
  constructor(
    @InjectRepository(Seguimiento) private readonly repo: Repository<Seguimiento>,
  ) {}

  async create(dto: CreateSeguimientoDto) {
    return toSeguimientoResponse(await this.repo.save(this.repo.create(dto)));
  }

  private query() {
    return this.repo
      .createQueryBuilder('s')
      .innerJoinAndSelect('s.plan', 'plan');
  }

  async findAll() {
    const filas = await this.query()
      .where('s.status = :status', { status: 'O' })
      .getMany();
    return filas.map(toSeguimientoResponse);
  }

  // Sin join: esta petición solo lee la tabla SEGUIMIENTO
  async findByPlan(idPlan: number) {
    const filas = await this.repo.find({
      where: { idPlan, status: 'O' },
      order: { fechaMed: 'ASC' },
    });
    return filas.map(toSeguimientoResponse);
  }

  async findOne(id: number) {
    return toSeguimientoResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const seg = await this.query()
      .where('s.id = :id AND s.status = :status', { id, status: 'O' })
      .getOne();
    if (!seg) throw new NotFoundException(`Seguimiento ${id} no encontrado`);
    return seg;
  }

  async update(id: number, dto: UpdateSeguimientoDto) {
    await this.findEntity(id); // 404 si no existe o está dado de baja
    const seg = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!seg) throw new NotFoundException(`Seguimiento ${id} no encontrado`);
    return toSeguimientoResponse(await this.repo.save(seg));
  }

  async remove(id: number, usrMod?: number) {
    const seg = await this.findEntity(id);
    seg.status = 'X';
    seg.feMod = new Date();
    if (usrMod) seg.usrMod = usrMod;
    await this.repo.save(seg);
    return { message: `Seguimiento ${id} dado de baja` };
  }
}
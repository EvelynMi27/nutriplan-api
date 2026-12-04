import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seguimiento } from './entities/seguimiento.entity.js';
import { CreateSeguimientoDto } from './dto/create-seguimiento.dto.js';
import { UpdateSeguimientoDto } from './dto/update-seguimiento.sto.js';

@Injectable()
export class SeguimientoService {
  constructor(
    @InjectRepository(Seguimiento) private readonly repo: Repository<Seguimiento>,
  ) {}

  create(dto: CreateSeguimientoDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ where: { status: 'O' }, relations: { plan: true } });
  }

  findByPlan(idPlan: number) {
    return this.repo.find({
      where: { idPlan, status: 'O' },
      order: { fechaMed: 'ASC' },
    });
  }

  async findOne(id: number) {
    const seg = await this.repo.findOne({
      where: { id, status: 'O' },
      relations: { plan: true },
    });
    if (!seg) throw new NotFoundException(`Seguimiento ${id} no encontrado`);
    return seg;
  }

  async update(id: number, dto: UpdateSeguimientoDto) {
    const seg = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!seg) throw new NotFoundException(`Seguimiento ${id} no encontrado`);
    return this.repo.save(seg);
  }

  async remove(id: number, usrMod?: number) {
    const seg = await this.findOne(id);
    seg.status = 'X';
    seg.feMod = new Date();
    if (usrMod) seg.usrMod = usrMod;
    await this.repo.save(seg);
    return { message: `Seguimiento ${id} dado de baja` };
  }
}
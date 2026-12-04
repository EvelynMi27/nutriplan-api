import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateConsultorioDto } from './dto/create-consultorio.dto.js';
import { UpdateConsultorioDto } from './dto/update-consultorio.dto.js';
import { Consultorio, ConsultorioStatus } from './entities/consultorio.entity.js';
import { toConsultorioResponse } from './consultorio.mapper.js';

@Injectable()
export class ConsultorioService {
  constructor(
    @InjectRepository(Consultorio)
    private readonly repo: Repository<Consultorio>,
  ) {}

  async create(dto: CreateConsultorioDto) {
    return toConsultorioResponse(await this.repo.save(this.repo.create(dto)));
  }

  async findAll() {
    const filas = await this.repo.find({
      where: { status: ConsultorioStatus.ACTIVO },
      order: { id: 'ASC' },
    });
    return filas.map(toConsultorioResponse);
  }

  async findOne(id: number) {
    return toConsultorioResponse(await this.findEntity(id));
  }

  // Devuelve la entidad activa; solo para uso interno del service
  private async findEntity(id: number) {
    const consultorio = await this.repo.findOneBy({ id, status: ConsultorioStatus.ACTIVO });
    if (!consultorio) {
      throw new NotFoundException(`Consultorio ${id} no encontrado`);
    }
    return consultorio;
  }

  async update(id: number, dto: UpdateConsultorioDto) {
    const consultorio = await this.findEntity(id);
    this.repo.merge(consultorio, dto, { feMod: new Date() });
    return toConsultorioResponse(await this.repo.save(consultorio));
  }

  // Borrado lógico: STATUS = 'X'
  async remove(id: number, usrMod?: number) {
    const consultorio = await this.findEntity(id);
    consultorio.status = ConsultorioStatus.INACTIVO;
    consultorio.feMod = new Date();
    if (usrMod) consultorio.usrMod = usrMod;
    await this.repo.save(consultorio);
    return { message: `Consultorio ${id} dado de baja` };
  }
}

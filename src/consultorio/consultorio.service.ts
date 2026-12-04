import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateConsultorioDto } from './dto/create-consultorio.dto.js';
import { UpdateConsultorioDto } from './dto/update-consultorio.dto.js';
import { Consultorio, ConsultorioStatus } from './entities/consultorio.entity.js';

@Injectable()
export class ConsultorioService {
  constructor(
    @InjectRepository(Consultorio)
    private readonly repo: Repository<Consultorio>,
  ) {}

  create(dto: CreateConsultorioDto): Promise<Consultorio> {
    return this.repo.save(this.repo.create(dto));
  }

  findAll(): Promise<Consultorio[]> {
    return this.repo.find({
      where: { status: ConsultorioStatus.ACTIVO },
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Consultorio> {
    const consultorio = await this.repo.findOneBy({ id });
    if (!consultorio) {
      throw new NotFoundException(`Consultorio ${id} no encontrado`);
    }
    return consultorio;
  }

  async update(id: number, dto: UpdateConsultorioDto): Promise<Consultorio> {
    const consultorio = await this.findOne(id);
    this.repo.merge(consultorio, dto, { feMod: new Date() });
    return this.repo.save(consultorio);
  }

  // Borrado lógico: STATUS = 'X'
  async remove(id: number, usrMod?: number): Promise<Consultorio> {
    const consultorio = await this.findOne(id);
    consultorio.status = ConsultorioStatus.INACTIVO;
    consultorio.feMod = new Date();
    if (usrMod) consultorio.usrMod = usrMod;
    return this.repo.save(consultorio);
  }
}

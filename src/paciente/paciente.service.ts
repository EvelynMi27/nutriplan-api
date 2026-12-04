import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paciente } from './entities/paciente.entity.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { UpdatePacienteDto } from './dto/update-paciente.dto.js';
import { toPacienteResponse } from './paciente.mapper.js';

@Injectable()
export class PacienteService {
  constructor(
    @InjectRepository(Paciente) private readonly repo: Repository<Paciente>,
  ) {}

  async create(dto: CreatePacienteDto) {
    return toPacienteResponse(await this.repo.save(this.repo.create(dto)));
  }

  private query() {
    return this.repo
      .createQueryBuilder('p')
      .innerJoinAndSelect('p.usuario', 'usuario');
  }

  async findAll() {
    const filas = await this.query()
      .where('p.status = :status', { status: 'O' })
      .getMany();
    return filas.map(toPacienteResponse);
  }

  async findOne(id: number) {
    return toPacienteResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const paciente = await this.query()
      .where('p.id = :id AND p.status = :status', { id, status: 'O' })
      .getOne();
    if (!paciente) throw new NotFoundException(`Paciente ${id} no encontrado`);
    return paciente;
  }

  async update(id: number, dto: UpdatePacienteDto) {
    await this.findEntity(id); // 404 si no existe o está dado de baja
    const paciente = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!paciente) throw new NotFoundException(`Paciente ${id} no encontrado`);
    return toPacienteResponse(await this.repo.save(paciente));
  }

  async remove(id: number, usrMod?: number) {
    const paciente = await this.findEntity(id);
    paciente.status = 'X';
    paciente.feMod = new Date();
    if (usrMod) paciente.usrMod = usrMod;
    await this.repo.save(paciente);
    return { message: `Paciente ${id} dado de baja` };
  }
}
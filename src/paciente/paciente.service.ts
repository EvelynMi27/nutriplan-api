import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Paciente } from './entities/paciente.entity.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { UpdatePacienteDto } from './dto/update-paciente.dto.js';

@Injectable()
export class PacienteService {
  constructor(
    @InjectRepository(Paciente) private readonly repo: Repository<Paciente>,
  ) {}

  create(dto: CreatePacienteDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ where: { status: 'O' }, relations: { usuario: true } });
  }

  async findOne(id: number) {
    const paciente = await this.repo.findOne({
      where: { id, status: 'O' },
      relations: { usuario: true },
    });
    if (!paciente) throw new NotFoundException(`Paciente ${id} no encontrado`);
    return paciente;
  }

  async update(id: number, dto: UpdatePacienteDto) {
    const paciente = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!paciente) throw new NotFoundException(`Paciente ${id} no encontrado`);
    return this.repo.save(paciente);
  }

  async remove(id: number, usrMod?: number) {
    const paciente = await this.findOne(id);
    paciente.status = 'X';
    paciente.feMod = new Date();
    if (usrMod) paciente.usrMod = usrMod;
    await this.repo.save(paciente);
    return { message: `Paciente ${id} dado de baja` };
  }
}
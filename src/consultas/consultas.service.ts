import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Consulta } from './entities/consulta.entity.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';

@Injectable()
export class ConsultasService {
  private readonly relations = { paciente: true, nutriologo: true };

  constructor(
    @InjectRepository(Consulta) private readonly repo: Repository<Consulta>,
  ) {}

  create(dto: CreateConsultaDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({
      where: { status: 'O' },
      relations: this.relations,
      order: { fechaHora: 'ASC' },
    });
  }

  findByPaciente(idPa: number) {
    return this.repo.find({
      where: { idPa, status: 'O' },
      relations: this.relations,
      order: { fechaHora: 'ASC' },
    });
  }

  findByNutriologo(idNu: number) {
    return this.repo.find({
      where: { idNu, status: 'O' },
      relations: this.relations,
      order: { fechaHora: 'ASC' },
    });
  }

  async findOne(id: number) {
    const consulta = await this.repo.findOne({
      where: { id, status: 'O' },
      relations: this.relations,
    });
    if (!consulta) throw new NotFoundException(`Consulta ${id} no encontrada`);
    return consulta;
  }

  async update(id: number, dto: UpdateConsultaDto) {
    const consulta = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!consulta) throw new NotFoundException(`Consulta ${id} no encontrada`);
    return this.repo.save(consulta);
  }

  async remove(id: number, usrMod?: number) {
    const consulta = await this.findOne(id);
    consulta.status = 'X';
    consulta.feMod = new Date();
    if (usrMod) consulta.usrMod = usrMod;
    await this.repo.save(consulta);
    return { message: `Consulta ${id} dada de baja` };
  }
}

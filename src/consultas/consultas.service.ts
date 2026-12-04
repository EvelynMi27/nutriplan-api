import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Consulta } from './entities/consulta.entity.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { toConsultaResponse } from './consulta.mapper.js';

@Injectable()
export class ConsultasService {
  constructor(
    @InjectRepository(Consulta) private readonly repo: Repository<Consulta>,
  ) {}

  async create(dto: CreateConsultaDto) {
    return toConsultaResponse(await this.repo.save(this.repo.create(dto)));
  }

  private query() {
    return this.repo
      .createQueryBuilder('c')
      .innerJoinAndSelect('c.paciente', 'paciente')
      .innerJoinAndSelect('c.nutriologo', 'nutriologo');
  }

  async findAll() {
    const filas = await this.query()
      .where('c.status = :status', { status: 'O' })
      .orderBy('c.fechaHora', 'ASC')
      .getMany();
    return filas.map(toConsultaResponse);
  }

  async findByPaciente(idPa: number) {
    const filas = await this.query()
      .where('c.idPa = :idPa AND c.status = :status', { status: 'O', idPa })
      .orderBy('c.fechaHora', 'ASC')
      .getMany();
    return filas.map(toConsultaResponse);
  }

  async findByNutriologo(idNu: number) {
    const filas = await this.query()
      .where('c.idNu = :idNu AND c.status = :status', { status: 'O', idNu })
      .orderBy('c.fechaHora', 'ASC')
      .getMany();
    return filas.map(toConsultaResponse);
  }

  async findOne(id: number) {
    return toConsultaResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const consulta = await this.query()
      .where('c.id = :id AND c.status = :status', { id, status: 'O' })
      .getOne();
    if (!consulta) throw new NotFoundException(`Consulta ${id} no encontrada`);
    return consulta;
  }

  async update(id: number, dto: UpdateConsultaDto) {
    await this.findEntity(id); // 404 si no existe o está dado de baja
    const consulta = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!consulta) throw new NotFoundException(`Consulta ${id} no encontrada`);
    return toConsultaResponse(await this.repo.save(consulta));
  }

  async remove(id: number, usrMod?: number) {
    const consulta = await this.findEntity(id);
    consulta.status = 'X';
    consulta.feMod = new Date();
    if (usrMod) consulta.usrMod = usrMod;
    await this.repo.save(consulta);
    return { message: `Consulta ${id} dada de baja` };
  }
}

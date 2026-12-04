import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan } from './entities/plan.entity.js';
import { CreatePlanDto } from './dto/create-plan.dto.js';
import { UpdatePlanDto } from './dto/update-plan.dto.js';
import { toPlanResponse } from './plan.mapper.js';

@Injectable()
export class PlanesService {
  constructor(@InjectRepository(Plan) private readonly repo: Repository<Plan>) { }

  // Replica el CHECK (fecha_fin IS NULL OR fecha_fin >= fecha_ini)
  private validarFechas(ini?: Date | string, fin?: Date | string) {
    if (ini && fin && new Date(fin) < new Date(ini)) {
      throw new BadRequestException('fechaFin no puede ser anterior a fechaIni');
    }
  }

  async create(dto: CreatePlanDto) {
    this.validarFechas(dto.fechaIni, dto.fechaFin);
    return toPlanResponse(await this.repo.save(this.repo.create(dto)));
  }

  private query() {
    return this.repo
      .createQueryBuilder('pl')
      .innerJoinAndSelect('pl.paciente', 'paciente')
      .innerJoinAndSelect('pl.nutriologo', 'nutriologo')
      .innerJoinAndSelect('pl.tipo', 'tipo');
  }

  async findAll() {
    const filas = await this.query()
      .where('pl.status = :status', { status: 'O' })
      .getMany();
    return filas.map(toPlanResponse);
  }

  async findByPaciente(idPa: number) {
    const filas = await this.query()
      .where('pl.idPa = :idPa AND pl.status = :status', { status: 'O', idPa })
      .getMany();
    return filas.map(toPlanResponse);
  }

  async findByNutriologo(idNu: number) {
    const filas = await this.query()
      .where('pl.idNu = :idNu AND pl.status = :status', { status: 'O', idNu })
      .getMany();
    return filas.map(toPlanResponse);
  }

  async findOne(id: number) {
    return toPlanResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const plan = await this.query()
      .where('pl.id = :id AND pl.status = :status', { id, status: 'O' })
      .getOne();
    if (!plan) throw new NotFoundException(`Plan ${id} no encontrado`);
    return plan;
  }

  async update(id: number, dto: UpdatePlanDto) {
    await this.findEntity(id); // 404 si no existe o está dado de baja
    const plan = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!plan) throw new NotFoundException(`Plan ${id} no encontrado`);
    this.validarFechas(plan.fechaIni, plan.fechaFin);
    return toPlanResponse(await this.repo.save(plan));
  }

  async remove(id: number, usrMod?: number) {
    const plan = await this.findEntity(id);
    plan.status = 'X';
    plan.feMod = new Date();
    if (usrMod) plan.usrMod = usrMod;
    await this.repo.save(plan);
    return { message: `Plan ${id} dado de baja` };
  }
}

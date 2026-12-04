import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlanAli } from './entities/plan-ali.entity.js';
import { CreatePlanAliDto } from './dto/create-plan-ali.dto.js';
import { UpdatePlanAliDto } from './dto/update-plan.dto.js';
import { toPlanAliResponse } from './plan-ali.mapper.js';

@Injectable()
export class PlanAliService {
  constructor(
    @InjectRepository(PlanAli) private readonly repo: Repository<PlanAli>,
  ) {}

  async create(dto: CreatePlanAliDto) {
    return toPlanAliResponse(await this.repo.save(this.repo.create(dto)));
  }

  private query() {
    return this.repo
      .createQueryBuilder('pa')
      .innerJoinAndSelect('pa.plan', 'plan')
      .innerJoinAndSelect('pa.alimento', 'alimento');
  }

  async findAll() {
    const filas = await this.query()
      .getMany();
    return filas.map(toPlanAliResponse);
  }

  async findByPlan(idPlan: number) {
    const filas = await this.repo
      .createQueryBuilder('pa')
      .innerJoinAndSelect('pa.alimento', 'alimento')
      .where('pa.idPlan = :idPlan', { idPlan })
      .orderBy('pa.diaSemana', 'ASC')
      .addOrderBy('pa.comida', 'ASC')
      .getMany();
    return filas.map(toPlanAliResponse);
  }

  async findOne(id: number) {
    return toPlanAliResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const item = await this.query()
      .where('pa.id = :id', { id })
      .getOne();
    if (!item) throw new NotFoundException(`Registro plan_ali ${id} no encontrado`);
    return item;
  }

  async update(id: number, dto: UpdatePlanAliDto) {
    const item = await this.repo.preload({ id, ...dto });
    if (!item) throw new NotFoundException(`Registro plan_ali ${id} no encontrado`);
    return toPlanAliResponse(await this.repo.save(item));
  }

  // Esta tabla no tiene STATUS, el borrado es físico
  async remove(id: number) {
    const item = await this.findEntity(id);
    await this.repo.remove(item);
    return { message: `Registro plan_ali ${id} eliminado` };
  }
}
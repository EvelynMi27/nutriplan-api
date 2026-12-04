import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlanAli } from './entities/plan-ali.entity.js';
import { CreatePlanAliDto } from './dto/create-plan-ali.dto.js';
import { UpdatePlanAliDto } from './dto/update-plan.dto.js';

@Injectable()
export class PlanAliService {
  constructor(
    @InjectRepository(PlanAli) private readonly repo: Repository<PlanAli>,
  ) {}

  create(dto: CreatePlanAliDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ relations: { plan: true, alimento: true } });
  }

  findByPlan(idPlan: number) {
    return this.repo.find({
      where: { idPlan },
      relations: { alimento: true },
      order: { diaSemana: 'ASC', comida: 'ASC' },
    });
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { id },
      relations: { plan: true, alimento: true },
    });
    if (!item) throw new NotFoundException(`Registro plan_ali ${id} no encontrado`);
    return item;
  }

  async update(id: number, dto: UpdatePlanAliDto) {
    const item = await this.repo.preload({ id, ...dto });
    if (!item) throw new NotFoundException(`Registro plan_ali ${id} no encontrado`);
    return this.repo.save(item);
  }

  // Esta tabla no tiene STATUS, el borrado es físico
  async remove(id: number) {
    const item = await this.findOne(id);
    await this.repo.remove(item);
    return { message: `Registro plan_ali ${id} eliminado` };
  }
}
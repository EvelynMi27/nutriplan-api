import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan } from './entities/plan.entity.js';
import { CreatePlanDto } from './dto/create-plan.dto.js';
import { UpdatePlanDto } from './dto/update-plan.dto.js';

@Injectable()
export class PlanesService {
    private readonly relations = { paciente: true, nutriologo: true, tipo: true };

    constructor(@InjectRepository(Plan) private readonly repo: Repository<Plan>) { }

    // Replica el CHECK (fecha_fin IS NULL OR fecha_fin >= fecha_ini)
    private validarFechas(ini?: Date | string, fin?: Date | string) {
        if (ini && fin && new Date(fin) < new Date(ini)) {
            throw new BadRequestException('fechaFin no puede ser anterior a fechaIni');
        }
    }

    create(dto: CreatePlanDto) {
        this.validarFechas(dto.fechaIni, dto.fechaFin);
        return this.repo.save(this.repo.create(dto));
    }

    findAll() {
        return this.repo.find({ where: { status: 'O' }, relations: this.relations });
    }

    findByPaciente(idPa: number) {
        return this.repo.find({ where: { idPa, status: 'O' }, relations: this.relations });
    }

    findByNutriologo(idNu: number) {
        return this.repo.find({ where: { idNu, status: 'O' }, relations: this.relations });
    }

    async findOne(id: number) {
        const plan = await this.repo.findOne({
            where: { id, status: 'O' },
            relations: this.relations,
        });
        if (!plan) throw new NotFoundException(`Plan ${id} no encontrado`);
        return plan;
    }

    async update(id: number, dto: UpdatePlanDto) {
        await this.findOne(id); // 404 si no existe o está dado de baja
        const plan = await this.repo.preload({ id, ...dto, feMod: new Date() });
        if (!plan) throw new NotFoundException(`Plan ${id} no encontrado`);
        this.validarFechas(plan.fechaIni, plan.fechaFin);
        return this.repo.save(plan);
    }

    async remove(id: number, usrMod?: number) {
        const plan = await this.findOne(id);
        plan.status = 'X';
        plan.feMod = new Date();
        if (usrMod) plan.usrMod = usrMod;
        await this.repo.save(plan);
        return { message: `Plan ${id} dado de baja` };
    }
}
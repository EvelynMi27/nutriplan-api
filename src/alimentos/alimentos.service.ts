import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Alimento } from './entities/alimento.entity.js';
import { CreateAlimentoDto } from './dto/create-alimento.dto.js';
import { UpdateAlimentoDto } from './dto/update-alimento.dto.js';
import { toAlimentoResponse } from './alimento.mapper.js';

@Injectable()
export class AlimentosService {
  constructor(
    @InjectRepository(Alimento) private readonly repo: Repository<Alimento>,
  ) {}

  async create(dto: CreateAlimentoDto) {
    return toAlimentoResponse(await this.repo.save(this.repo.create(dto)));
  }

  async findAll() {
    const filas = await this.repo.find({
      where: { status: 'O' },
      relations: { categoria: true },
      order: { nombre: 'ASC' },
    });
    return filas.map(toAlimentoResponse);
  }

  async findByCategoria(idCat: number) {
    const filas = await this.repo.find({
      where: { idCat, status: 'O' },
      relations: { categoria: true },
      order: { nombre: 'ASC' },
    });
    return filas.map(toAlimentoResponse);
  }

  // Búsqueda por nombre (sin distinguir mayúsculas), útil para armar planes
  async buscar(texto: string) {
    const filas = await this.repo.find({
      where: { nombre: ILike(`%${texto}%`), status: 'O' },
      relations: { categoria: true },
      order: { nombre: 'ASC' },
    });
    return filas.map(toAlimentoResponse);
  }

  async findOne(id: number) {
    return toAlimentoResponse(await this.findEntity(id));
  }

  // Devuelve la entidad; solo para uso interno del service
  private async findEntity(id: number) {
    const alimento = await this.repo.findOne({
      where: { id, status: 'O' },
      relations: { categoria: true },
    });
    if (!alimento) throw new NotFoundException(`Alimento ${id} no encontrado`);
    return alimento;
  }

  async update(id: number, dto: UpdateAlimentoDto) {
    await this.findEntity(id); // 404 si no existe o está dado de baja
    const alimento = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!alimento) throw new NotFoundException(`Alimento ${id} no encontrado`);
    return toAlimentoResponse(await this.repo.save(alimento));
  }

  async remove(id: number, usrMod?: number) {
    const alimento = await this.findEntity(id);
    alimento.status = 'X';
    alimento.feMod = new Date();
    if (usrMod) alimento.usrMod = usrMod;
    await this.repo.save(alimento);
    return { message: `Alimento ${id} dado de baja` };
  }
}

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Alimento } from './entities/alimento.entity.js';
import { CreateAlimentoDto } from './dto/create-alimento.dto.js';
import { UpdateAlimentoDto } from './dto/update-alimento.dto.js';

@Injectable()
export class AlimentosService {
  constructor(
    @InjectRepository(Alimento) private readonly repo: Repository<Alimento>,
  ) {}

  create(dto: CreateAlimentoDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({
      where: { status: 'O' },
      relations: { categoria: true },
      order: { nombre: 'ASC' },
    });
  }

  findByCategoria(idCat: number) {
    return this.repo.find({
      where: { idCat, status: 'O' },
      relations: { categoria: true },
      order: { nombre: 'ASC' },
    });
  }

  // Búsqueda por nombre (sin distinguir mayúsculas), útil para armar planes
  buscar(texto: string) {
    return this.repo.find({
      where: { nombre: ILike(`%${texto}%`), status: 'O' },
      relations: { categoria: true },
      order: { nombre: 'ASC' },
    });
  }

  async findOne(id: number) {
    const alimento = await this.repo.findOne({
      where: { id, status: 'O' },
      relations: { categoria: true },
    });
    if (!alimento) throw new NotFoundException(`Alimento ${id} no encontrado`);
    return alimento;
  }

  async update(id: number, dto: UpdateAlimentoDto) {
    const alimento = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!alimento) throw new NotFoundException(`Alimento ${id} no encontrado`);
    return this.repo.save(alimento);
  }

  async remove(id: number, usrMod?: number) {
    const alimento = await this.findOne(id);
    alimento.status = 'X';
    alimento.feMod = new Date();
    if (usrMod) alimento.usrMod = usrMod;
    await this.repo.save(alimento);
    return { message: `Alimento ${id} dado de baja` };
  }
}

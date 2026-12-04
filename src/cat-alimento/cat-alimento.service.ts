import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CatAlimento } from './entities/cat-alimento.entity.js';
import { CreateCatAlimentoDto } from './dto/create-cat-alimento.dto.js';
import { UpdateCatAlimentoDto } from './dto/update-cat-alimento.dto.js';
import { toCatAlimentoResponse } from './cat-alimento.mapper.js';

@Injectable()
export class CatAlimentoService {
  constructor(
    @InjectRepository(CatAlimento) private readonly repo: Repository<CatAlimento>,
  ) {}

  // nombre es UNIQUE en la tabla: se valida antes para dar un 409 claro
  private async validarNombreLibre(nombre: string, idActual?: number) {
    const existente = await this.repo.findOne({ where: { nombre } });
    if (existente && existente.id !== idActual) {
      throw new ConflictException(`La categoría "${nombre}" ya existe`);
    }
  }

  async create(dto: CreateCatAlimentoDto) {
    await this.validarNombreLibre(dto.nombre);
    return toCatAlimentoResponse(await this.repo.save(this.repo.create(dto)));
  }

  async findAll() {
    const filas = await this.repo.find({ order: { nombre: 'ASC' } });
    return filas.map(toCatAlimentoResponse);
  }

  async findOne(id: number) {
    return toCatAlimentoResponse(await this.findEntity(id));
  }

  private async findEntity(id: number) {
    const categoria = await this.repo.findOne({ where: { id } });
    if (!categoria) throw new NotFoundException(`Categoría ${id} no encontrada`);
    return categoria;
  }

  async update(id: number, dto: UpdateCatAlimentoDto) {
    if (dto.nombre) await this.validarNombreLibre(dto.nombre, id);
    const categoria = await this.repo.preload({ id, ...dto });
    if (!categoria) throw new NotFoundException(`Categoría ${id} no encontrada`);
    return toCatAlimentoResponse(await this.repo.save(categoria));
  }

  // Esta tabla no tiene STATUS, el borrado es físico
  async remove(id: number) {
    const categoria = await this.findEntity(id);
    try {
      await this.repo.remove(categoria);
    } catch (error: any) {
      // ORA-02292: hay alimentos que usan esta categoría
      if (error?.driverError?.errorNum === 2292) {
        throw new ConflictException(
          'No se puede eliminar: hay alimentos asociados a esta categoría',
        );
      }
      throw error;
    }
    return { message: `Categoría ${id} eliminada` };
  }
}

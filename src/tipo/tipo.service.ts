import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tipo } from './entities/tipo.entity.js';
import { CreateTipoDto } from './dto/create-tipo.dto.js';
import { UpdateTipoDto } from './dto/update-tipo.dto.js';
import { toTipoResponse } from './tipo.mapper.js';

@Injectable()
export class TipoService {
  constructor(
    @InjectRepository(Tipo)
    private readonly repo: Repository<Tipo>,
  ) {}

  async create(dto: CreateTipoDto) {
    return toTipoResponse(await this.repo.save(this.repo.create(dto)));
  }

  async findAll() {
    const filas = await this.repo.find({ order: { nombre: 'ASC' } });
    return filas.map(toTipoResponse);
  }

  async findOne(id: number) {
    return toTipoResponse(await this.findEntity(id));
  }

  private async findEntity(id: number) {
    const tipo = await this.repo.findOne({ where: { id } });
    if (!tipo) throw new NotFoundException(`No existe tipo ${id}`);
    return tipo;
  }

  async update(id: number, dto: UpdateTipoDto) {
    const tipo = await this.findEntity(id);
    Object.assign(tipo, dto);
    return toTipoResponse(await this.repo.save(tipo));
  }

  // Esta tabla no tiene STATUS, el borrado es físico
  async remove(id: number) {
    const tipo = await this.findEntity(id);
    try {
      await this.repo.remove(tipo);
    } catch (error: any) {
      // ORA-02292: hay planes que usan este tipo
      if (error?.driverError?.errorNum === 2292) {
        throw new ConflictException(
          'No se puede eliminar: hay planes asociados a este tipo',
        );
      }
      throw error;
    }
    return { message: `Tipo ${id} eliminado` };
  }
}

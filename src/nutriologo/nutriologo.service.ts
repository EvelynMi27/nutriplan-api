import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Nutriologo } from './entities/nutriologo.entity.js';
import { CreateNutriologoDto } from './dto/create-nutriologo.dto.js';
import { UpdateNutriologoDto } from './dto/update-nutriologo.dto.js';

@Injectable()
export class NutriologoService {
  private readonly relations = { usuario: true, consultorio: true };

  constructor(
    @InjectRepository(Nutriologo) private readonly repo: Repository<Nutriologo>,
  ) {}

  // cedula e id_usr son UNIQUE en la tabla: se validan antes para dar un 409 claro
  private async validarUnicos(dto: { cedula?: string; idUsr?: number }, idActual?: number) {
    if (dto.cedula) {
      const porCedula = await this.repo.findOne({ where: { cedula: dto.cedula } });
      if (porCedula && porCedula.id !== idActual) {
        throw new ConflictException(`La cédula ${dto.cedula} ya está registrada`);
      }
    }
    if (dto.idUsr) {
      const porUsuario = await this.repo.findOne({ where: { idUsr: dto.idUsr } });
      if (porUsuario && porUsuario.id !== idActual) {
        throw new ConflictException(`El usuario ${dto.idUsr} ya es nutriólogo`);
      }
    }
  }

  async create(dto: CreateNutriologoDto) {
    await this.validarUnicos(dto);
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ where: { status: 'O' }, relations: this.relations });
  }

  findByConsultorio(idCon: number) {
    return this.repo.find({ where: { idCon, status: 'O' }, relations: this.relations });
  }

  async findOne(id: number) {
    const nutriologo = await this.repo.findOne({
      where: { id, status: 'O' },
      relations: this.relations,
    });
    if (!nutriologo) throw new NotFoundException(`Nutriólogo ${id} no encontrado`);
    return nutriologo;
  }

  async update(id: number, dto: UpdateNutriologoDto) {
    await this.validarUnicos(dto, id);
    const nutriologo = await this.repo.preload({ id, ...dto, feMod: new Date() });
    if (!nutriologo) throw new NotFoundException(`Nutriólogo ${id} no encontrado`);
    return this.repo.save(nutriologo);
  }

  async remove(id: number, usrMod?: number) {
    const nutriologo = await this.findOne(id);
    nutriologo.status = 'X';
    nutriologo.feMod = new Date();
    if (usrMod) nutriologo.usrMod = usrMod;
    await this.repo.save(nutriologo);
    return { message: `Nutriólogo ${id} dado de baja` };
  }
}

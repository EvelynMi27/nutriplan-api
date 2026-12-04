import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
// @ts-ignore bcrypt declarations are not available in this project
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity.js';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';

const SALT_ROUNDS = 10;

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario) private readonly repo: Repository<Usuario>,
  ) {}

  private sinPassw(usuario: Usuario) {
    const { passw, ...resto } = usuario;
    return resto;
  }

  private async validarCorreoLibre(correo: string, idActual?: number) {
    const existente = await this.repo.findOne({ where: { correo } });
    if (existente && existente.id !== idActual) {
      throw new ConflictException(`El correo ${correo} ya está registrado`);
    }
  }

  async create(dto: CreateUsuarioDto) {
    await this.validarCorreoLibre(dto.correo);
    const usuario = this.repo.create({
      ...dto,
      passw: await bcrypt.hash(dto.passw, SALT_ROUNDS),
    });
    return this.sinPassw(await this.repo.save(usuario));
  }

  findAll() {
    return this.repo.find({ where: { status: 'O' } });
  }

  async findOne(id: number) {
    const usuario = await this.repo.findOne({ where: { id, status: 'O' } });
    if (!usuario) throw new NotFoundException(`Usuario ${id} no encontrado`);
    return usuario;
  }

  // Para el login: es el único método que devuelve passw (el hash)
  findByCorreo(correo: string) {
    return this.repo
      .createQueryBuilder('u')
      .addSelect('u.passw')
      .where('u.correo = :correo', { correo })
      .andWhere('u.status = :status', { status: 'O' })
      .getOne();
  }

  async update(id: number, dto: UpdateUsuarioDto) {
    if (dto.correo) await this.validarCorreoLibre(dto.correo, id);

    const data = { ...dto };
    if (dto.passw) data.passw = await bcrypt.hash(dto.passw, SALT_ROUNDS);

    const usuario = await this.repo.preload({ id, ...data, feMod: new Date() });
    if (!usuario) throw new NotFoundException(`Usuario ${id} no encontrado`);
    return this.sinPassw(await this.repo.save(usuario));
  }

  async remove(id: number, usrMod?: number) {
    const usuario = await this.findOne(id);
    usuario.status = 'X';
    usuario.feMod = new Date();
    if (usrMod) usuario.usrMod = usrMod;
    await this.repo.save(usuario);
    return { message: `Usuario ${id} dado de baja` };
  }
}

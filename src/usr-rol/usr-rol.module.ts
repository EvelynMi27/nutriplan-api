import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsrRol } from './entities/usr-rol.entity.js';
import { UsrRolController } from './usr-rol.controller.js';
import { UsrRolService } from './usr-rol.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([UsrRol])],
  controllers: [UsrRolController],
  providers: [UsrRolService],
  exports: [UsrRolService, TypeOrmModule],
})
export class UsrRolModule {}

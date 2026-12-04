import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlimentosModule } from './alimentos/alimentos.module.js';
import { CatAlimentoModule } from './cat-alimento/cat-alimento.module.js';
import { ConsultasModule } from './consultas/consultas.module.js';
import { ConsultorioModule } from './consultorio/consultorio.module.js';
import { NutriologoModule } from './nutriologo/nutriologo.module.js';
import { PacienteModule } from './paciente/paciente.module.js';
import { PlanAliModule } from './planes_ali/plan-ali.module.js';
import { PlanesModule } from './planes/planes.module.js';
import { RestriccionModule } from './restriccion/restriccion.module.js';
import { RolModule } from './rol/rol.module.js';
import { SeguimientoModule } from './seguimiento/seguimiento.module.js';
import { TipoModule } from './tipo/tipo.module.js';
import { TpoRestModule } from './tpo-rest/tpo-rest.module.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { UsrRolModule } from './usr-rol/usr-rol.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const tnsAdmin = config.get<string>('TNS_ADMIN');
        return {
          type: 'oracle',
          connectString: config.get<string>('DB_CONNECT_STRING'),
          username: config.get<string>('DB_USER'),
          password: config.get<string>('DB_PASSWORD'),
          autoLoadEntities: true, // carga las entidades de cada forFeature()
          synchronize: false,
          logging: true,
          ...(tnsAdmin && {
            extra: {
              configDir: tnsAdmin,
              walletLocation: tnsAdmin,
              walletPassword: config.get<string>('WALLET_PASSWORD'),
            },
          }),
        };
      },
    }),
    AlimentosModule,
    CatAlimentoModule,
    ConsultasModule,
    ConsultorioModule,
    NutriologoModule,
    PacienteModule,
    PlanAliModule,
    PlanesModule,
    RestriccionModule,
    RolModule,
    SeguimientoModule,
    TipoModule,
    TpoRestModule,
    UsuariosModule,
    UsrRolModule,
  ],
})
export class AppModule {}
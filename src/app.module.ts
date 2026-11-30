import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Tipo } from './tipo/entities/tipo.entity.js';
import { TipoModule } from './tipo/tipo.module.js';

@Module({
  imports:[
    ConfigModule.forRoot({isGlobal:true}),
    TypeOrmModule.forRootAsync({
      imports:[ConfigModule],
      inject:[ConfigService],
      useFactory:(config:ConfigService)=>{
        const tnsAdmin=config.get<string>('TNS_ADMIN');
        return{
          type:'oracle',
          connectString:config.get<string>('DB_CONNECT_STRING'),
          username:config.get<string>('DB_USER'),
          password:config.get<string>('DB_PASSWORD'),
          entities:[Tipo],
          synchronize:false,
          logging:true,
          ...(tnsAdmin && {
            extra:{
              configDir:tnsAdmin,
              walletLocation:tnsAdmin,
              walletPassword:config.get<string>('WALLET_PASSWORD'),
            },
          }),
        };
      },
    }),
    TipoModule
  ]
})
export class AppModule {}

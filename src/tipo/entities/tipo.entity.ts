import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity({name:'TIPO'})
export class Tipo{
    @PrimaryGeneratedColumn('identity', {name:'ID'})
    id:number;

    @Column({name:'NOMBRE', unique:true, length:30})
    nombre:string;

    @Column({name:'DESCR', nullable:true, length:255})
    descr:string;

    @Column({name:'OBJ_GEN', nullable:true, length:255})
    obj_gen:string;
}